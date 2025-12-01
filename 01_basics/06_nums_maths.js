// const score=400
// console.log(score)
// const balance =new Number(100)

// console.log(balance)

// console.log(balance.toString().length) //=> balance number converted to string whose length is 3
// console.log(balance.toFixed(2))// => 100.00 add 2 0's or upto 2 decimals

// const otherNumber =23.8966
// console.log(otherNumber.toPrecision(3))

// /*Returns a string containing a number represented either in exponential or fixed-point notation with a specified number of digits.

// @param precision — Number of significant digits. Must be in the range 1 - 21, inclusive.*/


// const hundreds=1000000
// console.log(hundreds.toLocaleString('en-IN'))//=>it converts numbers to INDIAN commas system


/* ***************************Maths************************************/

// console.log(Math)
// //MOSTLY USED

// console.log(Math.abs(-4)); //=> absolute value gives answer 4
// console.log(Math.round(4.3));//=> it round of the value answer is 4
// console.log(Math.ceil(4.2))//=> gives always bigger integer
// console.log(Math.floor(4.2))//=> gives always just smaller integer
// console.log(Math.min(4,3,5,1))//=> gives minimum one 

console.log(Math.random()) //=> always gives random value to 0 to 1
console.log((Math.random()*10) + 1)//=> minimum value is 1 

const min = 10
const max=20

console.log(Math.floor((Math.random() * (max-min+1))) + min) //=> genral formula or trick to find number between min and max 

