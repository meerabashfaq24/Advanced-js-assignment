// module pattern = hide data inside function

const counter = (function () {
  let count = 0;

  return {
    increment: function () {
      count++;
      console.log(count);
    }
  };
})();

counter.increment();
counter.increment();