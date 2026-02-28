const A = 23;
const B = 42;

// const C = A + B;
const C = A * B;

function factorial(n) {
  if (n === 0) {
    return 1;
  }
    return n * factorial(n - 1); 
}
const result = factorial(5);


console.log(C);
console.log(result);