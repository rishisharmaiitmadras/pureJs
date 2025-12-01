// Immediately Invoked Function Expressions (IIFE)
//MEANS WE HAVE TO START THE FUNCITON IMMEDIATELY NOT TO POLLUTE A GLOBAL SCOPE
// FOR IIFE FUNCTION WE HAVE TO END WITH ";" AFTER THE FUNCTION
(function chai(){
    console.log(`DB CONNECTED `)
})();

( (name)=> {
    console.log(`DB CONNECTED two ${name}`)
})("hitesh");// this is name IIFE FUNCTION USING PARAMETER


