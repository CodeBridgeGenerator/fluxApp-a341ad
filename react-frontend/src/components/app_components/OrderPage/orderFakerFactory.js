
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
orderId: faker.lorem.sentence(""),
orderName: faker.lorem.sentence(""),
variantDetails: faker.lorem.sentence(""),
shippingRecipient: faker.lorem.sentence(""),
paymentMethod: faker.lorem.sentence(""),
shippingAddress: faker.lorem.sentence(""),
cardLastFour: faker.lorem.sentence("8"),
orderStatus: faker.lorem.sentence(""),
shippingFee: faker.lorem.sentence(""),
taxAmount: faker.lorem.sentence(""),
userId: faker.lorem.sentence("8"),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
