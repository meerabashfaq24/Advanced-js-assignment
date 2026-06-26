// ES modules = import/export (modern way)

export function add(a, b) {
  return a + b;
}

// import example (just for understanding)
// import { add } from "./math.js";


// CommonJS = require (Node.js old system)

const math = {
  add: function (a, b) {
    return a + b;
  }
};

console.log(math.add(2, 3));