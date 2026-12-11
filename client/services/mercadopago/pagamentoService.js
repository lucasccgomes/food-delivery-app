// Pagamentos reais estão desativados no laboratório local.
// Nunca inclua um access token do Mercado Pago no aplicativo móvel.
export const handleIntegrationMP = async () => {
  throw new Error('Pagamentos online indisponíveis na demonstração local.');
};
