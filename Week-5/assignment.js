// For Loop:

// 1.
// for(let i=1;i<=10;i++){
//     console.log(i);
// }

// 2.
// let sum=0   
//   for(i=0;i<=10;i++){
//     sum=sum+i;
//   }
   
// console.log(sum);

// 3. 

// let fruits=["apple","orange","grapes","pineapple"];
// for(let i=0;i<fruits.length;i++){
//     console.log(fruits[i]);
// }


// while loop

// 1.

// let i=1;
// while(i<=5){
//     console.log(i);
//     i++
// }

// 2.
// let i=0;
// while(i<20){
//     i=i+1;
//     i++
//     console.log(i);
   
// }

// for of

// 2.
//  let fruits=["apple","orange","grapes","pineapple"];
//  for(let fruit of fruits){
//     console.log(fruit)
//  }

// 1. 

// let names = "Abishek";
// for(let name of names){
//     console.log(name);
// }

// for each

//  1.
 
//  let fruits=["apple","orange","grapes","pineapple"];

//  fruits.forEach((fruit)=>{
//     console.log(fruit);
//  })

// Map

// 1.

// let numbers=[1,2,3,4,5]
// let num=numbers.map((n)=>{
//     return (n*2);
// })
// console.log(num)

// reduce``

// let numbers=[1,2,3,4,5,6,7,8,9,10];
// let total=numbers.reduce((total,n)=>{
//     return total+n
// },0)
// console.log(total)

// settime out

// let name="abishek";
// setTimeout(() => {
//     console.log(name)
    
// }, 5000);

// let names="abishek";
// setInterval(() => {
//     console.log(names)
    
// },2000)

// promise

// let orderdelivered= new Promise((resolve,reject)=>{
//     let success=true;
//     if(success){
//         resolve("order delivered")
//     }
//     else{
//         reject("not delivered")
//     }
// })

// orderdelivered.then((deliver)=>{
//     console.log(deliver)
// }).catch((error)=>{
//     console.log(error)
// })

// 1.
// let age= new Promise((resolve,reject)=>{
//     let age=20;
//     if (age>18){
//         resolve("Age is greator than 18")
//     }
//     else{
//         reject("Age is not greator than 18")
        
//     }
// })

// age.then((resolve)=>{
//     console.log(resolve)
// }).catch((reject)=>{
//     console.log(reject)
// })

// 2.
// let age= new Promise((resolve,reject)=>{
//     let age=20;
//     if (age>18){
//         resolve("Age is greator than 18")
//     }
//     else{
//         reject("Age is not greator than 18")
        
//     }
// })
// setTimeout(()=>{

//     age.then((resolve)=>{
//     console.log(resolve)
// }).catch((reject)=>{
//     console.log(reject)
// })



// },3000)

// 3.
// let age= new Promise((resolve,reject)=>{
//     let age=15;
//     if (age>18){
//         resolve("Age is greator than 18")
//     }
//     else{
//         reject("Age is not greator than 18")
        
//     }
// })

// age.then((resolve)=>{
//     console.log(resolve)
// }).catch((reject)=>{
//     console.log(reject)
// })

async function orderdelivered(){
    console.log("order delivered")
}

async function orderpicked(){
    console.log("order picked")
    await orderdelivered();
}

async function orderplaced(){
    console.log("order placed")
    await orderpicked();

}

orderplaced();
