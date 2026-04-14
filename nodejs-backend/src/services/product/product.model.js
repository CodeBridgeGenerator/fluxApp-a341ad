
    module.exports = function (app) {
        const modelName = "product";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            productId: { type:  String , comment: "productId, p, false, true, true, true, true, true, true, , , , ," },
productTitle: { type:  String , comment: "productTitle, p, false, true, true, true, true, true, true, , , , ," },
description: { type:  String , comment: "description, inputTextarea, false, true, true, true, true, true, true, , , , ," },
price: { type:  String , comment: "price, p, false, true, true, true, true, true, true, , , , ," },
productImage: { type:  String , comment: "productImage, image, false, true, true, true, true, true, true, , , , ," },
stockQuantity: { type: Number, max: 10000000, comment: "stockQuantity, badge, false, true, true, true, true, true, true, , , , ," },
color: { type:  String , comment: "color, p, false, true, true, true, true, true, true, , , , ," },
size: { type:  String , comment: "size, p, false, true, true, true, true, true, true, , , , ," },
review: { type: Number, max: 10000000, comment: "review, rating, false, true, true, true, true, true, true, , , , ," },
totalReview: { type: Number, max: 10000000, comment: "totalReview, p_number, false, true, true, true, true, true, true, , , , ," },
shippingInfo: { type: [Schema.Types.ObjectId], ref: "user_details", description: "isArray", comment: "shippingInfo, multiselect, false, true, true, true, true, true, true, userDetails, user_details, one-to-many, userId:fullName:phoneNumber:email:vouchers:gender:dateOfBirth," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };