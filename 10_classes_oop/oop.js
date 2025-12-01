const user ={
    username:"hitesh",
    loginCount:8,
    signedIn:true,

    getUserDetails:function(){
        // console.log("Got user Details from DataBase")
        // console.log(`Username:${this.username}`)
        console.log(this) //-> gives current context that is whole user
    }
}

// console.log(user.getUserDetails())
// // console.log(user.username)
// console.log(this)


const user2 ={
    username:"hitesh",
    loginCount:8,
    signedIn:true,

    getUserDetails:function(){
        // console.log("Got user Details from DataBase")
        // console.log(`Username:${this.username}`)
        console.log(this) //-> gives current context that is whole user
    }
}


// const promiseOne=new Promise()
const date=new Date() // this new keyword use to make multiple instance from single one 

function User(username,loginCount,isLoggedIn){
    this.username=username 
    this.loginCount=loginCount
    this.isLoggedIn=isLoggedIn
    this.greeting=function(){
        console.log(`welcome ${this.username}`)
    }
    return this 
}

const userOne=new User("hitesh" , 12,true)
const userTwo=new User("chai aur code",11,false)// after this userTwo over write the values to userOne also then isiliye new keyword kaam aata h
console.log(userTwo.constructor);

//jabhi bhi new keyword aata h to new object create hota h 
// constructor function call hota it packed all argument and de deta h
// this keyword se argument inject karta h
// then function mein aa jataa h



