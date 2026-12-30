let array1 = [4, 13, 51, 2, 6, 7];                                  // the array







// arrange the array in ascending order 
// for orders, the logic is to swap position until everything in orders, so that there will no redundant values
// so the logic is u need to compare before and after sequences
let needswap = true;

while (needswap){

    needswap = false;                                               // so that if nothing makes it true, nothing will change
    
    for ( let i = 0;  i < array1.length-1 ; i++){                   // -1 because the last comparison is at position 4 and 5, which u dont need to check the last position for before
        
        
        if (array1[i] > array1[i+1] ) {
            
            let swap = array1[i];                    // assign the bigger value to swap
            array1[i] = array1[i+1];                 // assign the second value to first value
            array1[i+1] = swap;                      // assign the swap value to the second value   
            
            needswap = true;                          // so it will force to loop again until it doesnt find anything that not in ascending order for every value, if it doesnt finds it then it will not force loop
        }
        
    }
}

console.log(array1);
console.log(" \n\n ")











// calculate the highest  product(+) can get
// create a new max variable to consistently replace if there a bigger value when iterating the array
let maxProd =  (() => {


    // get the max first array value and get the position of that array value
    let max1 = 0;
    let max2 = 0;
    let array2 = [];


    for ( let i = 0; i < array1.length-1 ; i++){
        if (max1 < array1[i]){
            max1 = array1[i];
            }
    }



    // remove that max array value that you get, and assign the new array to array2
    for( let i = 0; i< array1.length-1; i++){
        array2 = array1.filter((x) => {

            if ( x != max1) {
                return x
            }
        });
    }

    // get the second max
    for ( let i = 0; i < array2.length ; i++ ){
        if (max2 < array2[i]){
            max2 = array2[i];
            }
    }

    // get the max prod from those 2 max value
    let maxProd = max1 + max2;


    console.log(` the first array is [${array1}]`);
    console.log(` the array after the first max is remove is [${array2}]`);
    console.log(" \n ");
    console.log(` the first max  number from the array is ${max1}`)
    console.log(` the second max  number from the array is ${max2}`)
    console.log(` the max product is ${maxProd}`)
    
});


maxProd(array1);
    



