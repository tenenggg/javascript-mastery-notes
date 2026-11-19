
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
                console.log(` order number ${order} may not coming`)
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
                console.log(` order number ${order} almost finished `)
                resolve(order)
            }

            else{
                console.log(` order number ${order} run into some disturbance`)
                reject(order)
            }

        }, 3000)
    }) 
}





newOrder(order)
    .then ((order) => {
        console.log(` order number ${order} starting`)
        return orderDone(order)
    }) 
    
    .then ((order) => {
        console.log(` order number ${order} finished`)

    })

    .catch ((order) => {
        console.log(` order number ${order} fails`)
    });



    