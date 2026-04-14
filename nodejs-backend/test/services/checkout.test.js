const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("checkout service", async () => {
  let thisService;
  let checkoutCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("checkout");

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
    assert.ok(thisService, "Registered the service (checkout)");
  });

  describe("#create", () => {
    const options = {"email":"new value","firstName":"new value","lastName":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":"new value","promoCode":"new value","isDefault":true,"paymentMethod":"new value","transactionId":"new value"};

    beforeEach(async () => {
      checkoutCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new checkout", () => {
      assert.strictEqual(checkoutCreated.email, options.email);
assert.strictEqual(checkoutCreated.firstName, options.firstName);
assert.strictEqual(checkoutCreated.lastName, options.lastName);
assert.strictEqual(checkoutCreated.country, options.country);
assert.strictEqual(checkoutCreated.addressLine1, options.addressLine1);
assert.strictEqual(checkoutCreated.addressLine2, options.addressLine2);
assert.strictEqual(checkoutCreated.city, options.city);
assert.strictEqual(checkoutCreated.postalCode, options.postalCode);
assert.strictEqual(checkoutCreated.promoCode, options.promoCode);
assert.strictEqual(checkoutCreated.isDefault, options.isDefault);
assert.strictEqual(checkoutCreated.isDefault, options.isDefault);
assert.strictEqual(checkoutCreated.paymentMethod, options.paymentMethod);
assert.strictEqual(checkoutCreated.transactionId, options.transactionId);
    });
  });

  describe("#get", () => {
    it("should retrieve a checkout by ID", async () => {
      const retrieved = await thisService.Model.findById(checkoutCreated._id);
      assert.strictEqual(retrieved._id.toString(), checkoutCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"email":"updated value","firstName":"updated value","lastName":"updated value","country":"updated value","addressLine1":"updated value","addressLine2":"updated value","city":"updated value","postalCode":"updated value","promoCode":"updated value","isDefault":false,"paymentMethod":"updated value","transactionId":"updated value"};

    it("should update an existing checkout ", async () => {
      const checkoutUpdated = await thisService.Model.findByIdAndUpdate(
        checkoutCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(checkoutUpdated.email, options.email);
assert.strictEqual(checkoutUpdated.firstName, options.firstName);
assert.strictEqual(checkoutUpdated.lastName, options.lastName);
assert.strictEqual(checkoutUpdated.country, options.country);
assert.strictEqual(checkoutUpdated.addressLine1, options.addressLine1);
assert.strictEqual(checkoutUpdated.addressLine2, options.addressLine2);
assert.strictEqual(checkoutUpdated.city, options.city);
assert.strictEqual(checkoutUpdated.postalCode, options.postalCode);
assert.strictEqual(checkoutUpdated.promoCode, options.promoCode);
assert.strictEqual(checkoutUpdated.isDefault, options.isDefault);
assert.strictEqual(checkoutUpdated.isDefault, options.isDefault);
assert.strictEqual(checkoutUpdated.paymentMethod, options.paymentMethod);
assert.strictEqual(checkoutUpdated.transactionId, options.transactionId);
    });
  });

  describe("#delete", async () => {
    it("should delete a checkout", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const checkoutDeleted = await thisService.Model.findByIdAndDelete(checkoutCreated._id);
      assert.strictEqual(checkoutDeleted._id.toString(), checkoutCreated._id.toString());
    });
  });
});