const myNums=[1,2,3]
const intialVal=0
// const myTotal=myNums.reduce(function(acc,currval){
//     console.log(`acc :${acc} and currval:${currval}`);
    
//     return acc+currval
// },intialVal)// sabse accumulator ki value sabse pehle 0 hogi 

const myTotal=myNums.reduce( (acc,currval)=>acc+currval ,0)
console.log(myTotal)