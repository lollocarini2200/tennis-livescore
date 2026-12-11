const SHEET_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vS1SDFlUsD-Qbj9uy1UVKoW2RCsaPMQE5h2F7Kj6VeIuo6kqb-8PIpfw6ildZ0LLUsqWdC5NjqSAvbV/pub?gid=469552196&single=true&output=csv";


const TOTAL_DAYS = 9;


window.schedule = [];


const menu = document.getElementById("days-menu");



for(let i=1;i<=TOTAL_DAYS;i++){


    let btn=document.createElement("button");


    btn.textContent="DAY "+i;


    btn.onclick=function(){

        showDay("DAY "+i);

    };


    menu.appendChild(btn);

}





fetch(SHEET_URL)

.then(response => response.text())

.then(csv => {



const rows = csv.trim().split("\n");


const headers = rows[0].split(",");



window.schedule = rows.slice(1).map(row=>{


const values=row.split(",");


let match={};


headers.forEach((header,index)=>{


match[header.trim()] = values[index]?.trim();


});


return match;


});



console.log("SCHEDULE:", window.schedule);

console.log(
"GIORNI:",
window.schedule.map(x=>x.day)
);



// mostra tutto all'apertura

renderSchedule(window.schedule);



})

.catch(error=>{


console.error("ERRORE:",error);


});








function renderSchedule(list){



const container = document.getElementById("schedule");


container.innerHTML="";



const courts = {};



list.forEach(match=>{



if(!courts[match.court]){


courts[match.court] = document.createElement("div");


courts[match.court].className="court";



courts[match.court].innerHTML =

`
<h2>${match.court}</h2>
`;



container.appendChild(courts[match.court]);


}




const box=document.createElement("div");


box.className="schedule-match";



box.innerHTML =



`
<div class="time">

${match.time || ""}

</div>



<div class="round-name">

${match.round || ""}

</div>



<div class="schedule-player">

<span class="name">

${match.player1 || ""}

</span>

<span class="country">

${match.country1 || ""}

</span>

</div>



<div class="vs">

vs

</div>



<div class="schedule-player">

<span class="name">

${match.player2 || ""}

</span>

<span class="country">

${match.country2 || ""}

</span>

</div>

`;



courts[match.court].appendChild(box);



});



}








function showDay(day){



let filtered = window.schedule.filter(

match => match.day === day

);



renderSchedule(filtered);



}