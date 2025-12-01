const userEmail=[]

if(userEmail){
    console.log("Got user Email")
}

else{
    console.log("Dont have user Email")

}

//Falsy values
// false, 0 ,-0, BigInt 0n,"",null , undefined,NaN

//Truthy values
// "0",'false'," ",[],{}, function(){}--> empty function 

const emptyObj={}

if(Object.keys(emptyObj).length===0){
    console.log("Object is empty")
}

//false==0 -> true
//false=='' -> true
//0 == '' -> true


