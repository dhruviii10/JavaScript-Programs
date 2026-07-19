class Student {
constructor(id, name, age, course) {
this.id = id;
this.name = name;
this.age = age;
this.course = course;
}
}
const student1 = new Student(1, "Riya", 20, "MCA");
const student2 = new Student(2, "Aman", 21, "BCA");
const student3 = new Student(3, "Neha", 19, "BBA");
const student4 = new Student(4, "Rahul", 22, "MCA");
const student5 = new Student(5, "Priya", 20, "BCA");
const students = [
student1,
student2,
student3,
student4,
student5
];
const { id, name, age, course } = students[0];
console.log("First student details:");
console.log(`ID: ${id}`);
console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log(`Course: ${course}`);

const printStudentNames = (studentList) => {
console.log("\nStudent names:");
studentList.forEach(({ name }) => {
console.log(name);
});
};
printStudentNames(students);

const loadStudentData = () => {
return new Promise((resolve) => {
setTimeout(() => {
resolve(students);
9
}, 3000);
});
};

const displayStudentData = async () => {
try {
console.log("\nLoading student data...");
const loadedStudents = await loadStudentData();
console.log("Student data loaded successfully.\n");
loadedStudents.forEach(({ id, name, age, course }) => {
console.log(
`ID: ${id}, Name: ${name}, Age: ${age}, Course: ${course}`
);
});
} catch (error) {
console.log("Unable to load student data:", error);
}
};
displayStudentData();