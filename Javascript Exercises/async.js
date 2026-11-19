
let order = 1;

function newOrder(){
    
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

function orderDone(){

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




async function processOrder () {


    try {

        await newOrder(order);
        await orderDone(order);
        
        console.log(` order number ${order} finished ! `);
    }

    catch {

        console.log(` order number ${order} failed `)
    }
}

processOrder();



// cleaner way, you can also add timeout at the async function to make it longer
    