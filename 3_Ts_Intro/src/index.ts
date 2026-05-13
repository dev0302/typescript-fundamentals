// 1. just a function ------------------------------------------
interface User{
    name: string;
    age: number;
};

function sumOfAge(user1: User, user2:User): number{
    return user1.age + user2.age
}

const age = sumOfAge({name:"Dev", age:18}, {name:"Dev2", age:18});
console.log("sum of age: " + age);


// 2. "Pick <>" in TypeScript ------------------------------------------

// first thing is why to use this? so let we have something like:
// this is like user interface
interface User2 {
    id: string;
    name: string;
    age: number;
    email: string;
    password: string;
}

// now there exist a funcn which will update some of these like only name, age, password (not all)
interface UpdateUser2 {
    name: string;
    age: number;
    password: string;
}

// now the thing is that if we make some changes in User2 interface like changing age to string, then manually again need to do in UpdateUser2 interface
// so to overcome this we have pick<> 'type'

type updateProps = Pick<User2, 'name' | 'age' | 'password' > // a generic type

function updateUser2(updateProps: updateProps){
    // hit the database to update the user
}



// 3. "Partial <>" in TypeScript ------------------------------------------

// in above updateProps code theres issue like there all 3 things are neccessary, so nothing like something optional, for that we have "Partial"

interface User3 {
    id: string;
    name: string;
    age: number;
    email: string;
    password: string;
}

interface UpdateUser3 {
    name: string;
    age: number;
    password: string;
}

type updateProps3 = Pick<User2, 'name' | 'age' | 'password' >

type updatePropsOptinoal = Partial<updateProps3> //<------------

function updateUser3(updateProps: updatePropsOptinoal){ //<-------------
    // hit the database to update the user
}



// 4. "readonly" in TypeScript ------------------------------------------

// see in arrays like
const arr = [1,2,3,4];
arr[0] = 5; // <----- we can do this to change inside its value
// arr = [5,6,7,8]  <----- but this is not allowed

// similary in objects
const obj = {
    name: "Dev",
    age: 18,
    country: "India"
};

obj.name = "Dev2"; //<--- it is possible, but that if we also want to do something like it should also not update, ie readonly


// this can be achieved by:

type User4 = {
    readonly name: string; // <--- readonly
    age: number;
    country: string;
}

const obj4: User4 = {
    name: "Dev",
    age: 18,
    country: "India"
};

// obj4.name = "Dev2"; <--- not it will give error on changing its value
obj.country = "USA"; // <--- but it will not



// also another way to use Readonly ---------------------

interface Cofig {
    endpoint: string;
    apiKey: string;
};

const config: Readonly<Cofig> = {  //<----- another way to use Readonly
    endpoint: "https://api.example.com",
    apiKey: "abcd1234"
};

// config.apiKey = "" // <--- not possibe




// 5. "Record" in TypeScript ------------------------------------------

// in simple way, the way we declare an object having key value pair with types is:
type User5 = {
    name:string;
    age: number;
}

type Users5 = {  // <------------ not a clean syntax
    // key : value with their types
    [Key: string] : User;
} 

const users5 = {
    "abcd1234" : {
        name: "Dev",
        age: 18
    }
}


// now for clear syntax we have "Record" in typescript :

type User55 = {
    name:string;
    age: number;
}

// type Users55 = {  // <------------ not a clean syntax
//     // key : value with their types
//     [Key: string] : User;
// } 

type Users55 = Record<string, User55>;  //<--- better and clean 

const users55 = {
    "abcd1234" : {
        name: "Dev",
        age: 18
    }
}



// 6. "Map" in TypeScript ------------------------------------------

// just an another syntax to create key value pairs :
// also its not a Ts concept but a Js concept

// to create
const users6 = new Map()
users6.set("abc123", {name: "Dev", age: 18})
users6.set("abcd1234", {name: "Dev2", age: 18})

// go get back the value
const user6 = users6.get("abc123");

// to delete
users6.delete("abc123");




// 7. "Exclude" in TypeScript ------------------------------------------


type EventType = 'click' | 'scroll' | 'mousemove' ;
type ExcludeEvent = Exclude<EventType, 'scroll'>; // 'click' | 'mousemove'

const handleEvent = (event: ExcludeEvent) => {
    console.log('Handling event: ${event}');
};

handleEvent('click'); // OK
//handleEvent('scroll'); // WILL GIVE ERROR 




// 8. Zod and Type Inference in Zod ------------------------------------------

// npm i express @types/express zod

// zod is a library we will always use in backend. but might need a type in frontend by exporting from backend and importing from frontend. m

// 1️⃣ What is Zod?
// => Zod is a TypeScript-first schema validation library.

// 👉 In simple words:
// => Zod lets you define a schema once and use it for BOTH
      // runtime validation (JS)
      // compile-time typing (TS)

// This solves a huge TypeScript problem.



// 2️⃣ The core problem Zod solves : ---------------------
// TypeScript types do NOT exist at runtime
// type User = {
//   name: string;
//   age: number;
// };

// ❌ This cannot validate data coming from:
    // API requests
    // user input
    // database
    // JSON

// At runtime, TypeScript is gone.


// Without Zod (dangerous): ---------------------

// const user: User = JSON.parse(req.body); // ❌ trust issue
// If age is "twenty", TS won’t save you.



// 3️⃣ Zod = runtime safety + TypeScript types ---------------------

// With Zod, you define a schema: ---------------------

    // import { z } from "zod";

    // const UserSchema = z.object({
    //   name: z.string(),
    //   age: z.number(),
    // });


// Now you get:

// ✅ Runtime validation
// ✅ Detailed errors
// ✅ Auto TypeScript types


// 4️⃣ Runtime validation  ---------------------

    // const result = UserSchema.safeParse({
    //   name: "Dev",
    //   age: "18",
    // });

    // if (!result.success) {
    //   console.log(result.error);
    // }


// Zod will catch invalid data at runtime.

import { z } from "zod";
import express from "express";

const app = express();

// Define the schema for profile update
const userProfileSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().min(18).optional(),
});

app.put("/user", (req, res) => {
  const { success } = userProfileSchema.safeParse(req.body);
  const updateBody = req.body; // how to assign a type to updateBody?

  if (!success) {
    res.status(411).json({});
    return;
  }

  // update database here

  res.json({
    message: "User updated",
  });
});



// now understanding Type Inference in Zod ----------------

// in above code if we hover on "updateBody" its type is not defined, now we want something like extracting the typr from scheme something like that

// Type inference = TypeScript figures out the type for you, instead of you writing it twice.

const userProfileSchema2 = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().min(18).optional(),
});

type finalUserSchema = z.infer<typeof userProfileSchema> //directly this instead of :
// type finalUserSchema = {
//     name:string,
//     email:string,
//     age?:number
// };