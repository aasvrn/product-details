const fs = require("fs");
const path = require("path");

/**
 * DAO layer for product data stored in a JSON file.
 * Provides basic CRUD operations using asynchronous filesystem access.
 */

const DATA_FILE = path.join(__dirname, "products.json");

/**
 * Get all products.
 * @param {(err: Error|null, results: any[]) => void} done
 */
const getProducts = function (done) {
  fs.readFile(DATA_FILE, "utf8", (err, fileContent) => {
    if (err) return done(err);
    try {
      const productData = JSON.parse(fileContent || "[]");
      return done(undefined, productData);
    } catch (parseErr) {
      return done(parseErr);
    }
  });
};

/**
 * Get product by id.
 * @param {number|string} id
 * @param {(err: Error|null, result: object|null) => void} done
 */
const getProductById = function (id, done) {
  fs.readFile(DATA_FILE, "utf8", (err, fileContent) => {
    if (err) return done(err);
    try {
      const productData = JSON.parse(fileContent || "[]");
      const productId = Number(id);
      const productDetails = productData.find((p) => p.id === productId) || null;
      return done(undefined, productDetails);
    } catch (parseErr) {
      return done(parseErr);
    }
  });
};

/**
 * Save a new product.
 * @param {{ name:string, description:string, price:number, quantity:number }} ProductDetails
 * @param {(err: Error|null, result: object) => void} done
 */
const saveProductDetails = function (ProductDetails, done) {
  fs.readFile(DATA_FILE, "utf8", (err, fileContent) => {
    if (err) return done(err);
    let productData = [];
    try {
      productData = JSON.parse(fileContent || "[]");
    } catch (parseErr) {
      return done(parseErr);
    }

    const maxId = productData.reduce((max, p) => (p.id > max ? p.id : max), 0);
    const newProduct = {
      id: maxId + 1,
      name: ProductDetails.name,
      description: ProductDetails.description,
      price: ProductDetails.price,
      quantity: ProductDetails.quantity,
    };

    productData.push(newProduct);

    fs.writeFile(DATA_FILE, JSON.stringify(productData, null, 2), "utf8", (wErr) => {
      if (wErr) return done(wErr);
      return done(undefined, newProduct);
    });
  });
};

/**
 * Delete product by id.
 * @param {number|string} productId
 * @param {(err: Error|null, result: object|null) => void} done
 */
const deleteProductById = function (productId, done) {
  fs.readFile(DATA_FILE, "utf8", (err, fileContent) => {
    if (err) return done(err);
    let productData = [];
    try {
      productData = JSON.parse(fileContent || "[]");
    } catch (parseErr) {
      return done(parseErr);
    }

    const idNum = Number(productId);
    const index = productData.findIndex((p) => p.id === idNum);
    if (index === -1) {
      return done(undefined, null);
    }

    const [deletedProduct] = productData.splice(index, 1);
    fs.writeFile(DATA_FILE, JSON.stringify(productData, null, 2), "utf8", (wErr) => {
      if (wErr) return done(wErr);
      return done(undefined, deletedProduct);
    });
  });
};

module.exports = {
  getProducts,
  getProductById,
  saveProductDetails,
  deleteProductById,
};