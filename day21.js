
let numbers = [2, 5, 8, 11, 14];

console.log("Original Array:", numbers);

let doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);

let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);

let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Sum:", sum);

let greaterThanTen = numbers.find(num => num > 10);
console.log("First > 10:", greaterThanTen);


let hasValue = numbers.includes(8);
console.log("Includes 8:", hasValue);
