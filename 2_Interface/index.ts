// learning about interfaces

// 1. see let us consider we have this
//  | => OR Operator
interface User {
    name: string;
    age: number;
    address: undefined | { //either undefined or this one (something like optional but not better way)
        city: string;
        country: string;
        pincode: number;
    };
}

let user: User = {
    name:"Dev",
    age:18,
    address:undefined
}


// 2. now something like, a user interface where we have: name, age and address but as optional, also inside address we will have 3 feilds: city, countr and pincode in which also pincode should be like required one. //This can be done using " ?: " to make feild optional.

interface User2 {
    name: string;
    age: number;
    address?: {
        city?: string;
        country?: string;
        pincode: number;
    };
}


// 3. one interface can use another interface in it

interface Address {
    city?: string;
    country?: string;
    pincode: number;
}

// now we can use it here also
interface User3 {
    name: string;
    age: number;
    address: Address;
}

// and here also
interface Office {
    address: Address;
}


// 4. going deep inside interface to use declare and use function inside an interface.

interface People {
    name: string;
    age: number;
    greet: () => string; //means a function greet that takes nothing as an input and returns a string

    //greet2(): string //same as above just another way of writing
}

let person: People = {
    name: "Dev",
    age: 18,
    greet: () => {
        return "hii";
    },
}

let greeting = person.greet();
console.log(greeting);


// 5. Using Classes now to implement an interface

// so let we have interface
interface People2 {
    name: string;
    age: number;
    isLegal: () => boolean;
}

class Manager implements People2 {
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }

    isLegal(){
        return this.age > 18;
    }
}

let user2 = new Manager("Devv", 18);
console.log("user2 " + user2.name + " " + user2.age);


// 6. "extends" in classes

class Shape {
    area() {
        console.log("hi i am area");   
    }
}

class Rectange extends Shape {
    // here we are exteding "Shape Class", ie area function already exists here too.
    width: number;
    height: number;

    constructor() {
        super(); //when extending, imp to call this super() constructor which basically calls parent constructor.
        this.width = 10;
        this.height = 20;
    }

} 



// 7. Abstract classes : same as interface but in this we can also have default implementation since in interface we cant have default implementation.


// 8. type vs interface

// i) when we define "type" we use "=" , but in interface, directly {}
type user5 = {
    name: string;
    age: number;
}

interface user6 {
    name: string;
    age: number;
}

// ii) union and intersection (already discussed in 1_Ts_Intro).


// 9. Arrays in Ts

// like we have array of addresses, then :
interface Address2 {
    city: string;
    pincode: number;
}

interface User8 {
    name: string;
    age: number;
    address: Address2[]; //array of addresses
}

let user8: User8 = {
    name: "Dev",
    age: 18,
    address: [ {city: "Delhi", pincode:110015} ]
}


// A function that take array of users with given interface and returns legal ones ie. greater than 18.

interface User9 {
    firstName: string;
    lastName: string;
    age: number;
}

function filterUsers(users: User9[]) {
    let ans = [];
    for(let i=0; i < users.length; i++){
        const user = users[i];
        if(user && user.age > 18){
            ans.push(users[i]);
        }
    }

    return ans;
}

let users = [
    {
        firstName: "Dev",
        lastName: "Malik",
        age: 18
    },
    {
        firstName: "Dev2",
        lastName: "Malik2",
        age: 18
    }

];

console.log(filterUsers(users));

