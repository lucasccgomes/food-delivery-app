# Food Delivery App — Doce Sabor

Laboratório mobile de delivery com React Native, Expo SDK 50, Redux, Firebase e Sanity. O repositório contém o aplicativo cliente, o aplicativo administrativo e um CMS opcional.

## Execução local (Android)

O modo de demonstração usa **somente dados fictícios**, Firebase Emulator Suite e um catálogo local. Não precisa de conta Firebase, Sanity, Mercado Pago ou EAS. Pagamentos reais, login Google, webhooks e notificações push ficam desativados. O pagamento em dinheiro é uma simulação.

### Pré-requisitos

- Node.js 22, Yarn Classic 1.x e npm.
- JDK 17 para o Android e JDK 21 para o Firebase Emulator (configure JAVA_HOME conforme a ferramenta).
- Android Studio, SDK Android compatível com Expo 50 e um emulador Android em execução.
- Firebase CLI (por exemplo, `npm install -g firebase-tools@13.35.1`).
- Esta versão utiliza módulos nativos; **Expo Go não é suficiente para o cliente**.

```bash
git clone https://github.com/lucasccgomes/food-delivery-app.git
cd food-delivery-app
```

### 1. Inicie os emuladores

No primeiro terminal:

```bash
cd client
firebase emulators:start --config firebase.local.json --project demo-food-delivery --only auth,firestore
```

Mantenha o processo em execução. Em outro terminal, a partir da raiz:

```bash
node client/scripts/seed-local.cjs
```

A interface do emulador fica em http://127.0.0.1:4000. Os serviços escutam somente no loopback. O emulador Android acessa a máquina host por 10.0.2.2. As regras abertas de demonstração são **exclusivas do emulador**; a configuração padrão tem regras fechadas. Nunca publique as regras locais.

### 2. Aplicativo cliente

```bash
cd client
cp .env.example .env.local
yarn install --frozen-lockfile
npx expo run:android
```

Se o Metro não iniciar automaticamente, use `npx expo start --dev-client`. Entre na demonstração, preencha um endereço fictício, selecione produtos e use o pagamento em dinheiro para simular o pedido. O arquivo `google-services.demo.json` contém identificadores fictícios e não é uma credencial real.

### 3. Aplicativo administrativo

A partir da raiz, em outro terminal:

```bash
cd admin
cp .env.example .env.local
yarn install --frozen-lockfile
npx expo start --port 8082
```

Abra no emulador com uma versão de Expo Go compatível com SDK 50 ou utilize um build local com `npx expo run:android --port 8082`. O admin usa o mesmo Firestore local para estoque e pedidos.

### 4. CMS opcional

O catálogo funciona sem serviço remoto. Para editar conteúdo em um projeto Sanity próprio, consulte [food-app/README.md](food-app/README.md).

## Validação

A CI verifica os bundles Android e a geração do projeto nativo do cliente; o teste em dispositivo/emulador deve ser realizado manualmente. Este projeto legado não é uma aplicação pronta para produção. Os scripts antigos de pagamento foram retirados da versão atual por conterem credenciais e não devem ser recuperados do histórico. Revogue as credenciais antigas nos respectivos provedores.

Não use dados reais, contas pessoais ou pagamentos reais no laboratório.
