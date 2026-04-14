
    module.exports = function (app) {
        const modelName = "cart";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            cartId: { type:  String , comment: "cartId, p, false, true, true, true, true, true, true, , , , ," },
customerId: { type: [Schema.Types.ObjectId], ref: "user_details", description: "isArray", comment: "customerId, multiselect, false, true, true, true, true, true, true, userDetails, user_details, one-to-many, userId:fullName:phoneNumber:email:vouchers:gender:dateOfBirth," },
selectedSize: { type:  String , comment: "selectedSize, p, false, true, true, true, true, true, true, , , , ," },
productName: { type:  String , comment: "productName, p, false, true, true, true, true, true, true, , , , ," },
, comment: "quantityOptions, dropdownArray, false, true, true, true, true, true, true, , , , ," },
productId: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "productId, multiselect, false, true, true, true, true, true, true, product, product, one-to-many, productId:productTitle:description:price:productImage:stockQuantity:color:size:review:totalReview:shippingInfo," },
productName: { type:  String , comment: "productName, p, false, true, true, true, true, true, true, , , , ," },
stockStatus: { type: Number, max: 10000000, comment: "stockStatus, badge, false, true, true, true, true, true, true, , , , ," },
estimatedDelivery: { type: [Date], comment: "estimatedDelivery, calendar_range, false, true, true, true, true, true, true, , , , ," },
shippingAmount: { type:  String , comment: "shippingAmount, p, false, true, true, true, true, true, true, , , , ," },
orderTotal: { type: Number, max: 10000000, comment: "orderTotal, badge, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };