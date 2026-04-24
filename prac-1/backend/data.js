const products = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  description: `This is a great description for product ${i + 1}. It has many wonderful features.`,
  price: parseFloat(((Math.random() * 100) + 10).toFixed(2)),
  category: ['Electronics', 'Clothing', 'Books', 'Home & Garden'][Math.floor(Math.random() * 4)],
  rating: parseFloat(((Math.random() * 4) + 1).toFixed(1)),
  stock: Math.floor(Math.random() * 50),
}));

module.exports = {
  products,
};
