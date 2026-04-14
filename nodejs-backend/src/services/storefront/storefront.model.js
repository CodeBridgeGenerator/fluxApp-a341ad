
    module.exports = function (app) {
        const modelName = "storefront";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            productId: { type:  String , comment: "productId, p, false, true, true, true, true, true, true, , , , ," },
name: { type:  String , comment: "name, p, false, true, true, true, true, true, true, , , , ," },
price: { type:  String , maxLength: 150, index: true, trim: true, comment: "price, p, false, true, true, true, true, true, true, , , , ," },
image: { type:  String , comment: "image, image, false, true, true, true, true, true, true, , , , ," },
color: { type:  String , comment: "color, p, false, true, true, true, true, true, true, , , , ," },
category: { type:  String , comment: "category, p, false, true, true, true, true, true, true, , , , ," },
subtitle: { type:  String , comment: "subtitle, inputTextarea, false, true, true, true, true, true, true, , , , ," },
stock: { type: Number, max: 10000000, comment: "stock, p_number, false, true, true, true, true, true, true, , , , ," },
isPopular: { type: Boolean, required: false, comment: "isPopular, checkbox, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };