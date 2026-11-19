
    // with promises now you can set alternative  condition instead of only calling functions on functions
    // unlike callback, in callback u need to create 2 separate callback to success and failed  
    
    // promises is when the function runs asynchronously (runs in the background without freezing your code ) and hands you back a Promise object
    // that the object represent future result and attaching results it to 2 different outcomes
        
        function neworder(item){
            
            let inStock = true;
            
            return new Promise ((resolve,reject) => {                      // with this you can attach .then and .catch when u invoke this function
            
                setTimeout(() => {
                if(inStock){
                    resolve(item);
                }                                        // jump to .then immediately while sending 'item' to .then

                    else {
                            reject(` ${item} is out of stock`)    // skips all .then and goes to .catch while bringing the message
                    }
                },3000)
        })}
        


        function newShip(item){
            return new Promise ((resolve) => {
                console.log(`your ${item} is being shipped`)

                setTimeout(()=>{  
                    resolve(" Shipping complete ")                          // immediately go to the next .then while bringing the "shipping complete" to the next .then
                }, 5000)

            })}



        neworder("nintendo switch")                                        // sending "nintendo switch" to that function and goes t
            .then((item) => {                                              // the variable 'item' send by resolve assigned to 'item'
                return newShip(item)                                       // run the function while sending item,    JUST PUT RETURN AFTER .THEN IF UWANNA RUN FUNCTION TO EASY UR LIFE
            })
            .then ((message) => {                                           // assigning the "shipping complete" to message
                console.log(message)
            })
            .catch ((error) => {                                            // assign the message to error variable
                console.log(error)
            });



            