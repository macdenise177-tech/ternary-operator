console.log("Exercise 1");
//Ternary operator
let passwordLength =10;
let result = passwordLength >=8 ?"Password is strong":"Password is weak";
console.log("Ternary operator:");
console.log(result);

// If-else statement
if(passwordLength >=8){
    result = "Password is strong";
}else{
    result = "Password is weak";
}
console.log("if-Else statement:");
console.log(result);
console.log("***************");

console.log("Exercise 2");
let purchaseAmount = 120;
let shipping= purchaseAmount >= 100 ? "Free shipping" : "Shipping cost applied";
console.log("Ternary operator:");
console.log(shipping);

//if-else statement
if(purchaseAmount >= 100){
    shipping = "Free shipping";
}else{
    shipping = "Shipping cost applied";
}
console.log("if-Else statement:");
console.log(shipping);
console.log("***************");

console.log("Exercise 3");
let hasPermission = false;
let access = hasPermission ? "Access granted" : "Access denied";
console.log("Ternary operator:");
console.log(access);

//if-else statement
if(hasPermission){
    access = "Access granted";
}else{    access = "Access denied";
}
console.log("if-Else statement:");
console.log(access);
console.log("***************");

console.log("Exercise 4");
let batteryLevel = 15;
let batteryStatus = batteryLevel >= 20 ? "Battery level is sufficient" : "Battery level is low";
console.log("Ternary operator:");
console.log(batteryStatus);

//if-else statement
if(batteryLevel >= 20){
    batteryStatus = "Battery level is sufficient";
}else{    batteryStatus = "Battery level is low";
}console.log("if-Else statement:");
console.log(batteryStatus);
console.log("***************");

sole.log("Exercise 5");
let isOnLine = false;
let connection = isOnLine ? "You are online" : "You are offline";
console.log("Ternary operator:");
console.log(connection);

//if-else statement
if(isOnLine){
    connection = "You are online";
}else{    connection = "You are offline";
}console.log("if-Else statement:");
console.log(connection);