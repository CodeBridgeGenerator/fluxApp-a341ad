const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("promoSection service", async () => {
  let thisService;
  let promoSectionCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("promoSection");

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
    assert.ok(thisService, "Registered the service (promoSection)");
  });

  describe("#create", () => {
    const options = {"backgroundImage":"new value","title":"new value","description":"new value","buttonLabel":"new value","linkUrl":"new value","isActive":true,"promoCode":"new value"};

    beforeEach(async () => {
      promoSectionCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new promoSection", () => {
      assert.strictEqual(promoSectionCreated.backgroundImage, options.backgroundImage);
assert.strictEqual(promoSectionCreated.title, options.title);
assert.strictEqual(promoSectionCreated.description, options.description);
assert.strictEqual(promoSectionCreated.buttonLabel, options.buttonLabel);
assert.strictEqual(promoSectionCreated.linkUrl, options.linkUrl);
assert.strictEqual(promoSectionCreated.isActive, options.isActive);
assert.strictEqual(promoSectionCreated.isActive, options.isActive);
assert.strictEqual(promoSectionCreated.promoCode, options.promoCode);
    });
  });

  describe("#get", () => {
    it("should retrieve a promoSection by ID", async () => {
      const retrieved = await thisService.Model.findById(promoSectionCreated._id);
      assert.strictEqual(retrieved._id.toString(), promoSectionCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"backgroundImage":"updated value","title":"updated value","description":"updated value","buttonLabel":"updated value","linkUrl":"updated value","isActive":false,"promoCode":"updated value"};

    it("should update an existing promoSection ", async () => {
      const promoSectionUpdated = await thisService.Model.findByIdAndUpdate(
        promoSectionCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(promoSectionUpdated.backgroundImage, options.backgroundImage);
assert.strictEqual(promoSectionUpdated.title, options.title);
assert.strictEqual(promoSectionUpdated.description, options.description);
assert.strictEqual(promoSectionUpdated.buttonLabel, options.buttonLabel);
assert.strictEqual(promoSectionUpdated.linkUrl, options.linkUrl);
assert.strictEqual(promoSectionUpdated.isActive, options.isActive);
assert.strictEqual(promoSectionUpdated.isActive, options.isActive);
assert.strictEqual(promoSectionUpdated.promoCode, options.promoCode);
    });
  });

  describe("#delete", async () => {
    it("should delete a promoSection", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const promoSectionDeleted = await thisService.Model.findByIdAndDelete(promoSectionCreated._id);
      assert.strictEqual(promoSectionDeleted._id.toString(), promoSectionCreated._id.toString());
    });
  });
});