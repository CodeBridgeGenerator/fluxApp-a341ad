
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
backgroundImage: faker.lorem.sentence(1),
title: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),
buttonLabel: faker.lorem.sentence(1),
linkUrl: faker.lorem.sentence(1),
isActive: faker.lorem.sentence(1),
promoCode: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
