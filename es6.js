// destructuring = extract values from object

const user = {
  name: "Sara",
  age: 20
};

const { name, age } = user;

console.log(name);
console.log(age);


// spread = copy array

const arr = [1, 2, 3];
const newArr = [...arr, 4];

console.log(newArr);


// rest = collect values

function sum(...nums) {
  return nums;
}

console.log(sum(1, 2, 3));


// optional chaining = safe access

const person = {};

console.log(person.address?.city); // undefined (no error)