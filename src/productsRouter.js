

const express = require("express");
const productsController = require("./productsController");

const router = express.Router();

//This method will get all the Product form the product.json
router.get("/", (req, res) => {
  try {
    productsController.getProducts((err, results) => {
      if (err) {
        return res.status(400).json({ STATUS: "ERROR", error: err.message });
      }
      return res.status(200).json({ STATUS: "OK", data: results });
    });
  } catch (err) {
    return res.status(400).json({ STATUS: "ERROR", error: err.message });
  }
});

//This method will get the product with given productId form the product.json
router.get("/:productId", (req, res) => {
  try {
    const productId = req.params.productId;
    productsController.getProductById(productId, (err, result) => {
      if (err) {
        const status = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 400;
        return res.status(status).json({ STATUS: "ERROR", error: err.message });
      }
      if (!result) {
        return res.status(404).json({ STATUS: "ERROR", error: "Product not found" });
      }
      return res.status(200).json({ STATUS: "OK", data: result });
    });
  } catch (err) {
    return res.status(400).json({ STATUS: "ERROR", error: err.message });
  }
});

//This method will save/post a new product in the product.json
router.post("/", (req, res) => {
  try {
    const productDetails = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      quantity: req.body.quantity,
    };
    productsController.saveProductDetails(productDetails, (err, result) => {
      if (err) {
        const status = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 400;
        return res.status(status).json({ STATUS: "ERROR", error: err.message });
      }
      return res.status(201).json({ STATUS: "OK", data: result });
    });
  } catch (err) {
    return res.status(400).json({ STATUS: "ERROR", error: err.message });
  }
});

//This method will delete product with specific productid from the product.json
router.delete("/:productId", (req, res) => {
  try {
    const productId = req.params.productId;
    productsController.deleteProductById(productId, (err, result) => {
      if (err) {
        const status = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 400;
        return res.status(status).json({ STATUS: "ERROR", error: err.message });
      }
      if (!result) {
        return res.status(404).json({ STATUS: "ERROR", error: "Product not found" });
      }
      // Spec says 204 on success
      return res.status(204).send();
    });
  } catch (err) {
    return res.status(400).json({ STATUS: "ERROR", error: err.message });
  }
});

module.exports = router;
