
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
productId: faker.lorem.sentence(1),
name: faker.lorem.sentence(1),
price: faker.lorem.sentence(1),
image: faker.lorem.sentence(1),
color: faker.lorem.sentence(1),
category: faker.lorem.sentence(1),
subtitle: faker.lorem.sentence(1),
stock: faker.lorem.sentence(1),
isPopular: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
