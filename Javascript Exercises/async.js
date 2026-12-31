

// func 1
function newOrder(order){
    
    let OrderSafe = true;
    
    return new Promise((resolve, reject)=> {

        setTimeout(() => {
            
            if (OrderSafe){
                console.log(` order number ${order} is placed`)
                resolve(order)
            }
            
            else{
                console.log(` order number ${order} unavailable`)
                reject(order)
            }
        }, 3000);
    })
}


// func 2
function orderDone(order){

    let OrderFinished = true;
    
    return new Promise((resolve, reject) => {   

        setTimeout (() => {

            if (OrderFinished){
                console.log(` order number ${order} is starting `)
                resolve(order)
            }

            else{
                console.log(` order number ${order} ran into some disturbance`)
                reject(order)
            }

        }, 3000)
    }) 
}



// async func
async function processOrder (   ) {
    try  {                                                   // a net for handling any exceptions from inside of it

        let response = await newOrder(orderNum);
        let data = await orderDone(response);
        
        console.log(` order number ${data} finished ! `);
    }

    catch (error) {

        console.log(` order number ${error} failed `)
    }
}


//calling it, and passing order num
processOrder(1);






// cleaner way than promises, you can also add timeout at the async function to make it longer
// for try, u can't put parentheses around it to change variable like catch(optional) because try isnt receiving value from anywhere
// and always put try around await to make it gracefully catches error without crashing the whole page


// try have 3 things that jumps to catch 
// - fetch() network failures
// - manual thgrow statements
// - javascript runtime error (like calling undefined variableor else)



// KEY DIFFERENCE BETWEEN 3 WAYS OF ASYNCHRONOUS
// Neither callbacks nor Promises have a magical built-in timer on their own. 
// All three patterns (Callbacks, Promises, and async/await) rely on an underlying slow operation 
// like setTimeout, a network request (fetch), or reading a hard drive file—to create the actual waiting time.
//If you don't put a slow operation inside them, all three run instantly



/*

    or you can do it in arrow function isntead of declaration function:

    const process_order = async (orderNum) => {

        try {

            let response = await newOrder(orderNum);
            let data = await orderDone(response);
            
            console.log(` order number ${data} finished ! `);
        }
        catch (error){

            console.log(` order number ${error} failed `)
        } 
    }

    process_order(1);





*/