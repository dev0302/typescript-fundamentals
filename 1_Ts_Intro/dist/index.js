"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1. using basic ts
let x = 20;
console.log(x);
//2.  types are: number, string, any ...
let y = "Dev";
console.log("Name: " + y);
y = 10;
y = true;
// here since type is any so assigning y the value of any type will not give any error
// 3. now a function of type string to greet
function greet(firstname) {
    console.log("Hello " + firstname);
}
greet("Dev"); //✅
// greet(10); // ❌
// 4. now a funcn that can accept more then one type(without using any).
function greet2(firstname) {
    console.log("Heyy : " + firstname);
}
greet2("Dev");
greet2(100);
// 5. a funcn to calc the sum of two args
function sum(a, b) {
    return a + b;
}
let ans = sum(5, 10);
console.log(ans);
// 6. return type of function (concept)
function sum2(a, b) {
    return a + b;
}
let ans2 = sum2(2, 4);
// see above we have explcitly given the return type number,
// but even if we not do so typescript compiler is smart enough to auto recognaize that if both parameters are numbers then the returning result will also be number (we can see by hovering our mouse on the ans2 variable.)
function sum3(a, b) {
    return a + b;
}
let ans3 = sum3('a', 'b'); //auto detected that ans3 is string type
// also what if one is number and one is string
function sum4(a, b) {
    return a + b;
}
let ans4 = sum4(5, 'b');
//here since we know if that even in js if we write like 5 + 'b', ie. number + string that it will give '5b' ie the final output as string and compiler will auto detect it.
// -------------------------
// 7. Now a function that takes function in it (handling its datatype).
function delayedCall(fn) {
    setTimeout(fn, 1000);
}
delayedCall(function () {
    console.log("Hello");
});
// now for number type
function delayedCall2(fn) {
    setTimeout(fn, 1000);
}
delayedCall2(function () {
    console.log("Hello");
    return 10; //
});
// now for a function having instead of primitive type, now moving on to having complex type
function greet4(user) {
    console.log("Helooooo", user.name);
}
let user = {
    name: "Dev",
    age: 18
};
greet4(user);
function greet5(user) {
    console.log(user.lastname);
}
let user5 = {
    firstName: "Dev",
    lastname: "Malik",
    age: 18
};
greet5(user5);
//# sourceMappingURL=index.js.map