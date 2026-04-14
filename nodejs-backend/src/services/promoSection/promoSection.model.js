
    module.exports = function (app) {
        const modelName = "promo_section";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            backgroundImage: { type:  String , comment: "backgroundImage, p, false, true, true, true, true, true, true, , , , ," },
title: { type:  String , comment: "title, p, false, true, true, true, true, true, true, , , , ," },
description: { type:  String , comment: "description, inputTextarea, false, true, true, true, true, true, true, , , , ," },
buttonLabel: { type:  String , maxLength: 150, index: true, trim: true, comment: "buttonLabel, p, false, true, true, true, true, true, true, , , , ," },
linkUrl: { type:  String , comment: "linkUrl, p, false, true, true, true, true, true, true, , , , ," },
isActive: { type: Boolean, required: false, comment: "isActive, checkbox, false, true, true, true, true, true, true, , , , ," },
promoCode: { type:  String , comment: "promoCode, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };