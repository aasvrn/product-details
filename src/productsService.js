

//import the DAO layer
const dao = require("./productDao");

/**
 * Validate product input payload.
 * @param {{name:any, description:any, price:any, quantity:any}} product
 * @returns {string|null} error message or null when valid
 */
function validateProduct(product) {
  if (!product || typeof product !== "object") return "Product payload missing";
  const { name, description, price, quantity } = product;
  if (!name || typeof name !== "string") return "Invalid name";
  if (!description || typeof description !== "string") return "Invalid description";
  if (price === undefined || typeof price !== "number" || price < 0) return "Invalid price";
  if (quantity === undefined || typeof quantity !== "number" || quantity < 0 || !Number.isInteger(quantity)) return "Invalid quantity";
  return null;
}

/**
 * Get all products.
 */
const getProducts = function (done) {
  dao.getProducts(done);
};

/**
 * Get product by id.
 */
const getProductById = function (id, done) {
  const numId = Number(id);
  if (!Number.isFinite(numId) || numId <= 0) {
    const err = new Error("Invalid product id");
    err.statusCode = 400;
    return done(err);
  }
  dao.getProductById(numId, done);
};

/**
 * Save a new product with validation.
 */
const saveProductDetails = function (productDetails, done) {
  const vErr = validateProduct(productDetails);
  if (vErr) {
    const err = new Error(vErr);
    err.statusCode = 400;
    return done(err);
  }
  dao.saveProductDetails(productDetails, done);
};

/**
 * Delete product by id.
 */
const deleteProductById = (productId, done) => {
  const numId = Number(productId);
  if (!Number.isFinite(numId) || numId <= 0) {
    const err = new Error("Invalid product id");
    err.statusCode = 400;
    return done(err);
  }
  dao.deleteProductById(numId, done);
};

module.exports = {
  getProducts,
  getProductById,
  saveProductDetails,
  deleteProductById,
}
