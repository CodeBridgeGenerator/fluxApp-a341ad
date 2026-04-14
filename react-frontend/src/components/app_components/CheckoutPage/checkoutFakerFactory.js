
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
email: faker.internet.email(),
firstName: faker.lorem.sentence(1),
lastName: faker.lorem.sentence(1),
country: faker.lorem.sentence(1),
addressLine1: faker.lorem.sentence(1),
addressLine2: faker.lorem.sentence(1),
city: faker.lorem.sentence(1),
postalCode: faker.lorem.sentence(1),
promoCode: faker.lorem.sentence(1),
isDefault: faker.lorem.sentence(1),
paymentMethod: faker.lorem.sentence(1),
transactionId: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
