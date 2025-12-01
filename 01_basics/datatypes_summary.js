// Primitive data types

// 7 types : String, Number , Boolean ,null , undefined ,symbol,BigInt

//JavaScript is Dynamically typed language:--> not have to defined the type of variable either it is string, integer , or any other

const id= Symbol('123')
const anotherId=Symbol('123')
const value=null
const undefinedValue=undefined;
console.log(id===anotherId)

const bigNumber=32626614651651466465467987n
console.log(typeof id) //=> Symbol
console.log(typeof value) //=> "object"
console.log(typeof undefinedValue) // => "undefined"
//typeof of function is "Object Function"





// Reference Type (Non-Primitive DataTYPES)

// Arrays , Objects, Functions

const heros=["shaktiman", "naagraj","doga"];

let myObj={
    name:"hitesh",    
    age:22,
}

const myFunction=function(){
    console.log("hello world")
}

console.log(typeof bigNumber)


//********************************************************************** */

// STACK(PRIMTIVE) , HEAP(NON-PRIMITIVE)

// if any memory defines in stack in this that memory makes duplicate of itself ,
// if any memory defines in heap in this that memory makes changes on it original one not making any duplicates or pass by reference

let myYoutubeName="hiteshchoudharydotcom"

let anotherName=myYoutubeName
anotherName="chaiaurcode"
console.log(myYoutubeName)
console.log(anotherName)








