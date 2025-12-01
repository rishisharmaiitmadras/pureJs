// let myName="hitesh     "

// console.log(myName.length);

// // want "truelength prototype that gives us true length of myName which actual length is 11 but true is 6"

// console.log(myName.truelength);// challenge -> method


let myHeros =['thor','spiderman']


let heroPower ={
    thor:"hammer",
    spiderman:"sling",

    getSpiderPower:()=>{
        console.log(`spidy power is ${this.spiderman}`);
    }

}

Object.prototype.hitesh=()=>{
    console.log(`hitesh is present in all object`)
}

Array.prototype.heyHitesh=()=>{
    console.log(`hitesh says hello`)
}
// heroPower.heyHitesh():-> gives error because sirf array ko power di hain
// myHeros.heyHitesh()



// inheritance


const User ={
    name:"chai",
    email:"chai@google.com"
}
const Teacher={
    makeVideo:true
}

const TeachingSupport={
    isAvailable:false
}

const TASupport={
    makeAssignment:"JS Assignment",
    fullTime:true,
    __proto__:TeachingSupport
}

Teacher.__proto__=User

// modern Syntax

Object.setPrototypeOf(TeachingSupport,Teacher)

let anotherUserName="ChaiAurCode     "

String.prototype.trueLength=function(){
    // console.log(`${this}`)()
    // console.log(`${this.name}`)
    console.log(`True Length is ${this.trim().length}`)
}
anotherUserName.trueLength()