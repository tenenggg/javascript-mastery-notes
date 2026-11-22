

// fetch() is a js function to req data from server, which returns a promise
// so we no more needed to create promise since JavaScript fetch() in your browser/Node has creates and returns the Promise
// just use promises then. catch. or async function to use that data


fetch("https://jsonplaceholder.typicode.com/todos/1")             // built in js method to fetch promises form web API
.then ((response) => { 
    return response.json();                                       //  retrieve response and convert to json using built in js function (.json) which that function will also return data and promises
})
.then ((data) => {
    console.log(data)
})
.catch((error) => {
    console.log(error)
});


// you can't use template literal at console.log here because it force the output to be string , which is the data is initially objects
// if u wanna add some words, just seprate the output





async function getJson(){ 

    
    try  {                                                     
        let response = await fetch("https://jsonplaceholder.typicode.com/todos/1")        // fetch() only rejects on network error, so HTTP errors (404, 500)(client's or server's error) are NOT rejected automatically

        if (!response.ok){                                                                //  so we use this method to check on those errors, can also applied to promise .then after retrieving response
            throw new Error(" HTTP ERROR ");
        }
        let data = await response.json();

        console.log(data)
    }

    catch (error){
        console.log(error)
    }

}

getJson();


// try have 3 things that jumps to catch 
// - fetch() network failures
// - manual thgrow statements
// - javascript runtime error (like calling undefined variableor else)

