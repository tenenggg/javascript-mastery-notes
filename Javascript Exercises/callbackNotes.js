
// callback is just basically passing a function into a function
// so when we call the function, it will run its own actions first and then run the function that is passed






// try to print at terminal "2 seconds wait are over !" after 2 second using callback

function wait2second (callback) {  
    setTimeout(()=> callback(), 2000);                             // after 2 sec it will call the variable callback,    u can also change it to setInterval to make it loop
}

wait2second (function () {
    console.log(" 2 seconds wait are over !")                          //  the function () is passed to variable callback. that function is the callback function
});      

// wait2second(()=> console.log(" 2 seconds wait are over !"));           // or u can make it into an arrow function










// callback hell example

function loginUser(username, password, callback) {
    console.log("\nLogging in user...");
    let user = { id: 1, name: username };
    setTimeout(() =>callback(user),2000);
    
}

function getUserPosts(userId, callback) {
    console.log("Fetching posts for user ID: " + userId);
    let posts = ["Post 1", "Post 2"];
    setTimeout(() =>callback(posts),2000);

}

function getPostComments(postName, callback) {
    console.log("Fetching comments for " + postName);
    let comments = ["Great post!", "Very helpful."];
    setTimeout(() =>callback(comments),2000);
}


setTimeout(() => {                                                      // we made a 5 sec delay so that callback above run first
    
    loginUser("alice", "secret123", function(user) {                
        console.log("first callback done")

        getUserPosts(user.id, function(posts) {
            console.log("second callback done")
        
            getPostComments(posts[0], function(comments) {
                console.log("last callback done")
                console.log("Comments for first post:", comments);
        });
    });
})}, 5000);








// some more callback hell but we only pass string and after 15 sec

function waitt5second (x,callback){

    setTimeout(()=>{ 
        console.log(`\n ${x}`)
        callback();
    })
}

function waitt3second (y,callback){

    setTimeout(() => {
        console.log(`\n ${y}`)
        callback();
    }, 3000);
}


setTimeout(()=> {
    waitt5second(("goblok"), () => {
        console.log("first callback done");

        waitt3second(("cyka blyat"), () => {
            console.log("second callback done")

    })
})},15000);






