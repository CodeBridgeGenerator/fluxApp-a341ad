
    module.exports = function (app) {
        const modelName = "category";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            brandId: { type:  String , comment: "brandId, p, false, true, true, true, true, true, true, , , , ," },
brandName: { type:  String , comment: "BrandName, p, false, true, true, true, true, true, true, , , , ," },
gender: { type:  String , comment: "gender, p, false, true, true, true, true, true, true, , , , ," },
color: { type:  String , maxLength: 150, index: true, trim: true, comment: "color, p, false, true, true, true, true, true, true, , , , ," },
isSale: { type: Boolean, required: false, comment: "isSale, checkbox, false, true, true, true, true, true, true, , , , ," },
productPrice: { type:  String , comment: "productPrice, p, false, true, true, true, true, true, true, , , , ," },
productId: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "productId, multiselect, false, true, true, true, true, true, true, product, product, one-to-many, productImage:productTitle:price:description:stockQuantity:color:size:review," },
productImage: { type:  String , maxLength: 150, index: true, trim: true, comment: "productImage, image, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };