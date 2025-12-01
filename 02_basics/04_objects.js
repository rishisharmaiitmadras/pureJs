
//const tinderUser = new Object() this is a singleton object 
const tinderUser={} // this is non-singelton object
tinderUser.id="123abc"
tinderUser.name="Sammy"
tinderUser.isLoggedIn=false
// console.log(tinderUser);

const regularUser={
    email:"som@gmail.com",
    fullname:{
        userfullname:{
            firstname:"hitesh",
            lastname:"choudhary"
        }
    }
}
// console.log(regularUser.fullname.userfullname.firstname);

const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}
const obj4={4:"a",5:"b"}

//const obj3={obj1,obj2}
// const obj3=Object.assign({},obj1,obj2,obj4)// {} is target and all obj is source

const obj3={...obj1,...obj2,...obj4}
//console.log(obj3);

const users=[
    {

        id:1,
        email:"h@gmail.com"
    },
    {

    },
    {

    }
]

users[1].email
// console.log(tinderUser)

// console.log(Object.keys(tinderUser))//very very important
// console.log(Object.values(tinderUser))
// console.log(Object.entries(tinderUser))

// console.log(tinderUser.hasOwnProperty('isLoggedIn'))//if isLoggedIn property is there or not .


/********************************************************************** */
//Destructuring

const course={
    courseName:"js in hindi",
    price:999,
    courseInstructor:"hitesh"
}

//course.courseInstructor

const {courseInstructor:instructor}=course

//console.log(courseInstructor)
console.log(instructor);

// const navbar=({company})=>{//destructuring of company

// }

// navbar(company="hitesh")

