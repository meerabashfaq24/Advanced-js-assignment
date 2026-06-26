// iterator = goes through values one by one

const fruits = ["apple", "banana", "mango"];

const it = fruits[Symbol.iterator]();

console.log(it.next());
console.log(it.next());


// generator = function that pauses using yield

function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = numbers();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());