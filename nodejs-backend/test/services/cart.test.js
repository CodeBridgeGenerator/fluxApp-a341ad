const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("cart service", async () => {
  let thisService;
  let cartCreated;
  let usersServiceResults;
  let users;

  const userDetailsCreated = await app.service("userDetails").Model.create({"cartId":"new value","customerId":"parentObjectId","userId":"new value","fullName":"new value","phoneNumber":23,"email":"new value","gender":"new value","dateOfBirth":"2026-04-14T09:24:37.084Z"});
const userDetailsCreated = await app.service("userDetails").Model.create({"cartId":"new value","customerId":`${userDetailsCreated._id}`,"userId":"new value","fullName":"new value","phoneNumber":23,"email":"new value","gender":"new value","dateOfBirth":"2026-04-14T09:24:37.084Z","selectedSize":"new value","productName":"new value","productId":"new value","productTitle":"new value","description":"new value","price":"new value","productImage":"new value","stockQuantity":23,"color":"new value","size":"new value","review":23,"totalReview":23,"shippingInfo":"parentObjectId"});
const productCreated = await app.service("product").Model.create({"cartId":"new value","customerId":`${userDetailsCreated._id}`,"userId":"new value","fullName":"new value","phoneNumber":23,"email":"new value","gender":"new value","dateOfBirth":"2026-04-14T09:24:37.084Z","selectedSize":"new value","productName":"new value","productId":"new value","productTitle":"new value","description":"new value","price":"new value","productImage":"new value","stockQuantity":23,"color":"new value","size":"new value","review":23,"totalReview":23,"shippingInfo":`${userDetailsCreated._id}`});

  beforeEach(async () => {
    thisService = await app.service("cart");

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
    assert.ok(thisService, "Registered the service (cart)");
  });

  describe("#create", () => {
    const options = {"cartId":"new value","customerId":`${userDetailsCreated._id}`,"userId":"new value","fullName":"new value","phoneNumber":23,"email":"new value","gender":"new value","dateOfBirth":"2026-04-14T09:24:37.084Z","selectedSize":"new value","productName":"new value","productId":`${productCreated._id}`,"productTitle":"new value","description":"new value","price":"new value","productImage":"new value","stockQuantity":23,"color":"new value","size":"new value","review":23,"totalReview":23,"shippingInfo":`${userDetailsCreated._id}`,"stockStatus":23,"estimatedDelivery":"2026-04-14T09:24:37.084Z","shippingAmount":"new value","orderTotal":23};

    beforeEach(async () => {
      cartCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new cart", () => {
      assert.strictEqual(cartCreated.cartId, options.cartId);
assert.strictEqual(cartCreated.customerId.toString(), options.customerId.toString());
assert.strictEqual(cartCreated.selectedSize, options.selectedSize);
assert.strictEqual(cartCreated.productName, options.productName);
assert.strictEqual(cartCreated.productId.toString(), options.productId.toString());
assert.strictEqual(cartCreated.productName, options.productName);
assert.strictEqual(cartCreated.stockStatus, options.stockStatus);
assert.strictEqual(cartCreated.estimatedDelivery.toISOString(), options.estimatedDelivery);
assert.strictEqual(cartCreated.shippingAmount, options.shippingAmount);
assert.strictEqual(cartCreated.orderTotal, options.orderTotal);
    });
  });

  describe("#get", () => {
    it("should retrieve a cart by ID", async () => {
      const retrieved = await thisService.Model.findById(cartCreated._id);
      assert.strictEqual(retrieved._id.toString(), cartCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"cartId":"updated value","customerId":`${userDetailsCreated._id}`,"selectedSize":"updated value","productName":"updated value","productId":`${productCreated._id}`,"stockStatus":100,"estimatedDelivery":"2026-04-14T09:24:37.084Z","shippingAmount":"updated value","orderTotal":100};

    it("should update an existing cart ", async () => {
      const cartUpdated = await thisService.Model.findByIdAndUpdate(
        cartCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(cartUpdated.cartId, options.cartId);
assert.strictEqual(cartUpdated.customerId.toString(), options.customerId.toString());
assert.strictEqual(cartUpdated.selectedSize, options.selectedSize);
assert.strictEqual(cartUpdated.productName, options.productName);
assert.strictEqual(cartUpdated.productId.toString(), options.productId.toString());
assert.strictEqual(cartUpdated.productName, options.productName);
assert.strictEqual(cartUpdated.stockStatus, options.stockStatus);
assert.strictEqual(cartUpdated.estimatedDelivery.toISOString(), options.estimatedDelivery);
assert.strictEqual(cartUpdated.shippingAmount, options.shippingAmount);
assert.strictEqual(cartUpdated.orderTotal, options.orderTotal);
    });
  });

  describe("#delete", async () => {
    it("should delete a cart", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("userDetails").Model.findByIdAndDelete(userDetailsCreated._id);
await app.service("product").Model.findByIdAndDelete(productCreated._id);;

      const cartDeleted = await thisService.Model.findByIdAndDelete(cartCreated._id);
      assert.strictEqual(cartDeleted._id.toString(), cartCreated._id.toString());
    });
  });
});