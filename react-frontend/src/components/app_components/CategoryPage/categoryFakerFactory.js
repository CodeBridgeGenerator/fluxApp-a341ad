
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
brandId: faker.lorem.sentence(1),
brandName: faker.lorem.sentence(1),
gender: faker.lorem.sentence(1),
color: faker.lorem.sentence(1),
isSale: faker.lorem.sentence(1),
productPrice: faker.lorem.sentence(1),
productImage: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
