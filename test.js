// ============================================================
// test.js - Intentional Error Code for CI/CD Agent Testing
// Contains: syntax errors, runtime errors, logic errors,
// type errors, async errors, and more.
// ============================================================

// --- 1. SYNTAX ERRORS ---

// 1a. Missing closing parenthesis
function greet(name {
  return "Hello, " + name;
}

// 1b. Missing closing brace
function add(a, b) {
  if (a > 0) {
    return a + b;
  // missing closing brace for if

// 1c. Unexpected token
const value = 42 +;

// 1d. Invalid assignment target
"hello" = 5;

// 1e. Duplicate parameter names (strict mode error)
"use strict";
function duplicate(a, a, b) {
  return a + b;
}

// 1f. Reserved word as variable name
const class = "test";

// 1g. Unterminated string literal
const message = "This string never ends;

// 1h. Extra comma in array (trailing is ok, but double comma creates holes - not error but bad practice)
const arr = [1,, 2,,, 3];

// --- 2. REFERENCE ERRORS ---

// 2a. Using undeclared variable
console.log(undeclaredVariable);

// 2b. Using variable before declaration (temporal dead zone)
console.log(tdzVar);
let tdzVar = 10;

// 2c. Accessing property on undefined reference
const result = someUndefinedObj.property;

// --- 3. TYPE ERRORS ---

// 3a. Calling a non-function
const num = 42;
num();

// 3b. Accessing property of null
const nothing = null;
console.log(nothing.toString());

// 3c. Calling method on undefined
let obj;
obj.method();

// 3d. Using new on non-constructor
const arrow = () => {};
const instance = new arrow();

// 3e. Read-only property assignment (strict mode)
const frozen = Object.freeze({ x: 1 });
frozen.x = 2;

// --- 4. LOGIC ERRORS ---

// 4a. Off-by-one error
function getLastElement(arr) {
  return arr[arr.length]; // should be arr.length - 1
}

// 4b. Assignment instead of comparison
function isEven(n) {
  if (n = 2) { // should be === or ==
    return true;
  }
  return false;
}

// 4c. Infinite loop
function runForever() {
  let i = 0;
  while (i >= 0) {
    i++; // i will always be >= 0, infinite loop
  }
}

// 4d. Wrong operator precedence
function calculate() {
  return 2 + 3 * 4; // returns 14, not 20
}

// 4e. Falsy value confusion
function checkValue(val) {
  if (val == false) { // "" and 0 also match
    return "no value";
  }
  return val;
}

// --- 5. ASYNC / PROMISE ERRORS ---

// 5a. Missing await
async function fetchData() {
  const response = fetch("https://api.example.com/data");
  const data = response.json(); // response is a Promise, not a Response
  return data;
}

// 5b. Unhandled promise rejection
function riskyAsync() {
  Promise.reject(new Error("Unhandled rejection!"));
}

// 5c. Async function without proper error handling
async function noTryCatch() {
  const res = await fetch("https://nonexistent.invalid/api");
  const json = await res.json();
  return json;
}

// 5d. Callback hell with error
function callbackHell(callback) {
  setTimeout(() => {
    setTimeout(() => {
      setTimeout(() => {
        throw new Error("Deep callback error");
      }, 100);
    }, 100);
  }, 100);
}

// --- 6. SCOPING ERRORS ---

// 6a. var hoisting pitfall
function scopeIssue() {
  console.log(x); // undefined due to hoisting, not ReferenceError
  var x = 5;
}

// 6b. Loop variable closure problem
function closureBug() {
  const funcs = [];
  for (var i = 0; i < 5; i++) {
    funcs.push(function() { return i; }); // all return 5
  }
  return funcs;
}

// 6c. Block scope confusion
function blockScope() {
  {
    let blockVar = "inside";
  }
  console.log(blockVar); // ReferenceError
}

// --- 7. IMPORT / MODULE ERRORS ---

// 7a. Importing non-existent module
const nonExistent = require("totally-fake-module-12345");

// 7b. Circular dependency simulation
const selfRef = require("./test.js");

// 7c. Invalid destructuring from import
const { nonExistentExport } = require("fs");

// --- 8. ARRAY / OBJECT ERRORS ---

// 8a. Mutating array during iteration
function removeEvens(arr) {
  arr.forEach((item, index) => {
    if (item % 2 === 0) {
      arr.splice(index, 1); // mutating during forEach
    }
  });
  return arr;
}

// 8b. Shallow copy trap
function shallowCopyBug() {
  const original = { nested: { value: 1 } };
  const copy = { ...original };
  copy.nested.value = 999; // also modifies original
  return original.nested.value; // returns 999, not 1
}

// 8c. Comparing objects incorrectly
function compareObjects() {
  const a = { x: 1 };
  const b = { x: 1 };
  return a === b; // false, reference comparison
}

// 8d. Missing return in Array.map
function mapBug() {
  return [1, 2, 3].map(x => {
    x * 2; // missing return, returns [undefined, undefined, undefined]
  });
}

// --- 9. REGEX ERRORS ---

// 9a. Invalid regex
const badRegex = new RegExp("[invalid(");

// 9b. Catastrophic backtracking
const evilRegex = /^(a+)+$/;
evilRegex.test("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaab"); // hangs

// --- 10. NUMBER / MATH ERRORS ---

// 10a. Floating point precision
function floatBug() {
  return 0.1 + 0.2 === 0.3; // false
}

// 10b. Division by zero (no error in JS, returns Infinity)
function divide(a, b) {
  return a / b; // no check for b === 0
}

// 10c. parseInt without radix
function parseBug() {
  return parseInt("08"); // may be treated as octal in old engines
}

// 10d. NaN comparison
function nanBug() {
  const x = NaN;
  return x === x; // false, NaN !== NaN
}

// --- 11. SECURITY ISSUES ---

// 11a. eval usage
function dangerousEval(userInput) {
  return eval(userInput); // code injection risk
}

// 11b. SQL-injection-like string building
function buildQuery(userId) {
  return "SELECT * FROM users WHERE id = " + userId;
}

// 11c. Hardcoded credentials
const DB_PASSWORD = "super_secret_password_123";
const API_KEY = "sk-1234567890abcdef1234567890abcdef";

// 11d. innerHTML XSS vulnerability
function renderComment(comment) {
  document.getElementById("comments").innerHTML = comment;
}

// --- 12. EXCEPTION HANDLING ERRORS ---

// 12a. Catching and swallowing errors
function silentFail() {
  try {
    JSON.parse("not valid json{{{");
  } catch (e) {
    // silently swallowed
  }
}

// 12b. Throwing non-Error objects
function badThrow() {
  throw "something went wrong"; // should throw new Error(...)
}

// 12c. Finally block overriding return
function finallyBug() {
  try {
    return "try";
  } finally {
    return "finally"; // overrides "try" return
  }
}

// --- 13. CLASS / PROTOTYPE ERRORS ---

// 13a. Missing super() call
class Animal {
  constructor(name) {
    this.name = name;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    // missing super(name) call
    this.breed = breed; // ReferenceError
  }
}

// 13b. Using 'this' before super
class Cat extends Animal {
  constructor(name) {
    this.lives = 9; // must call super first
    super(name);
  }
}

// 13c. Incorrect method context
class Counter {
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count++;
  }
}
const counter = new Counter();
const inc = counter.increment;
inc(); // 'this' is undefined in strict mode

// --- 14. MISCELLANEOUS ERRORS ---

// 14a. Comma operator confusion
const x = (1, 2, 3); // x === 3, not an array

// 14b. Semicolon insertion pitfall
function returnBug() {
  return
    { value: 42 }; // returns undefined, not the object
}

// 14c. typeof null bug
function typeCheck(val) {
  if (typeof val === "object") {
    return val.toString(); // fails if val is null
  }
}
typeCheck(null); // typeof null === "object"

// 14d. with statement (deprecated)
with (Math) {
  console.log(PI); // confusing scope
}

// 14e. Arguments object mutation
function mutateArgs(a) {
  arguments[0] = 99;
  return a; // may return 99 in sloppy mode
}

// 14f. Accidental global variable
function leakyFunction() {
  leaked = "I am global now"; // missing let/const/var
}

// 14g. Delete non-configurable property
const strict = {};
Object.defineProperty(strict, "prop", { configurable: false, value: 1 });
delete strict.prop; // silent fail (or TypeError in strict mode)

// 14h. Symbol edge cases
const sym = Symbol("test");
const str = "prefix" + sym; // TypeError: Cannot convert a Symbol value to a string

console.log("=== Error test file loaded ===");
