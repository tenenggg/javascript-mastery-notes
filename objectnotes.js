

// 1 object with some properties

const game = {
    name: "GTA IV",  
    genre: "Action",
    year: 2008
};

// game is an variable
// name genre and year is the properties    
// the whole block of properties is the object
// so game is actually an object variable







console.log(game);              
console.log(typeof game);       
console.log(typeof "GTA IV");   
console.log(game.name);          // to called the properties
console.log(game["name"]);       // another way to call properties
console.log("\n\n");




const a = "year";                // assigning properties to a variable
console.log(game[a]);            // calling the variable to call properties





console.log(game.name);
let replace = "Valorant";    // replace the prop name
game.name = replace;
console.log(game.name);                 



console.log("\n\n");










// multiple objects in an array


const games = [
    { name: "GTA IV", year: 2008 },
    { name: "Valorant", year: 2020 },
    { name: "Forza", year: 2021 }
];


console.log(games[0].name);     
console.log(games[1].name);      
console.log(games[2].year);     
console.log(games.length);      







// an object holding multiple objects

const gameCollection = {
    game1: { name: "GTA IV", year: 2008 },
    game2: { name: "Valorant", year: 2020 }
};


console.log(gameCollection.game1.name);       
console.log(gameCollection["game2"]["year"]); 

for (let k in gameCollection) {
    console.log(k, "->", gameCollection[k].name);
}





// an array in a properties of an object

const player = {
    username: "Bom",
    games: ["GTA IV", "Valorant", "Forza"]
};

console.log(player.games);      
console.log(player.games[1]);   




// objects in an array in a properties of an object

const store = {
    storeName: "Game Hub",
    inventory: [
        { name: "GTA IV", year: 2008 },
        { name: "Forza", year: 2021 }
    ]
};

console.log("--- 8. Object > array > object ---");
console.log(store.inventory[0].name);  // GTA IV
console.log(store.inventory[1].year);  // 2021









// ------------------------------------------------------------
// CHEAT SHEET
// ------------------------------------------------------------
// object            -> obj.key  or  obj["key"]
// array             -> arr[index]
// array of objects  -> arr[index].key
// object in object  -> obj.key.key
// array in object   -> obj.key[index]
// object>array>obj  -> obj.key[index].key
// Rule: object uses KEY names, array uses INDEX numbers (start at 0)



// so in conclusion check specifically the {}, [] and : to know how many objects, prop and array are there and where they at


//