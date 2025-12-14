// if

// let age = 18;
// if(age>18){
//     console.log("Major");
// }

// if else

//     let age = 16;
//     if(age>18){
//     console.log("Major");
// }
// else{
//     console.log("Minor")
// }

// else if

// let Rate=91;
// if(Rate>90){
//     console.log("High budget");
// }
// else if (Rate>80){
//     console.log("Average")
// }
// else{
//     console.log("low")
// }

// // switch

// let age=80;
// switch(true){
//     case age>90:
//         console.log("Old");
//         break;
//     case age>80:
//         console.log("Medium");
//         break;
//     case age>70:
//         console.log("small");
//         break;
//     default:
//         console.log("Human")
// }

// let color = "red";

// switch (color) {
//   case "red":
//     console.log("Stop!");
//     break;
//   case "yellow":
//     console.log("Ready!");
//     break;
//   case "green":
//     console.log("Go!");
//     break;
//   default:
//     console.log("Unknown color");
// }

// Ternary operator

// let age=18;

// let message=age>=20?"Eliblible for vote":"Not eligilble for vote";
// console.log(message);


// Arrays

// let numbers = [1,2,3,4,5,6,7,8,9,10];
// console.log(numbers);
// console.log(numbers.length);

// let fruits = ["apple","orange","Mango"];
// console.log(fruits);
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);
// console.log(fruits.length);

// Array methods:

// ADD at the last:

let fruits = ["apple","orange","Mango"];
fruits.push("grapes");
console.log(fruits);

// add at the front:

let fruitssss = ["apple","orange","Mango"];
fruitssss.unshift("grapes");
console.log(fruitssss);

// remove at the last:

let fruitss = ["apple","orange","Mango","grapes"];
fruitss.pop();
console.log(fruitss);

// remove at the front:

let fruitsss = ["apple","orange","Mango","grapes"];
// fruitsss.shift();
// console.log(fruitsss);
// console.log(fruitsss.indexOf("orange"));
// console.log(fruits.includes("apple"));

// for(let fruit of fruits){
//     console.log(fruit);
// }


fruits.forEach((fruit)=>{
    console.log(fruit)
})