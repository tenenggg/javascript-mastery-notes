let array1 = [4, 13, 51, 2, 6, 7];

let needswap = true;

while (needswap){
for ( let i = 0;  i < array1.length-1 ; i++){

        if (array1[i] > array1[i+1] ) {
            
            let swap;
            
            swap = array1[i];
            array1[i] = array1[i+1];
            array1[i+1] = swap;

            needswap = true;
         }
         else
             needswap = false;
        }

    }

console.log(array1);
    




