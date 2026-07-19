const processPayment = () => {
return new Promise((resolve) => {
setTimeout(() => {
resolve("Payment Successful");
}, 4000);
});
};
console.log("Processing Payment...");
processPayment().then((message) => {
console.log(message);
});