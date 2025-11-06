const { expect } = require("chai");
const supertest = require("supertest");
const app = require("../app");

describe("Products router edge cases", function () {
  it("invalid product id returns 400", function (done) {
    supertest(app)
      .get("/api/v1/products/abc")
      .expect(400)
      .end((err, res) => {
        expect(res.body).to.be.an("object");
        expect(res.body.STATUS).to.equal("ERROR");
        done(err);
      });
  });

  it("not found product id returns 404", function (done) {
    supertest(app)
      .get("/api/v1/products/999999")
      .expect(404)
      .end((err, res) => {
        expect(res.body).to.be.an("object");
        expect(res.body.STATUS).to.equal("ERROR");
        done(err);
      });
  });

  it("POST missing fields returns 400", function (done) {
    supertest(app)
      .post("/api/v1/products/")
      .send({ description: "x", price: 10 })
      .expect(400)
      .end((err, res) => {
        expect(res.body).to.be.an("object");
        expect(res.body.STATUS).to.equal("ERROR");
        done(err);
      });
  });

  it("DELETE returns 204 for newly created product", function (done) {
    const payload = {
      name: "ToDelete",
      description: "Temp",
      price: 10,
      quantity: 1,
    };
    supertest(app)
      .post("/api/v1/products/")
      .send(payload)
      .expect(201)
      .end((err, res) => {
        if (err) return done(err);
        const id = res.body.data.id;
        supertest(app)
          .delete(`/api/v1/products/${id}`)
          .expect(204)
          .end((derr) => {
            done(derr);
          });
      });
  });
});