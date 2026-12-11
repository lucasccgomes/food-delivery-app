const placeholder = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aG9kAAAAASUVORK5CYII=';
export const demoCategories = [{ _id: 'demo-category', name: 'Doces', image: placeholder }];
export const demoFeatured = [{
  _id: 'demo-featured',
  name: 'Cardápio de demonstração',
  estabelecimento: [{
    _id: 'demo-store', name: 'Doce Sabor (demo)', description: 'Catálogo fictício para desenvolvimento local.',
    image: placeholder, tipo: { name: 'Doces' },
    produtos: [
      { _id: 'demo-brigadeiro', name: 'Brigadeiro', description: 'Produto fictício', valor: 5, image: placeholder },
      { _id: 'demo-bolo', name: 'Bolo no pote', description: 'Produto fictício', valor: 12, image: placeholder }
    ]
  }]
}];
