const user = {
    username:"Hitesh",
    price:999,
    
    welcomeMessage:function(){
        console.log(`${this.username} , welcome to website `);
        
    }
}
// user.welcomeMessage()
// user.username="sam"
// user.welcomeMessage()
//console.log(this)//-> in node "this" gives empty object but in browser it give all window objects that is click , fetch etc.



/////////////////////////////////////////////////////////////////////////



// function chai(){
// //     let username="hitesh"
// //     console.log(this.username)//this cant be use in functions 
// // }
// // chai()


// const chai=function(){
//     let username="hitesh"
//     console.log(this.username)//in this type of function this cant be used
// }

const chai = ()=>{
    let username="hitesh"
    console.log(this);//in this also it cant be used
}

// const addTwo = (num1,num2)=>{
//     return num1+num2
// }
//there is one more option to do that is implicit return

const addTwo=()=>( num1+num2)

console.log(addTwo(5,6))
