const PLAYERS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vS1SDFlUsD-Qbj9uy1UVKoW2RCsaPMQE5h2F7Kj6VeIuo6kqb-8PIpfw6ildZ0LLUsqWdC5NjqSAvbV/pub?gid=0&single=true&output=csv";


window.players=[];


fetch(PLAYERS_URL)

.then(response => response.text())

.then(csv => {


const rows = csv.trim().split("\n");


const headers = rows[0].split(",");



window.players = rows.slice(1).map(row=>{


const values = row.split(",");


let player={};


headers.forEach((header,index)=>{


player[header.trim()] = values[index]?.trim();


});


return player;


});



console.log("PLAYERS:", window.players);


renderPlayers(window.players);



})


.catch(error=>{

console.error("ERRORE PLAYERS:",error);

});





function renderPlayers(list){


const container=document.getElementById("players");


container.innerHTML="";



list.forEach(player=>{


let card=document.createElement("div");


card.className="player-card";



card.innerHTML=

`

<div class="player-name">

${player.name}

</div>


<div class="player-country">

${player.country}

</div>


<div>

Seed: ${player.seed || "-"}

</div>


<div>

Ranking: ${player.ranking || "-"}

</div>


`;



container.appendChild(card);



});


}

function showCategory(category){


let filtered;


if(category==="ALL"){

filtered = window.players;

}

else{

filtered = window.players.filter(
player => player.category === category
);

}


renderPlayers(filtered);


}