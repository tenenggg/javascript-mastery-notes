// push, pop, reduce , filter, map, isarray and to instance, for sort method looks at sortArray.html 




let array1 = [ "apple","banana", "orange", "watermelon", "melon"];
console.log(array1.length);


for ( let i =0; i < array1.length ; i++){
    console.log( `array for number ${i+1} is fruit ${array1[i]}`);              // original array, before push ( 
}







// push ()
console.log("\n");
array1.push("strawberry");                                                      // method push is adding array value at the end
console.log(array1.length);                                                     // length of the array change
console.log(array1[5]);                                                         // check that last position array value


console.log("\n");
array1[6] = "pineaple";                                                         // or you can add new value by putting position array                                                       
console.log(array1.length);                                                     // length of the array change
console.log(array1[5]);                                                         // check that last position array value


console.log("\n");
array1[8] = "guava";
console.log(array1.length);
for ( let i =0; i < array1.length ; i++){
    console.log( `array for number ${i+1} is fruit ${array1[i]}`);              // but if you leaves out some zeroes by skipping some using method above, the skipped out will be undefined
}





//pop
console.log("\n");                                                            // remove the last value of array
array1.pop();
console.log(array1);




// array is array and instanceof
console.log(Array.isArray(array1));                                           // all 3 use to check whether its an array or not
console.log(array1 instanceof Array);                                         // will return true or false      
console.log(array1 instanceof Object);                                        // array is an object, so its true







// map ()
console.log("\n");
let array2 = array1.map((valuearray2 )=> {                                   // it maps through each array value like for of loop and it automatically returns new array and you assign it to new variable,
                                                                                
    return valuearray2+" bomboclatt";                                        //  with for loop also can but you need to manually create empty array and manage to insert new array
                                                                             // you can remove the return and bracket to do a more short line code, and it will still return, like this :   let array2 = array1.map((valuearray2) => valuearray 2 + 1);
});                                                                          // you can also return object by putting return {} if you wanna loop an object 

console.log(array1);
console.log(array2);    





// filter ()
console.log("\n");                                                            // same as map, the difference is filter doesnt change the value, only keep or drop based on condition
let array3 = array1.filter((valuearray3) => {                                 // while map can change or transform the array value

    return valuearray3 == "melon" ||  valuearray3 == "orange" ;               // will return what is passed by this condition only 
})
console.log(array3);




//reduce ()
console.log("\n");
let array4 = array1.reduce((totalarray, currentarrayvalue) => {                // same again, iterate each array, but it will turn all of it into 1 single value of string or array that sums up

    return totalarray + currentarrayvalue;                                     // usually used on numbers to calculate sum or total
},0);                                                                          // also remmber to put 0 as initial value for number, for string its okey

console.log(array4);                                                           // but for this case, we sum up the strings, for number look below 
console.log(typeof array4);                             





console.log("\n");  
let array5 = [2,4,5,21,12,10];

console.log("\n");
let array6 = array5.reduce((totalarray, currentarrayvalue) => {               

    return (totalarray + currentarrayvalue);      // this are to find the max value of array using reduce, to make it sum up, just change the condition to (totalarray + currentarrayvalue)
},0);                                                                          

console.log(array6);
console.log(typeof array6);


// there's also foreach method which also in for loop categories (forloop.js) and also a method for array but often use with arrow function
// you can also assign this method to a function like:

// array1.foreach(function1)

// function1{return};

// so this mean it will do whats in function1 to the array1 while looping through array1




// small conclusion

// what it passes :
//
// .map (x)               x = array value,  will pass the same length but different outcome since you wanna transformed it
// .filter (x)            x = array value,  will pass different length usually, because it will drop the values that not met the conditions  
// .reduce (x,y)          x = accumulator, like total sum
//                        y = array value