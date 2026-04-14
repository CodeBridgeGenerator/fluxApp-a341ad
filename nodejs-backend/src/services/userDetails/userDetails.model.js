
    module.exports = function (app) {
        const modelName = "user_details";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            userId: { type:  String , comment: "userId, p, false, true, true, true, true, true, true, , , , ," },
fullName: { type:  String , comment: "fullName, p, false, true, true, true, true, true, true, , , , ," },
phoneNumber: { type: Number, max: 10000000, comment: "phoneNumber, p_number, false, true, true, true, true, true, true, , , , ," },
email: { type:  String , comment: "email, p, false, true, true, true, true, true, true, , , , ," },
, comment: "vouchers, dropdownArray, false, true, true, true, true, true, true, , , , ," },
gender: { type:  String , comment: "gender, p, false, true, true, true, true, true, true, , , , ," },
dateOfBirth: { type: Date, comment: "dateOfBirth, p_calendar, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };