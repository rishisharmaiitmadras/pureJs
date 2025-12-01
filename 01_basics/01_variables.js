const accountId=144553
let accountEmail="hitesh@google.com"
var accountPassword="12345"
accountCity="Jaipur"
let accountState;
//accountId=2 // not allowed

/*
    Prefer not use VAR variable because of block and functional scope 

Let, Const have block while var functional scope,
Const Variables Cannot reassigned after initialization, let variable Can be reassigned but not redeclared
*/
accountEmail="hc@hc.com"
accountPassword="212124"
accountCity="bengaluru"
console.log(accountId);

console.table([accountId,accountEmail,accountCity,accountPassword,accountState])





