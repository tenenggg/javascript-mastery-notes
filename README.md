# Javascript Mastery

These are my personal way of studying javascript, by writing codes and notes as comment. If you think this is also an effective way for you guys, feel free to clone and learn!

![Javascript Mind Map](mindmap.png)

## Overview
All the topics and learning materials are based on [W3Schools Javascript Tutorial](https://www.w3schools.com/js/), so this project follows their excellent syllabus closely. You can also check their site for more detailed explanations.

## Syllabus & Learned Topics

### 1. Fundamentals
- **Introduction**: Basic output, syntax, and linking scripts (`intro.html`, `output.html`, `syntax.html`, `whereto.html`).
- **Variables**: Declaring variables using `var`, `let`, and `const`. Understanding block scope vs function scope (`variables.html`, `variables2.html`, `variables3.html`, `let.html`, `const.html`).
- **Data Types**: String, Number, Boolean, Object, Array, Undefined, Symbol, BigInt, and Date. Using `typeof` and `instanceof` (`types.js`, `DataTypes.html`, `boolean.js`, `typeOf.html`).
- **Type Conversion**: Converting between strings, numbers, and booleans (`TypeConversion.html`, `toString.html`).

### 2. Operators & Logic
- **Arithmetic & Assignment**: Basic math and value assignment (`arithmetic.html`, `assignment.html`, `operators.html`).
- **Comparison & Logical**: Understanding `>`, `<`, `==`, `===` and Logical `&&`, `||` (`comparisons.html`).
- **Short-circuit Evaluation**: How `&&` and `||` handle non-boolean values (`KeyDiffOperator.html`).

### 3. Control Flow
- **Conditionals**: Making decisions with `if`, `else`, `switch` (`conditionals.html`).
- **Loops**: Repeating code with `for` and `while` loops (`loops.html`).
- **Flow Control**: Using `break` and `continue` (`break.html`, `continue.html`).

### 4. Data Structures
- **Arrays**: Creating arrays, accessing elements, and `const` arrays (`arrays.html`, `ConstArray.html`).
    - **Methods**: `push`, `pop`, `shift`, `unshift`, `splice`, `slice`, and the complete array method reference (`ReferenceArray.js`).
    - **More Methods**: `map`, `filter`, `reduce`, `forEach`, and array type checks (`arrayMethods.html`, `Javascript Exercises/arraymethods.js`).
    - **Sorting & Searching**: `sort`, `reverse`, `find`, `filter` (`sortArray.html`, `searchArray.html`).
    - **Iteration**: Looping through arrays (`IterationsArray.html`).
- **Objects**: Working with object literals and destructuring (`objects.html`, `object&array_destructuring.html`).
- **Strings**: Manipulation, methods (slice, substring), and Template Literals (`strings.html`, `stringtemplates.html`, `Javascript Exercises/stringsMethods.js`, `stringReference.js`).
- **Numbers**: Properties, methods, Math utilities, and Date/time values (`numbers.html`, `numberReference.js`, `Javascript Exercises/MathMethods.js`, `Javascript Exercises/get-time-method.js`).

### 5. Functions
- **Basics**: Declaration and invocation (`functions.html`).
- **Advanced**: Function declarations, expressions, arrow functions, closures, and comparison patterns (`3FunctionComparison.html`, `Javascript Exercises/simpleDiffFunction.js`, `Javascript Exercises/arrowfunctions.js`).

### 6. The DOM (Document Object Model)
- **DOM Basics**: Understanding DOM concepts and structure (`HTML DOM.html`, `HTMLDomAPI.html`).
- **Selectors**: Finding elements by ID, Class, Tag, QuerySelector (`SelectingDOMElements.html`).
- **HTML Elements**: Script linking, buttons, and form-related HTML attributes (`myScript1.js`, `myScript2.js`, `button notes.html`, `tagHTMLNotes.html`).
- **Manipulation**:
    - **Content**: `innerHTML`, `textContent` (`ChangingHTML.html`).
    - **Styles**: `style` property, CSS classes (`ChangingCSS.html`).
    - **Animation**: Basic DOM animation (`HTMLDomAnimation.html`, `domanimation.css`).
- **References**: Element and document method references (`ElementReference.js`, `DocumentReference.js`).

### 7. Events
- **Event Basics**: Intro and event management patterns (`introEvents.html`, `eventexamples.html`, `manageEvents.html`, `OtherEventExamples.html`).
- **Event Listeners**: `addEventListener`, bubbling vs capturing (`JavaScript HTML DOM EventListener.html`).
- **Types**:
    - Mouse: `click`, `mouseover`, `mouseout` (`mouseEvent.html`).
    - Keyboard: `keydown`, `keyup` (`keyboardEvent.html`).
    - Load: `onload` (`LoadEvents.html`).
    - Timing: `setTimeout`, `setInterval` (`timingEvents.html`).

### 8. Web Forms
- **Validation**: validating user input (`formValidation.html`).

### 9. Asynchronous Programming
- **Callbacks**: Functions passed as arguments to be executed later (`callback,promises, async.html`, `Javascript Exercises/callbackNotes.js`).
- **Promises**: Objects representing eventual completion or failure of async operations.
    - **States**: pending, fulfilled, rejected.
    - **Methods**: `.then()`, `.catch()`.
    - **Chaining**: Passing resolved values from one asynchronous step to the next (`Javascript Exercises/promises.js`).
    - **Order processing example**: Chaining multiple asynchronous operations (`Javascript Exercises/promises2.js`).
- **Async/Await**: Cleaner syntax built on top of Promises.
    - **async** functions and **await** keyword.
    - **Try/Catch** error handling for async operations.
    - **Comparing asynchronous patterns**: Callbacks, Promises, and async/await (`Javascript Exercises/async.js`).

### 10. Web APIs & Fetch
- **Web APIs**: How to request data from servers on the internet (`fetch and web APIs.html`).
- **JSON**: JavaScript Object Notation for data exchange.
- **fetch()**: Making HTTP requests.
    - **Basic fetch with .then() and .catch()**.
    - **Async/await approach (recommended)**.
    - **Error handling**: Checking `response.ok`.
    - **Displaying fetched data in HTML**.
- **Practical examples**: Fetching JSON with Promise chains and async/await (`Javascript Exercises/fetchingAPISexercise.js`).
- **Real-world usage**: Fetching triggered by user actions (clicks, form submissions, page loads).

### 11. Advanced Concepts
- **Scope**: Global, Function, and Block scope (`scope.html`).
- **Hoisting**: Variable and function hoisting behaviors (`scopeHoisting.html`).
- **Strict Mode**: `"use strict"` directive (`strictmodeScope.html`).
- **Error Handling**: JavaScript runtime errors, network errors, HTTP status errors, and `try`, `catch`, `throw`, `finally` (`Errors.js`).

### 12. Practice Exercises
- **Arrays and loops**: Bubble-sort-style ordering, array calculations, and loop forms (`Javascript Exercises/array-exercise.js`, `Javascript Exercises/forloop.js`).
- **Strings**: A reference-style collection of string methods (`Javascript Exercises/stringsMethods.js`).
- **Objects and functions**: Object structures and function syntax comparisons (`objectnotes.js`, `Javascript Exercises/simpleDiffFunction.js`, `Javascript Exercises/arrowfunctions.js`).
- **Asynchronous programming and APIs**: Callbacks, Promises, async/await, and Fetch (`Javascript Exercises/callbackNotes.js`, `Javascript Exercises/promises.js`, `Javascript Exercises/promises2.js`, `Javascript Exercises/async.js`, `Javascript Exercises/fetchingAPISexercise.js`).
