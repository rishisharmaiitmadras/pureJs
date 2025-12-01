const promiseOne = new Promise(function (resolve, reject) {
    //Do an Async Tast
    // DB CALLS , CRYPTOGRAPHY TASK , NETWORK CALL
    setTimeout(() => {
        console.log("Async Task is Complete");
        resolve()

    }, 1000);
})

promiseOne.then(function () {// resolve kaa connection hai ".then" ke saath
    console.log("Promise Consume")

})

new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("Async task 2 Complete")
        resolve()
    }, 1000)
}).then(function () {
    console.log("Async 2 resolved")
})


const promiseThree = new Promise(function (resolve, reject) {

    setTimeout(function () {
        resolve({ username: "chai", email: "chai@example.com" })
    }, 1000)

})
promiseThree.then(function (user) {
    console.log(user)

})

const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true
        if (!error) {
            resolve({ username: "hitesh", password: "123" })

        }
        else {
            reject("Error: Something went wrong")
        }
    }, 2000);
})

promiseFour.then((user) => {
    console.log(user);
    return user.username

}).then((username) => {
    console.log(username)
}).catch((error) => {
    console.log(error)

}).finally(() => console.log("The promise is either resolved or rejected "))


const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(() => {
        let error = true
        if (!error) {
            resolve({ username: "hitesh", password: "123" })

        }
        else {
            reject("Error: Something went wrong")
        }
    }, 1000)
})

async function consumePromiseFive() {
    try {
        const response = await promiseFive // promise is object not to be done like promiseFive() nahi lagaenge paranthesis
        console.log(response)// async await directly errors ko handle nhi karte skte h


    } catch (error) {

        console.log(error)
    }
}
consumePromiseFive()




