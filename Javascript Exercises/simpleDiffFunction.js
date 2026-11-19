let a = 12;
let b = 12;
a  = 13;                                                        // let can reassign but not redeclared


function add1 (a,b) {                                           // function declaration
    return a+b;
}

const add2 = function (a,b) { return a+b;};                     // function expression

const add3 = (a,b) => { return a+b };                           // function arrow   

const add4 = (a,b) => a+b;                                      // function arrow but remove bracket (when u remove bracket you also remove the return) , only for 1 statement


// also if you have bracket, dont need return if you dont wanna return anything

console.log(add1(a,b));
console.log(add2(a,b));
console.log(add3(a,b));
console.log(add4(a,b));



