

//import the productService
const service = require("./productsService");

/**
 * Controller: get all products
 * @param {(err: Error|null, result: any[]) => void} done
 */
const getProducts = (done) => {
  service.getProducts(done);
};

/**
 * Controller: get product by id
 * @param {number|string} productId
 * @param {(err: Error|null, result: object|null) => void} done
 */
const getProductById = (productId, done) => {
  service.getProductById(productId, done);
};

/**
 * Controller: save new product
 * @param {{name:string, description:string, price:number, quantity:number}} productDetails
 * @param {(err: Error|null, result: object) => void} done
 */
const saveProductDetails = (productDetails, done) => {
  service.saveProductDetails(productDetails, done);
};

/**
 * Controller: delete product by id
 * @param {number|string} productId
 * @param {(err: Error|null, result: object|null) => void} done
 */
const deleteProductById = (productId, done) => {
  service.deleteProductById(productId, done);
};

module.exports = {
  getProducts,
  getProductById,
  saveProductDetails,
  deleteProductById,
}
