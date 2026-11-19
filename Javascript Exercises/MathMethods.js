let x =[ 2, 15, 4, 6, 20, 10];


let mathmethod1 = (i,j) => {

    let a = i;
    let b = j;
    let result;

    result = Math.sqrt(Math.pow(a,b));

    return result;
}

let finalresult = mathmethod1(x[2],x[0]);
console.log(finalresult);


console.log(Math.random());                // only for 0-1 but if you want above that, can just use this and maybe multiply it or power it


console.log(Math.max(4,15,20,1));
console.log(Math.min(4,15,20,1));           // max and min can't be used on array directly
console.log (Math.min (... x));           
console.log (Math.max (... x));             // but it can be used on array with a  spread operator




/*

Math.round()	            Rounds to nearest integer	                    Math.round(4.6)	5
Math.floor()	            Rounds down	                                    Math.floor(4.9)	4
Math.ceil()	                Rounds up	                                    Math.ceil(4.1)	5
Math.trunc()	            Removes decimal part	                        Math.trunc(4.9)	4
Math.abs()	                Absolute value	                                Math.abs(-8)	8
Math.max()	                Largest value	                                Math.max(3, 9, 2)	9
Math.min()	                Smallest value	                                Math.min(3, 9, 2)	2
Math.pow()	                Raises to a power	                            Math.pow(2, 3)	8
Math.sqrt()	                Square root	                                    Math.sqrt(25)	5
Math.random()	            Random number from 0 inclusive to 1 exclusive	Math.random()

*/

