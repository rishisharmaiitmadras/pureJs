//this is global scope
const b=4
let a =300 // this "a" is totally independent from inside of block scope 
if(true){// this is block scope -> iske andar assign value iss se bahar nhi jaani chahiye jo ki var variable ki jaati h jaise humne dekha ki var andar assign and declare hua aur usko hum use kar sakte h global mein jo ki bekar h but vice versa for let and const.
    let a=10
    const b=20
    // console.log(`Inner scope "a" value is ${a}`)
    // console.log(b)
    // var c= 30
}
//console.log(`this a is global scope declaration whose value is ${a}`)




// console.log(a);-> a is not defined because this variable is let 
//console.log(b);//-> b is not defined beacuase this variable is const 
// console.log(c);// -> c is defined because this variable is var

function One(){
    const username="hitesh"

    function two(){
        const website="youtube"
        console.log(username)
    }
    // console.log(website)

    two()
}
// One()

// +++++++++++++++ INTERESTING +++++++++++++++++++++++++++++++++ +++++

console.log(addOne(5))
function addOne(num){//in this declaration se pehle accessing possible
    return num +1
}


//addTwo(6)--> gives error cannot access it before intialization
const addTwo= function(num){//in this method declaration se pehle accessing not possible
    return num +2

}

// addTwo(5) 








