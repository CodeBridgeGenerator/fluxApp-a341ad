const storefront = require("./storefront/storefront.service.js");
const category = require("./category/category.service.js");
const product = require("./product/product.service.js");
const cart = require("./cart/cart.service.js");
const checkout = require("./checkout/checkout.service.js");
const order = require("./order/order.service.js");
const promoSection = require("./promoSection/promoSection.service.js");
const userDetails = require("./userDetails/userDetails.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(storefront);
  app.configure(category);
  app.configure(product);
  app.configure(cart);
  app.configure(checkout);
  app.configure(order);
  app.configure(promoSection);
  app.configure(userDetails);
    // ~cb-add-configure-service-name~
};
