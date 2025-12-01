class User{
    constructor (username){
        this.username=username
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`);
        
    }
}

class Teacher extends User{
    //extends means saari properties user ki teacher mein aa gyi h
    constructor(username,email,password){
        super(username)
        this.email=email
        this.password=password

    }

    addCourse(){
        console.log(`new course was added by ${this.username}`);
        
    }


}
const chai=new Teacher("chai","chai@teacher.com","123"
)

chai.addCourse();

const masalaChai= new User("masalaChai")
masalaChai.logMe()

console.log(chai instanceof User);


