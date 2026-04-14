
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
cartId: faker.lorem.sentence(1),
selectedSize: faker.lorem.sentence(1),
productName: faker.lorem.sentence(1),
productName: faker.lorem.sentence(1),
stockStatus: faker.lorem.sentence(1),
estimatedDelivery: faker.lorem.sentence(1),
shippingAmount: faker.lorem.sentence(1),
orderTotal: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
