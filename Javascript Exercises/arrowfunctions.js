let result = (x,y) => x**y;
console.log(`the result of 6 to the power of 7 is ${result(6,7)} `);
    







var object1 = (x) => {                                    // object1 is the function that received argument x

    let a = x;
    
    return {                                                // the whole block is the object being returned

            increament: () => {                             
                a++;
                return a;
            } ,

            decrement: () => {
                a--;
                return a;
            },
            
            reset : () => {
                a = x;
                return a;
            }
            
        }

}

let prop1 = object1(20);                                    // you can declare first the x value or just directly pass

console.log(object1(20).increament());
console.log("\n");
console.log(prop1.increament());