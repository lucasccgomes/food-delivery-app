// Dados fictícios. O destino é fixo no emulador local, nunca no Firebase real.
const base = 'http://127.0.0.1:8080/v1/projects/demo-food-delivery/databases/(default)/documents';
const field = (value) => {
  if (typeof value === 'string') return { stringValue: value };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(field) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([k,v]) => [k,field(v)])) } };
};
async function seed(path, data) {
  const response = await fetch(base + '/' + path, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({fields: Object.fromEntries(Object.entries(data).map(([k,v]) => [k,field(v)]))}) });
  if (!response.ok) throw new Error('Falha ao criar ' + path + ': ' + response.status);
}
async function main() {
  await seed('admin/carol', { urlLogo:'', fraseLogin:'Demonstração local', boasVindas:'Bem-vindo', cidades:['Cidade Demo'], AberFech:'aberto', entrega:'disponivel', EnderecoRetirada:'Rua Demo, 100', TaxaEntrega:5, porcentagemCartao:0, title:'Pedido demo', descricao:'Pedido fictício', categoria:'food', ModalMsg:{Status:'inativo',Mensagem:'',imagem:''} });
  await seed('admin/carol/GerenciaEstoque/demo-brigadeiro', { nome:'Brigadeiro', qtdEstoque:20 });
  await seed('admin/carol/GerenciaEstoque/demo-bolo', { nome:'Bolo no pote', qtdEstoque:20 });
  await seed('metadata/pedidoCounter', { count:10000 });
  console.log('Dados fictícios criados no emulador local.');
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
