const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("category service", async () => {
  let thisService;
  let categoryCreated;
  let usersServiceResults;
  let users;

  const userDetailsCreated = await app.service("userDetails").Model.create({"brandId":"new value","brandName":"new value","gender":"new value","color":"new value","isSale":true,"productPrice":"new value","productId":"new value","productTitle":"new value","description":"new value","price":"new value","productImage":"new value","stockQuantity":23,"size":"new value","review":23,"totalReview":23,"shippingInfo":"parentObjectId","userId":"new value","fullName":"new value","phoneNumber":23,"email":"new value","dateOfBirth":"2026-04-14T09:24:37.056Z"});
const productCreated = await app.service("product").Model.create({"brandId":"new value","brandName":"new value","gender":"new value","color":"new value","isSale":true,"productPrice":"new value","productId":"new value","productTitle":"new value","description":"new value","price":"new value","productImage":"new value","stockQuantity":23,"size":"new value","review":23,"totalReview":23,"shippingInfo":`${userDetailsCreated._id}`,"userId":"new value","fullName":"new value","phoneNumber":23,"email":"new value","dateOfBirth":"2026-04-14T09:24:37.056Z"});

  beforeEach(async () => {
    thisService = await app.service("category");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (category)");
  });

  describe("#create", () => {
    const options = {"brandId":"new value","brandName":"new value","gender":"new value","color":"new value","isSale":true,"productPrice":"new value","productId":`${productCreated._id}`,"productTitle":"new value","description":"new value","price":"new value","productImage":"new value","stockQuantity":23,"size":"new value","review":23,"totalReview":23,"shippingInfo":`${userDetailsCreated._id}`,"userId":"new value","fullName":"new value","phoneNumber":23,"email":"new value","dateOfBirth":"2026-04-14T09:24:37.056Z"};

    beforeEach(async () => {
      categoryCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new category", () => {
      assert.strictEqual(categoryCreated.brandId, options.brandId);
assert.strictEqual(categoryCreated.brandName, options.brandName);
assert.strictEqual(categoryCreated.gender, options.gender);
assert.strictEqual(categoryCreated.color, options.color);
assert.strictEqual(categoryCreated.isSale, options.isSale);
assert.strictEqual(categoryCreated.isSale, options.isSale);
assert.strictEqual(categoryCreated.productPrice, options.productPrice);
assert.strictEqual(categoryCreated.productId.toString(), options.productId.toString());
assert.strictEqual(categoryCreated.productImage, options.productImage);
    });
  });

  describe("#get", () => {
    it("should retrieve a category by ID", async () => {
      const retrieved = await thisService.Model.findById(categoryCreated._id);
      assert.strictEqual(retrieved._id.toString(), categoryCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"brandId":"updated value","brandName":"updated value","gender":"updated value","color":"updated value","isSale":false,"productPrice":"updated value","productId":`${productCreated._id}`,"productImage":"updated value"};

    it("should update an existing category ", async () => {
      const categoryUpdated = await thisService.Model.findByIdAndUpdate(
        categoryCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(categoryUpdated.brandId, options.brandId);
assert.strictEqual(categoryUpdated.brandName, options.brandName);
assert.strictEqual(categoryUpdated.gender, options.gender);
assert.strictEqual(categoryUpdated.color, options.color);
assert.strictEqual(categoryUpdated.isSale, options.isSale);
assert.strictEqual(categoryUpdated.isSale, options.isSale);
assert.strictEqual(categoryUpdated.productPrice, options.productPrice);
assert.strictEqual(categoryUpdated.productId.toString(), options.productId.toString());
assert.strictEqual(categoryUpdated.productImage, options.productImage);
    });
  });

  describe("#delete", async () => {
    it("should delete a category", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("userDetails").Model.findByIdAndDelete(userDetailsCreated._id);
await app.service("product").Model.findByIdAndDelete(productCreated._id);;

      const categoryDeleted = await thisService.Model.findByIdAndDelete(categoryCreated._id);
      assert.strictEqual(categoryDeleted._id.toString(), categoryCreated._id.toString());
    });
  });
});