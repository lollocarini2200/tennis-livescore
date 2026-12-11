const RESULTS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vS1SDFlUsD-Qbj9uy1UVKoW2RCsaPMQE5h2F7Kj6VeIuo6kqb-8PIpfw6ildZ0LLUsqWdC5NjqSAvbV/pub?gid=18952364&single=true&output=csv";


window.results = [];


fetch(RESULTS_URL)

.then(response => response.text())

.then(csv => {


const rows = csv.trim().split("\n");


const headers = rows[0].split(",");



rows.slice(1).forEach(row=>{


const values = row.split(",");


let match={};


headers.forEach((header,index)=>{

match[header.trim()] = values[index]?.trim();

});



window.results.push({

matchId: match.matchId || "",

round: match.round || "",

category: "",

winner: match.winner || "",

winnerCountry: match.winnerCountry || "",

loser: match.loser || "",

loserCountry: match.loserCountry || "",

score: match.score || "",

day: match.day || ""

});


});



console.log("RISULTATI:", window.results);

console.log("GIORNATE:", window.results.map(x=>x.day));



// aggiorna tabellone

if(window.drawData){

applyResultsToDraw(
window.results,
window.drawData
);

}


// mostra tutti i risultati iniziali

renderResults(window.results);


})

.catch(error=>{

console.error(error);

});





function renderResults(list){


const container=document.getElementById("results");


container.innerHTML="";



list.forEach(match=>{


let box=document.createElement("div");


box.className="result-card";



box.innerHTML =

`

<div class="result-header">

${match.round}

</div>



<div class="winner">

${match.winner} ${match.winnerCountry}

</div>



<div class="def">

def.

</div>



<div>

${match.loser} ${match.loserCountry}

</div>



<div class="score">

${match.score}

</div>


`;



container.appendChild(box);



});


}





function showDay(day){



let filtered;



if(day==="ALL"){


filtered = window.results;


}

else{


filtered = window.results.filter(
match => match.day === day
);


}



renderResults(filtered);



}