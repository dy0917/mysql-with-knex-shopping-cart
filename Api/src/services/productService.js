let { Product } = require("../models"); //matches index.js

const getProducts = async () => {
  const products = await Product.findAll({
    where: {
      status: "available",
    },
  });
  console.log("products", products);
  return products;
};

module.exports = { getProducts };
