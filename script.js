//alert ("hello world")
console.log ("Welcome to simple calculator");

let num1 = parseFloat(prompt ("Enter the first number : "))
let operator = prompt("Enter the operator you want (+,-,*,/): ")
let num2 = parseFloat(prompt("Enter second number : "))
let result ;


if (isNaN(num1) || isNaN(num2)) {
    console.log ("Please enter valid numbers");
}
else {
    switch(operator) {
        case "+":
            result = num1+num2;
            break;
        case "-":
            result = num1-num2;
            break;
        case "*":
            result = num1*num2;
            break;
        case "/":
            if(num2 === 0){
                console.log ("0 divide not allowed");
            }
            else {
                result = num1/num2;
            }
            break;
        default:
            console.log ("Invalid operator");
    }
    if (result !== undefined) {
        console.log (`Result: ${num1} ${operator} ${num2} = ${result}`);
        
    }
}