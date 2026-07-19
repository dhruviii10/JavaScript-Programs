class Student {
constructor(name, age) {
this.name = name;
7
this.age = age;
}
}
const student1 = new Student("Riya", 20);
const student2 = new Student("Aman", 21);
const student3 = new Student("Neha", 19);
const students = [student1, student2, student3];
students.forEach((student) => {
console.log(`Name: ${student.name}, Age: ${student.age}`);
});