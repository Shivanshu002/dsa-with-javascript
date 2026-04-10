# 📺 DSA with JavaScript — YouTube Series

A structured series covering **Data Structures & Algorithms** using JavaScript, starting from the basics of the language itself.

---

## 📋 Series Overview

| # | Topic |
|---|-------|
| 0 | Baatcheet, Mahaul Setup & Preparation |
| 1 | JS Basics — Variables, Operators & Operations |

---

## 🎬 0 — Setup & Preparation

- Introduction and environment setup
- Tools and editor configuration

---

## 🎬 1 — JS Basics: Variables, Operators & Operations

### 📌 Core Concepts

- Variables in JavaScript
- Operators
- Operations on operators

---

### 🧩 Problems Covered

#### Variables & Type Coercion

- ➤ Sum of two integers
```js
let a = 5, b = 10;
console.log(a + b); // 15
```

- ➤ Relation between integer and string
```js
console.log(5 + "10"); // "510" (string concat)
console.log(5 - "2");  // 3 (numeric)
```

- ➤ Sum and message → **Type Coercion**
```js
let num = 5;
let msg = "Result is: " + num; // "Result is: 5"
console.log(msg);
```

- ➤ Accept and print the answer
```js
let input = prompt("Enter a number:");
console.log("You entered: " + input);
```

- ➤ Swap two variables via **3 methods**
```js
// Method 1: Using temp variable
let a = 5, b = 10, temp;
temp = a; a = b; b = temp;

// Method 2: Arithmetic
a = a + b; b = a - b; a = a - b;

// Method 3: Destructuring
[a, b] = [b, a];
```

---

### ⚙️ Operators

#### Arithmetic Operators
```js
console.log(10 + 3); // 13
console.log(10 - 3); // 7
console.log(10 * 3); // 30
console.log(10 % 3); // 1
console.log(10 / 3); // 3.33...
```

#### Relational Operators
```js
console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 >= 10); // true
console.log(10 <= 9);  // false
console.log(10 !== 5); // true
```

#### Logical Operators
```js
console.log(true && false); // false
console.log(true || false); // true
```

#### Unary Operators
```js
let x = 5;
console.log(x++); // 5 (post-increment, returns then increments)
console.log(++x); // 7 (pre-increment, increments then returns)
console.log(x--); // 7 (post-decrement)
console.log(--x); // 5 (pre-decrement)
```

---

### 🔥 Unary Operator Problems

**Problem 1:**
```js
let i = 11;
i = i++ + ++i;
console.log(i); // 24
```

**Problem 2:**
```js
let a = 11, b = 22;
let c = a + b + a++ + b++ + ++a + ++b;
console.log("a=" + a);
console.log("b=" + b);
console.log("c=" + c);
```

**Problem 3:**
```js
let b = true;
b++;
console.log(b); // 2 (true coerces to 1)
```

**Problem 4:**
```js
let a = 11++;
console.log(a); // ❌ SyntaxError: Invalid left-hand side
```

**Problem 5:**
```js
let i = 11;
let j = --(i++); // ❌ SyntaxError: Invalid left-hand side
```

---

### 🔢 Math Functions

| Function | Description | Example |
|----------|-------------|---------|
| `Math.round()` | Round to nearest integer | `Math.round(4.6)` → `5` |
| `Math.ceil()` | Round up | `Math.ceil(4.1)` → `5` |
| `Math.floor()` | Round down | `Math.floor(4.9)` → `4` |
| `Math.trunc()` | Remove decimal part | `Math.trunc(4.9)` → `4` |
| `Math.pow()` | Power / exponentiation | `Math.pow(2, 3)` → `8` |
| `Math.sqrt()` | Square root | `Math.sqrt(25)` → `5` |
| `Math.cbrt()` | Cube root | `Math.cbrt(27)` → `3` |
| `Math.abs()` | Absolute value | `Math.abs(-7)` → `7` |
| `Math.max()` | Maximum of values | `Math.max(1,5,3)` → `5` |
| `Math.min()` | Minimum of values | `Math.min(1,5,3)` → `1` |
| `Math.random()` | Random number (0 to 1) | `Math.random()` → `0.472...` |
| `.toFixed()` | Fix decimal places | `(3.14159).toFixed(2)` → `"3.14"` |

---

### 📐 Math Problems

- ➤ Calculate **area and perimeter** of a rectangle
```js
let l = 10, b = 5;
console.log("Area:", l * b);           // 50
console.log("Perimeter:", 2 * (l + b)); // 30
```

- ➤ Generate **OTP**
```js
let otp = Math.floor(Math.random() * 9000) + 1000;
console.log("OTP:", otp); // e.g. 4823
```

- ➤ **Area of triangle** using Heron's formula
```js
let a = 3, b = 4, c = 5;
let s = (a + b + c) / 2;
let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
console.log("Area:", area); // 6
```

- ➤ **Circumference of a circle**
```js
let r = 7;
let circumference = 2 * Math.PI * r;
console.log("Circumference:", circumference.toFixed(2)); // 43.98
```

---

## 🛠️ Prerequisites

- Basic understanding of programming
- Node.js installed (or browser console)
- Any code editor (VS Code recommended)

---

> 💡 **Tip:** Run all code snippets in Node.js or browser DevTools console for quick output.