/*
========================================
JavaScript Practice Notes
========================================
*/


/*
----------------------------------------
Problem 1:
Check if age lies between 10 and 20
----------------------------------------
*/

let userAge = 18;

if (userAge >= 10 && userAge <= 20) {
    console.log("Your age lies between 10 and 20.");
} else {
    console.log("Your age does not lie between 10 and 20.");
}



/*
----------------------------------------
Problem 2:
Simple Calculator using switch
Perform +, -, *, /
----------------------------------------
*/

let firstNumber = 9;
let operator = "*";
let secondNumber = 4;

switch (operator) {
    case "+":
        console.log(firstNumber + secondNumber);
        break;

    case "-":
        console.log(firstNumber - secondNumber);
        break;

    case "*":
        console.log(firstNumber * secondNumber);
        break;

    case "/":
        console.log(firstNumber / secondNumber);
        break;

    default:
        console.log("Invalid operator.");
}



/*
----------------------------------------
Problem 3:
Check if a number is divisible by 2 and 3
----------------------------------------
*/

let number = 6;

if (number % 2 === 0 && number % 3 === 0) {
    console.log("The number is divisible by both 2 and 3.");
} else {
    console.log("The number is NOT divisible by both 2 and 3.");
}



/*
----------------------------------------
Problem 4:
Driving eligibility using ternary operator
----------------------------------------
*/

let drivingAge = 18;

let message = drivingAge >= 18
    ? "You are eligible to drive."
    : "You are not eligible to drive.";

console.log(message);
