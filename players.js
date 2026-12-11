function loadPlayers(){


let area=document.getElementById("players");


tournament.players.forEach(player=>{


area.innerHTML += `

<div class="card">

<h3>${player.name}</h3>

<p>
🇺🇳 ${player.country}
</p>

<p>
Ranking ITF: ${player.ranking}
</p>


</div>


`;


});


}

const playerProfiles = [

{
name:"Lorenzo Rossi",
country:"ITA",
age:18,
seed:"8",
ranking:"245",
hand:"Right",
status:"Active"
},


{
name:"Juan Perez",
country:"ESP",
age:17,
seed:"12",
ranking:"310",
hand:"Left",
status:"Active"
},


{
name:"Carlos Diaz",
country:"ESP",
age:19,
seed:"4",
ranking:"180",
hand:"Right",
status:"Active"
},


{
name:"Max Weber",
country:"GER",
age:18,
seed:"6",
ranking:"220",
hand:"Right",
status:"Active"
}

];