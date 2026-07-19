const checkResult = (marks) => {
return new Promise((resolve, reject) => {
if (marks >= 35) {
5
resolve(`Student passed with ${marks} marks.`);
} else {
reject(`Student failed with ${marks} marks.`);
}
});
};
checkResult(55)
.then((message) => {
console.log(message);
})
.catch((error) => {
console.log(error);
});