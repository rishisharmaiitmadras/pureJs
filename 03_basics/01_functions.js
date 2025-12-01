function sayMyName(){
    console.log("r")
    console.log("i")
    console.log("s")
    console.log("h")
    console.log("i")
}

//sayMyName -> without parenthesis "()" it is reference
// sayMyName() -> with parenthesis "()" is is execution of function

function loginUserMessage(userName="Sam"){
    if(!userName){
        console.log("Software automatic taken a UserName as you not entered ")
        // console.log("Please enter a username");
        return
    }
    return `${userName} just logged in`
}
//console.log(loginUserMessage())--> its answer is-> undefined just logged in
console.log(loginUserMessage("Hitesh")) //--> Hitesh just logged in 

function calculateCartPrice(...num1){ 
    return num1
}

// console.log(calculateCartPrice(2))
// if we have many values then we use "..."<-- it is "REST OPERATOR" in function then it return array
// Or we can do function calculateCarPrice(val1,val2,...num1)
console.log(calculateCartPrice(200,400,500))

const user={
    username:"Hitesh",
    price:99
}

function handleObject(anyObject){
    console.log(`username is ${anyObject.username} and price is ${anyObject.price}`)
}
// handleObject(user)
handleObject({
    username:"sam",
    price:399
})

const myNewArray=[200,400,600]

function returnSecondValue(getArray){
    return getArray[1]

}
// console.log(returnSecondValue(myNewArray))






