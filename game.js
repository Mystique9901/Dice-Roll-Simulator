

const diceDiv = document.getElementById("dice"); 
const resultsDiv = document.getElementById("resultsCon"); 

const diceFaces = ["&#9856", "&#9857", "&#9858" , "&#9859" , "&#9860", "&#9861"]

let results =[]; 

function RollingDice (){
    const roll = Math.floor(Math.random() * 6 )  ; 
    console.log(roll); 
    console.log(diceFaces[roll]); 

    diceDiv.innerHTML = diceFaces[roll]; 

    let result = roll + 1 ; 

    console.log(result); 
    results.push(result); 

    
    let showresult = document.createElement("div"); 
    showresult.className = "result"; 
    showresult.innerHTML = `You rolled a ${result}. `; 

    // Showing the current result on top. 
    resultsDiv.insertBefore(showresult , resultsDiv.children[1]); 




}

console.log(results); 


