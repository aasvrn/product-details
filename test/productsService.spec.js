const { expect } = require("chai");
const service = require("../src/productsService");

describe("Service layer tests", function () {
  it("rejects invalid product input", function (done) {
    const bad = { description: "x", price: 1, quantity: 1 };
    service.saveProductDetails(bad, (err, _res) => {
      expect(err).to.be.an("error");
      expect(err.statusCode).to.equal(400);
      done();
    });
  });

  it("creates and deletes a product successfully", function (done) {
    const payload = {
      name: "ServiceTemp",
      description: "Temporary",
      price: 5,
      quantity: 2,
    };
    service.saveProductDetails(payload, (err, saved) => {
      expect(err).to.equal(undefined);
      expect(saved).to.be.an("object");
      expect(saved.name).to.equal("ServiceTemp");
      service.deleteProductById(saved.id, (derr, deleted) => {
        expect(derr).to.equal(undefined);
        expect(deleted).to.be.an("object");
        expect(deleted.id).to.equal(saved.id);
        done(derr);
      });
    });
  });
});