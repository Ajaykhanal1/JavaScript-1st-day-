alert("Hello my name is Ajay Khanal.");
alert("I am Currently Studying in Triton College Kathmandu Nepal.");

console.log("Ajay khanal.");
// - not print because vs code is just code editor not js engine 
// - to print we have to inspact browser and look at console

// Variables in JavaScript
let age=24;
fullName = "Ajay khanal";
//to get output of those variable we use console at inspact
console.log(age);

let name = "Ajay"

let totalPrice = 1000;
totalPrice = 1500;
// we cannot re-declare those name age totalPrice in this block again 

const PI = 3.14;
// Changable not allowed

//  -- const and let are block code 
//  -- var is global code 

{
    let a = 5;
    console.log("Value of a in block 1st is :",a,)
    console.log(typeof a)
}
{
    let a = 10.5;
    console.log ("Value of a in block 2nd is :",a)
    console.log(typeof a)
}

let x = BigInt(123211);
console.log(typeof x)


// Non Primitive Data Type
const student ={
    fullName:"Ajay khanal",
    age:22,
    gpa:4.0,
    isPass:true
};
console.log(student);
console.log(typeof student)

console.log(typeof student.age)
student.age = 40;
student.fullName = "Raju Master";
console.log(student)