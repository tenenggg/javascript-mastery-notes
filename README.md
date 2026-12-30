# Javascript Mastery

These are my personal way of studying javascript, by writing codes and notes as comment. If you think this is also an effective way for you guys, feel free to clone and learn!

![Javascript Mind Map](mindmap.png)

## Overview
All the topics and learning materials are based on [W3Schools Javascript Tutorial](https://www.w3schools.com/js/), so this project follows their excellent syllabus closely. You can also check their site for more detailed explanations.

## How to Use
- **Study order**: Follow `Javascript list syllabus.txt`, which lists the files from first to last.
- **`.html` files**: Open them in a browser, then open the console (F12), since a lot of the output is only shown there. Read the source code too, because most of the notes are in the comments.
- **`Javascript Exercises/` files**: Run them with [Node.js](https://nodejs.org/), for example `node "Javascript Exercises/forloop.js"`. The exception is `stringsMethods.js`, which is a reference to read, not to run.
- **`*Reference.js` and `ReferenceArray.js` files**: These are lookup tables of properties and methods, so there is nothing to run.
- **Errors**: Some examples throw an error on purpose to show what goes wrong, such as `let.html`.

## Syllabus & Learned Topics

### 1. Fundamentals
- **Introduction**: Output methods, linking scripts, identifier rules, and the terms keyword, identifier, variable, and literal (`intro.html`, `output.html`, `syntax.html`, `whereto.html`, `myScript1.js`, `myScript2.js`).
- **Variables**: Declaring variables using `var`, `let`, and `const`. Understanding redeclaring vs reassigning, and block scope vs function scope (`variables.html`, `variables2.html`, `variables3.html`, `let.html`, `const.html`).
- **Data Types**: String, Number, BigInt, Boolean, Undefined, Null, Symbol, and Object (including Array, Function, and Date). Using `typeof`, `instanceof`, and `constructor` (`types.js`, `DataTypes.html`, `boolean.js`, `typeOf.html`).
- **Type Conversion**: Converting between strings, numbers, and booleans, and `String()` vs `toString()` (`TypeConversion.html`, `toString.html`).

### 2. Operators & Logic
- **Arithmetic & Assignment**: Operator precedence, assignment operators, and logical assignment `&&=`, `||=`, `??=` (`arithmetic.html`, `assignment.html`, `operators.html`).
- **Comparison**: Understanding `>`, `<`, `==`, `===`, and comparing strings or different data types (`comparisons.html`).
- **Logical & Short-circuit Evaluation**: How `&&` and `||` return values, not just true or false (`KeyDiffOperator.html`, `boolean.js`).
- **Nullish Coalescing**: How `??` checks for `null` or `undefined`, compared with the ternary operator (`operators.html`).

### 3. Control Flow
- **Conditionals**: Making decisions with `if`, `else if`, `else`, `switch`, and the ternary operator (`conditionals.html`).
- **Loops**: `for`, `while`, `do...while`, `for...in`, `for...of`, and `forEach`, and when to use each one (`loops.html`, `Javascript Exercises/forloop.js`).
- **Flow Control**: Using `break` and `continue`, with and without labels (`break.html`, `continue.html`).

### 4. Data Structures
- **Arrays**: Creating arrays, accessing elements, and `const` arrays (`arrays.html`, `ConstArray.html`).
    - **Methods**: `push`, `pop`, `shift`, `unshift`, `concat`, `flat`, `splice`, `slice`, and more (`arrayMethods.html`), plus a full method reference (`ReferenceArray.js`).
    - **Sorting**: `sort` with compare functions, `reverse`, random order, min/max, and sorting objects (`sortArray.html`).
    - **Searching**: `indexOf`, `includes`, `find`, `findIndex`, `findLast` (`searchArray.html`).
    - **Iteration**: `forEach`, `map`, `filter`, `reduce`, `every`, `some`, and the spread and rest operators (`IterationsArray.html`, `Javascript Exercises/arraymethods.js`).
- **Objects**: Properties, methods, `this`, constructors, nested objects, and ways to display an object (`objects.html`, `objectnotes.js`).
- **Destructuring**: Extracting values from arrays by position and from objects by name (`object&array_destructuring.html`).
- **Strings**: Quotes, escape characters, template literals, and string methods (`strings.html`, `stringtemplates.html`, `stringReference.js`, `Javascript Exercises/stringsMethods.js`).
- **Numbers**: Precision, `NaN`, `Infinity`, number methods and properties, and bitwise operators (`numbers.html`, `numberReference.js`).
- **Math & Date**: `Math` methods and getting parts of the current date (`Javascript Exercises/MathMethods.js`, `Javascript Exercises/get-time-method.js`).

### 5. Functions
- **Basics**: Declarations, parameters, return values, default parameters, arrow functions, `this`, and IIFE (`functions.html`).
- **Comparing Function Types**: Declaration vs expression vs arrow function, including hoisting (`3FunctionComparison.html`, `Javascript Exercises/simpleDiffFunction.js`).
- **Closures**: A counter that returns functions which remember their value (`Javascript Exercises/arrowfunctions.js`).

### 6. The DOM (Document Object Model)
- **DOM Basics**: Understanding the DOM tree and the DOM API (`HTML DOM.html`, `HTMLDomAPI.html`).
- **Selectors**: Finding elements by ID, class, tag, CSS selector, and `document.forms` (`SelectingDOMElements.html`).
- **HTML Elements**: Notes on button, form, and input attributes (`button notes.html`, `tagHTMLNotes.html`).
- **Manipulation**:
    - **Content**: `innerHTML`, changing an image `src`, and `document.write()` (`ChangingHTML.html`).
    - **Styles**: The `style` property (`ChangingCSS.html`).
    - **Animation**: Moving an element with `setInterval` (`HTMLDomAnimation.html`, `domanimation.css`).
- **References**: Element and document method references (`ElementReference.js`, `DocumentReference.js`).

### 7. Events
- **Event Basics**: Inline handlers vs `onclick` property vs `addEventListener` (`introEvents.html`, `eventexamples.html`).
- **Managing Events**: Adding and removing listeners, and `preventDefault()` (`manageEvents.html`).
- **Event Listeners**: Multiple listeners, passing parameters, and bubbling vs capturing (`JavaScript HTML DOM EventListener.html`).
- **Propagation & Delegation**: `stopPropagation()`, `target` vs `currentTarget`, event delegation, and once-only listeners (`OtherEventExamples.html`).
- **Types**:
    - Mouse: `mouseover`, `mouseout`, `mousemove` (`mouseEvent.html`).
    - Keyboard: `keydown`, and `event.key` vs `event.code` (`keyboardEvent.html`).
    - Load: `DOMContentLoaded` vs `load` (`LoadEvents.html`).
    - Timing: `setTimeout`, `setInterval`, `clearInterval` (`timingEvents.html`).

### 8. Web Forms
- **Validation**: Validating user input with JavaScript or the HTML `required` attribute, and why server-side validation is still needed (`formValidation.html`).

### 9. Asynchronous Programming
- **Main Notes**: Callbacks, Promises, and async/await explained and compared, including `finally` (`callback,promises, async.html`).
- **Callbacks**: Functions passed as arguments to be executed later, and callback hell (`Javascript Exercises/callbackNotes.js`).
- **Promises**: Objects representing eventual completion or failure of async operations.
    - **States**: pending, fulfilled, rejected.
    - **Chaining**: Passing resolved values from one step to the next with `.then()` and `.catch()` (`Javascript Exercises/promises.js`, `Javascript Exercises/promises2.js`).
- **Async/Await**: Cleaner syntax built on top of Promises, with `try`/`catch` for errors (`Javascript Exercises/async.js`).

### 10. Web APIs & Fetch
- **Web APIs & JSON**: How to request data from servers on the internet, and the format it comes in (`fetch and web APIs.html`).
- **fetch()**: Using it with `.then()` or async/await, checking `response.ok`, and showing the data in HTML or after a button click (`fetch and web APIs.html`).
- **Practice**: Fetching JSON with Promise chains and async/await (`Javascript Exercises/fetchingAPISexercise.js`).

### 11. Advanced Concepts
- **Scope**: Global, function, and block scope, scope chain, lexical scope, shadowing, and the Temporal Dead Zone (`scope.html`).
- **Hoisting**: How `var`, `let`, and `const` behave before their declaration (`scopeHoisting.html`).
- **Strict Mode**: `"use strict"` directive, and normal mode vs strict mode (`strictmodeScope.html`).
- **Error Handling**: Runtime errors, network errors, HTTP status codes, and a `try`/`catch`/`throw` template for `fetch()` (`Errors.js`).

### 12. Practice Exercises
All of these are in the `Javascript Exercises/` folder.

| File | What it practices |
| --- | --- |
| `array-exercise.js` | Sorting an array by swapping values, and adding its two largest numbers |
| `arraymethods.js` | `push`, `pop`, `map`, `filter`, `reduce`, and checking for arrays |
| `arrowfunctions.js` | Arrow functions and a closure counter |
| `async.js` | Order processing with async/await |
| `callbackNotes.js` | Callbacks and callback hell |
| `fetchingAPISexercise.js` | Fetching JSON from an API (needs internet) |
| `forloop.js` | `for`, `for...of`, `forEach`, and `for...in` |
| `get-time-method.js` | Getting the current date and time |
| `MathMethods.js` | Common `Math` methods |
| `promises.js` | Promises with `.then()` and `.catch()` |
| `promises2.js` | Order processing with a Promise chain |
| `simpleDiffFunction.js` | Four ways to write the same function |
| `stringsMethods.js` | String methods reference |
