let firstNumber = 10;
let secondNumber = 20;
console.log("Before swapping:");
console.log(`First number: ${firstNumber}`);
console.log(`Second number: ${secondNumber}`);
[firstNumber, secondNumber] = [secondNumber, firstNumber];
console.log("After swapping:");
console.log(`First number: ${firstNumber}`);
console.log(`Second number: ${secondNumber}`);