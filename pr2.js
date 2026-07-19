class Employee {
constructor(name, salary) {
this.name = name;
this.salary = salary;
}
showSalary() {
console.log(`${this.name} earns ${this.salary}.`);
}
}
const employee1 = new Employee("Riya", 50000);
employee1.showSalary();

