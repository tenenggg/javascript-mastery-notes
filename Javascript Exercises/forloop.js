// for in   is used for objects 
// for of   is used for array,maps,strings
// traditional loop is for all since it has index 

// for each loop is used on array or array like objects
// for each is the most different form other, just look at its template and its also a built in array method
// it also can't use break or return or continue
// if u use it  and also use this loop on not array it will crash

    





const game1 = [ "gtaiv", "cod", "valorant", "apex", "forza", "csgo"];


    for (let i = 0; i < game1.length ; i++){
        
        console.log(`\n this game is called ${game1[i]} `);
    }
    
console.log("\n\n");







    for (let i of game1){                                           //  i here is the array value, not the index anymore like traditional for loop 
        
        console.log(`\n this game is called ${i} `);
    }

console.log("\n\n");


    





    game1.forEach((name,i) => {                                                     // name is the variable created to be the array value, while i is the index
        console.log(`the number ${i} game is called ${name}`);                      // you can also insert the 3rd arguments, which is the array itself (all of the game1)
    });

console.log("\n\n");

game1.forEach(console.log);                                   // will show the output of each element + its index + the whole array, one line per element for as many as the length of array
console.log ("\n\n");                                         // this is because foreach loop around every valuues of an array and its receive 3 parameter (value of the array, index, the whole array)









const game2 = {

    name: "apex",
    category: "fps",
    difficulty: "hard",
    platform : "steam",
    device :"pc"
}

    for (let i in game2){                                                      // again, i here is the key/name for of the objects not the index anymore, if u used it on array it will display index
 
        console.log(`this game's ${i} is ${game2[i]}`); 
    }


   
    


    
// foreach, for...of, and for...in are best when you already have a collection (like an array or list) and want to step through its existing items or keys.

// Traditional for, while, and do...while loops are much better for user input or when you do not know the items or count ahead of time.