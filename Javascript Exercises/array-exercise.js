let array1 = [4, 13, 51, 2, 6, 7];                                  // the array







// arrange the array in ascending order 
let needswap = true;

while (needswap){

    needswap = false;

    for ( let i = 0;  i < array1.length-1 ; i++){
    

        if (array1[i] > array1[i+1] ) {
            
            let swap = array1[i];
            array1[i] = array1[i+1];
            array1[i+1] = swap;

            needswap = true;                              
         }

    }
}

console.log(array1);
console.log(" \n\n ")











// calculate the highest  product(+) can get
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
    



