// singleton 
//Object.create

// object literals

const mySym=Symbol("key1")

const jsUser={//we can define key and values according to user
    
    name:"Hitesh",//value should be any thing , number , string , array anything
    "full name":"Hitesh choudhary",
    [mySym]:"myKey1",// if i want to refer the symbol we only have correct method to wrap up with square brackets if we dont then it give the type of string not symbol.  give==> [Symbol(key1)]: 'myKey1'
    age:18,
    location:"Jaipur",
    email:"hitesh@google.com",
    isLoggedIn:false,
    lastLoginDays:["Monday","Saturday"]
}

// console.log(jsUser.email)
// console.log(jsUser["email"])
// console.log(jsUser["full name"])
// console.log(jsUser[mySym])

jsUser.email="rishisharma098@gmail.com"
// console.log(jsUser)
//Object.freeze(jsUser)// it freeze the object after this we cannot change the value of object .
jsUser.email="rishiktp098@chatgpt.com"

// console.log(jsUser)


jsUser.greeting = function() {
    console.log("Hello Js User")
    
}

jsUser.greetingTwo=function(){
    console.log(`Hello Js User , `)
}

console.log(jsUser.greeting)

