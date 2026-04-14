const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("storefront service", async () => {
  let thisService;
  let storefrontCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("storefront");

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
    assert.ok(thisService, "Registered the service (storefront)");
  });

  describe("#create", () => {
    const options = {"productId":"new value","name":"new value","price":"new value","image":"new value","color":"new value","category":"new value","subtitle":"new value","stock":23,"isPopular":true};

    beforeEach(async () => {
      storefrontCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new storefront", () => {
      assert.strictEqual(storefrontCreated.productId, options.productId);
assert.strictEqual(storefrontCreated.name, options.name);
assert.strictEqual(storefrontCreated.price, options.price);
assert.strictEqual(storefrontCreated.image, options.image);
assert.strictEqual(storefrontCreated.color, options.color);
assert.strictEqual(storefrontCreated.category, options.category);
assert.strictEqual(storefrontCreated.subtitle, options.subtitle);
assert.strictEqual(storefrontCreated.stock, options.stock);
assert.strictEqual(storefrontCreated.isPopular, options.isPopular);
assert.strictEqual(storefrontCreated.isPopular, options.isPopular);
    });
  });

  describe("#get", () => {
    it("should retrieve a storefront by ID", async () => {
      const retrieved = await thisService.Model.findById(storefrontCreated._id);
      assert.strictEqual(retrieved._id.toString(), storefrontCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"productId":"updated value","name":"updated value","price":"updated value","image":"updated value","color":"updated value","category":"updated value","subtitle":"updated value","stock":100,"isPopular":false};

    it("should update an existing storefront ", async () => {
      const storefrontUpdated = await thisService.Model.findByIdAndUpdate(
        storefrontCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(storefrontUpdated.productId, options.productId);
assert.strictEqual(storefrontUpdated.name, options.name);
assert.strictEqual(storefrontUpdated.price, options.price);
assert.strictEqual(storefrontUpdated.image, options.image);
assert.strictEqual(storefrontUpdated.color, options.color);
assert.strictEqual(storefrontUpdated.category, options.category);
assert.strictEqual(storefrontUpdated.subtitle, options.subtitle);
assert.strictEqual(storefrontUpdated.stock, options.stock);
assert.strictEqual(storefrontUpdated.isPopular, options.isPopular);
assert.strictEqual(storefrontUpdated.isPopular, options.isPopular);
    });
  });

  describe("#delete", async () => {
    it("should delete a storefront", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const storefrontDeleted = await thisService.Model.findByIdAndDelete(storefrontCreated._id);
      assert.strictEqual(storefrontDeleted._id.toString(), storefrontCreated._id.toString());
    });
  });
});