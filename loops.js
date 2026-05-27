// TODO: Create an array called numbers with values 1 through 5
let numbers = [1, 2, 3, 4, 5];

// TODO: Write a for loop that prints each number in the array
console.log("For loop - print each number:");
for (let a = 0; a < numbers.length; a++) {
  console.log(numbers[a]);
}

// TODO: Write a while loop that counts down from 5 to 1
console.log("\nWhile loop - count down from 5 to 1:");
let a = 5;
while (a >= 1) {
  console.log(a);
  a--;
}

// TODO: Create a loop that prints only even numbers from the numbers array
console.log("\nLoop - print only even numbers:");
for (let num of numbers) {
  if (num % 2 === 0) {
    console.log(num);
  }
}

// TODO: Create a loop that calculates the sum of all numbers in the array
console.log("\nLoop - calculate sum:");
let sum = 0;
for (let num of numbers) {
  sum += num;
}
console.log("Sum of numbers:", sum);