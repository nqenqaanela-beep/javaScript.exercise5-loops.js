// 1. multiply - takes 3 parameters and multiplies them
// Note: Arguments must NOT be the same number
function multiply(a, b, c) {
    if (a === b || b === c || a === c) {
        return "Error: All numbers must be different";
    }
    return a * b * c;
}

// 2. convertToSeconds - function expression that converts minutes to seconds
const convertToSeconds = function(minutes) {
    return minutes * 60;
};

// 3. fahrenheitToCelsius - converts F to C
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

// 4. reverseString - returns the reverse of a string
function reverseString(str) {
    return str.split('').reverse().join('');
}

// 5. countVowels - returns the number of vowels in a string
function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

// 6. isPrime - returns true if number is prime, false otherwise
function isPrime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

// Testing isPrime with 4 numbers as requested
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false
console.log(isPrime(13)); // true
console.log(isPrime(1));  // false