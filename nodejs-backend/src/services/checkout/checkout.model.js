
    module.exports = function (app) {
        const modelName = "checkout";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            email: { type:  String , comment: "email, p, false, true, true, true, true, true, true, , , , ," },
firstName: { type:  String , comment: "firstName, p, false, true, true, true, true, true, true, , , , ," },
lastName: { type:  String , comment: "lastName, p, false, true, true, true, true, true, true, , , , ," },
country: { type:  String , comment: "Country, p, false, true, true, true, true, true, true, , , , ," },
addressLine1: { type:  String , comment: "addressLine1, p, false, true, true, true, true, true, true, , , , ," },
addressLine2: { type:  String , comment: "addressLine2, p, false, true, true, true, true, true, true, , , , ," },
city: { type:  String , comment: "city, p, false, true, true, true, true, true, true, , , , ," },
postalCode: { type:  String , comment: "postalCode, p, false, true, true, true, true, true, true, , , , ," },
promoCode: { type:  String , comment: "promoCode, p, false, true, true, true, true, true, true, , , , ," },
isDefault: { type: Boolean, required: false, comment: "isDefault, checkbox, false, true, true, true, true, true, true, , , , ," },
paymentMethod: { type:  String , comment: "paymentMethod, p, false, true, true, true, true, true, true, , , , ," },
transactionId: { type:  String , comment: "transactionId, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };