const { expect } = require("chai");
const fs = require("fs");
const path = require("path");

const dao = require("../src/productDao");
const DATA_FILE = path.join(__dirname, "../src/products.json");

describe("DAO layer tests", function () {
  let originalContent;

  before(function () {
    originalContent = fs.readFileSync(DATA_FILE, "utf8");
  });

  after(function () {
    fs.writeFileSync(DATA_FILE, originalContent, "utf8");
  });

  it("getProducts returns an array", function (done) {
    dao.getProducts((err, results) => {
      expect(err).to.equal(undefined);
      expect(results).to.be.an("array");
      expect(results.length).to.be.greaterThan(0);
      done(err);
    });
  });

  it("getProductById returns correct product", function (done) {
    dao.getProductById(3, (err, product) => {
      expect(err).to.equal(undefined);
      expect(product).to.be.an("object");
      expect(product.id).to.equal(3);
      done(err);
    });
  });

  it("save and delete product works", function (done) {
    const payload = {
      name: "TempProduct",
      description: "Temporary",
      price: 1,
      quantity: 1,
    };
    dao.saveProductDetails(payload, (err, saved) => {
      expect(err).to.equal(undefined);
      expect(saved).to.be.an("object");
      expect(saved.id).to.be.a("number");
      dao.deleteProductById(saved.id, (derr, deleted) => {
        expect(derr).to.equal(undefined);
        expect(deleted).to.be.an("object");
        expect(deleted.id).to.equal(saved.id);
        done(derr);
      });
    });
  });
});