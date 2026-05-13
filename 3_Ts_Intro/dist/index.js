"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
function sumOfAge(user1, user2) {
    return user1.age + user2.age;
}
const age = sumOfAge({ name: "Dev", age: 18 }, { name: "Dev2", age: 18 });
console.log("sum of age: " + age);
//# sourceMappingURL=index.js.map