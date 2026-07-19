class Rectangle {
constructor(length, width) {
this.length = length;
this.width = width;
}
findArea() {
return this.length * this.width;
}
}
const rectangle1 = new Rectangle(10, 5);
console.log(`Area of rectangle: ${rectangle1.findArea()}`);