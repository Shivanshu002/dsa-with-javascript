// 1. Reverse a String
// Type 1 Solution (without built-in functions)
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// Type 2 Solution (with built-in functions)
function reverseStringWithBuiltIn(str) {
    return str.split('').reverse().join('');
}

// 2. Factorial of a Number
// Type 1 Solution (without built-in functions)
function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Type 2 Solution (with built-in functions)
function factorialWithBuiltIn(n) {
    return n === 0 ? 1 : n * factorialWithBuiltIn(n - 1);
}

// 3. Fibonacci Sequence
// Type 1 Solution (without built-in functions)
function fibonacci(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

// Type 2 Solution (with built-in functions)
function fibonacciWithBuiltIn(n) {
    return n <= 1 ? n : fibonacciWithBuiltIn(n - 1) + fibonacciWithBuiltIn(n - 2);
}

// 4. Prime Number Check
// Type 1 Solution (without built-in functions)
function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// Type 2 Solution (with built-in functions)
function isPrimeWithBuiltIn(num) {
    return num > 1 && [...Array(num).keys()].slice(2).every(i => num % i !== 0);
}

// 5. Palindrome Check
// Type 1 Solution (without built-in functions)
function isPalindrome(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return str === reversed;
}

// Type 2 Solution (with built-in functions)
function isPalindromeWithBuiltIn(str) {
    return str === str.split('').reverse().join('');
}

// 6. Merge Two Sorted Arrays
// Type 1 Solution (without built-in functions)
function mergeSortedArrays(arr1, arr2) {
    let merged = [], i = 0, j = 0;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            merged.push(arr1[i++]);
        } else {
            merged.push(arr2[j++]);
        }
    }
    return merged.concat(arr1.slice(i)).concat(arr2.slice(j));
}

// Type 2 Solution (with built-in functions)
function mergeSortedArraysWithBuiltIn(arr1, arr2) {
    return arr1.concat(arr2).sort((a, b) => a - b);
}

// 7. Find the Maximum Element in an Array
// Type 1 Solution (without built-in functions)
function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Type 2 Solution (with built-in functions)
function findMaxWithBuiltIn(arr) {
    return Math.max(...arr);
}

// 8. Remove Duplicates from an Array
// Type 1 Solution (without built-in functions)
function removeDuplicates(arr) {
    let unique = [];
    for (let i = 0; i < arr.length; i++) {
        if (!unique.includes(arr[i])) {
            unique.push(arr[i]);
        }
    }
    return unique;
}

// Type 2 Solution (with built-in functions)
function removeDuplicatesWithBuiltIn(arr) {
    return [...new Set(arr)];
}

// 9. Count Vowels in a String
// Type 1 Solution (without built-in functions)
function countVowels(str) {
    let count = 0;
    const vowels = 'aeiouAEIOU';
    for (let char of str) {
        if (vowels.includes(char)) count++;
    }
    return count;
}

// Type 2 Solution (with built-in functions)
function countVowelsWithBuiltIn(str) {
    return str.split('').filter(char => 'aeiouAEIOU'.includes(char)).length;
}

// 10. Find the Length of a String
// Type 1 Solution (without built-in functions)
function stringLength(str) {
    let length = 0;
    for (let i = 0; str[i] !== undefined; i++) {
        length++;
    }
    return length;
}

// Type 2 Solution (with built-in functions)
function stringLengthWithBuiltIn(str) {
    return str.length;
}