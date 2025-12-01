class User{
    constructor(username){
        this.username=username


    }
    logMe(){console.log(`Username: ${this.username}`);
    }

    static createId(){// static use karne or access karne se hata deta h
        return `123`
    }
}

class Teacher extends User{
    constructor(username,email){
        super (username)
        this.email=email

    }
}

const iphone=new Teacher("iphone","i@apple.com")
iphone.logMe()
const hitesh=new User("hitesh")
// console.log(hitesh.createId())