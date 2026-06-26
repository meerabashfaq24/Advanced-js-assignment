// prototype chain = JS checks object first, then parent (prototype)

const person = {
  name: "Ali",
  age: 22
};

const student = Object.create(person);

student.city = "Lahore";

console.log(student.city);  // Lahore (from student)
console.log(student.name);  // Ali (from prototype)