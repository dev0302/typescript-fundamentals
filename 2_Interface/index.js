"use strict";
// learning about interfaces
Object.defineProperty(exports, "__esModule", { value: true });
let user = {
    name: "Dev",
    age: 18,
    address: undefined
};
let person = {
    name: "Dev",
    age: 18,
    greet: () => {
        return "hii";
    },
};
let greeting = person.greet();
console.log(greeting);
class Manager {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
let user2 = new Manager("Devv", 18);
console.log("user 2" + user2.name + user2.age);
//# sourceMappingURL=index.js.map