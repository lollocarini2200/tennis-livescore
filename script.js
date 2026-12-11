const players = [

["Lorenzo Rossi","🇮🇹",45],
["Juan Perez","🇪🇸",38],
["Lucas Martin","🇫🇷",21],
["Max Weber","🇩🇪",55],
["Andrea Conti","🇮🇹",60],
["Carlos Diaz","🇪🇸",70],
["Louis Blanc","🇫🇷",33],
["Hans Muller","🇩🇪",80],
["Marco Ferrari","🇮🇹",90],
["Pedro Garcia","🇪🇸",42],
["Pierre Simon","🇫🇷",51],
["Felix Klein","🇩🇪",65],
["Matteo Bianchi","🇮🇹",72],
["Javier Lopez","🇪🇸",48],
["Paul Martin","🇫🇷",36],
["Lukas Schmidt","🇩🇪",58],
["Davide Romano","🇮🇹",81],
["Miguel Torres","🇪🇸",44],
["Antoine Dubois","🇫🇷",53],
["Karl Weber","🇩🇪",69],
["Simone Ricci","🇮🇹",77],
["Pablo Ruiz","🇪🇸",88],
["Julien Moreau","🇫🇷",92],
["Thomas Wolf","🇩🇪",100],
["Fabio Rossi","🇮🇹",110],
["Diego Sanchez","🇪🇸",120],
["Hugo Leroy","🇫🇷",130],
["Max Fischer","🇩🇪",140],
["Luca Gallo","🇮🇹",150],
["Sergio Perez","🇪🇸",160],
["Marc Leroy","🇫🇷",170],
["Jan Becker","🇩🇪",180]

];


let tournament =
JSON.parse(localStorage.getItem("itf_draw"))
||
{
matches:{}
};



function save(){

localStorage.setItem(
"itf_draw",
JSON.stringify(tournament)
);

}




function playerHTML(p){

if(!p){
return "TBD";
}


return `
<span class="flag">${p[1]}</span>
<b>${p[0]}</b>
<span class="rank">#${p[2]}</span>
`;

}





function createMatch(id,p1=null,p2=null){


tournament.matches[id] ??=
{
p1:p1,
p2:p2,
winner:null,
score:["","",""]
};



let m=tournament.matches[id];



return `

<div class="match" id="${id}">


<div class="player-row">


<div class="player clickable ${m.winner && m.winner[0]===m.p1?.[0] ? "winner":""}"
onclick="chooseWinner('${id}','p1')">

${playerHTML(m.p1)}

</div>


<div class="games">

<span>${m.score?.[0]?.split("-")[0] || ""}</span>
<span>${m.score?.[1]?.split("-")[0] || ""}</span>
<span>${m.score?.[2]?.split("-")[0] || ""}</span>

</div>


</div>





<div class="player-row">


<div class="player clickable ${m.winner && m.winner[0]===m.p2?.[0] ? "winner":""}"
onclick="chooseWinner('${id}','p2')">

${playerHTML(m.p2)}

</div>


<div class="games">

<span>${m.score?.[0]?.split("-")[1] || ""}</span>
<span>${m.score?.[1]?.split("-")[1] || ""}</span>
<span>${m.score?.[2]?.split("-")[1] || ""}</span>

</div>


</div>



</div>

`;

}







// ROUND OF 32


let r32=document.getElementById("round32");


for(let i=0;i<32;i+=2){

r32.innerHTML +=

createMatch(
"r32-"+i/2,
players[i],
players[i+1]
);

}





function createEmpty(column,count,prefix){


let el=document.getElementById(column);


for(let i=0;i<count;i++){

el.innerHTML +=
createMatch(prefix+"-"+i);

}

}



createEmpty("round16",8,"r16");

createEmpty("quarter",4,"qf");

createEmpty("semi",2,"sf");

createEmpty("final",1,"final");

// CONFERMA VITTORIA + PUNTEGGIO ITF


function chooseWinner(matchId,player){


let match=tournament.matches[matchId];


let selected =
player==="p1"
?
match.p1
:
match.p2;



if(!selected){

alert("Giocatore non disponibile");

return;

}



// inserimento punteggi

let set1 = prompt(
"Set 1 (es. 6-4)",
""
);


if(set1===null)
return;



let set2 = prompt(
"Set 2 (es. 6-4)",
""
);


if(set2===null)
return;



let set3 = prompt(
"Set 3 (opzionale)",
""
);



// conferma

let score=[
set1,
set2,
set3 || ""
];


let conferma = confirm(

"Confermi vittoria di "+selected[0]+"?\n\n"+
"Risultato: "+
score.filter(x=>x!=="").join(" ")

);



if(!conferma)
return;




match.winner=selected;

match.score=score;



save();



advanceWinner(
matchId,
selected
);



save();


location.reload();


}







// PASSAGGIO TURNO


function advanceWinner(id,winner){


let next=null;



if(id.startsWith("r32")){

next =
"r16-"+
Math.floor(
parseInt(id.split("-")[1])/2
);

}



if(id.startsWith("r16")){

next =
"qf-"+
Math.floor(
parseInt(id.split("-")[1])/2
);

}



if(id.startsWith("qf")){

next =
"sf-"+
Math.floor(
parseInt(id.split("-")[1])/2
);

}



if(id.startsWith("sf")){

next="final-0";

}




if(next){


let match =
tournament.matches[next];



if(!match.p1){

match.p1=winner;

}

else if(!match.p2){

match.p2=winner;

}


}


}







// RESET TORNEO


let resetButton =
document.getElementById(
"resetTournament"
);



if(resetButton){


resetButton.onclick=()=>{


if(confirm(
"Azzerare completamente il torneo?"
)){


localStorage.removeItem(
"itf_draw"
);


location.reload();


}


};


}

function drawLines(){


let svg=document.getElementById("connections");

svg.innerHTML="";


let wrapper=document
.querySelector(".draw-wrapper")
.getBoundingClientRect();



let columns=[
"round32",
"round16",
"quarter",
"semi",
"final"
];



for(let c=0;c<columns.length-1;c++){


let currentMatches=
document.querySelectorAll(
"#"+columns[c]+" .match"
);


let nextMatches=
document.querySelectorAll(
"#"+columns[c+1]+" .match"
);



for(let i=0;i<currentMatches.length;i++){


let current=
currentMatches[i]
.getBoundingClientRect();



let next=
nextMatches[Math.floor(i/2)]
.getBoundingClientRect();



let x1=
current.right-wrapper.left;


let y1=
current.top+
current.height/2-
wrapper.top;



let x2=
next.left-wrapper.left;


let y2=
next.top+
next.height/2-
wrapper.top;



// linea orizzontale uscita dal match

let line1=document.createElementNS(
"http://www.w3.org/2000/svg",
"line"
);


line1.setAttribute("x1",x1);
line1.setAttribute("y1",y1);
line1.setAttribute("x2",x1+30);
line1.setAttribute("y2",y1);

line1.setAttribute(
"stroke",
"#999"
);

line1.setAttribute(
"stroke-width",
"2"
);

svg.appendChild(line1);



// linea verticale di collegamento

if(i%2===0){

let line2=document.createElementNS(
"http://www.w3.org/2000/svg",
"line"
);


line2.setAttribute(
"x1",
x1+30
);

line2.setAttribute(
"y1",
y1
);


line2.setAttribute(
"x2",
x1+30
);


line2.setAttribute(
"y2",
next.top+
next.height/2-
wrapper.top
);


line2.setAttribute(
"stroke",
"#999"
);


line2.setAttribute(
"stroke-width",
"2"
);


svg.appendChild(line2);

}



// linea verso turno successivo

let line3=document.createElementNS(
"http://www.w3.org/2000/svg",
"line"
);


line3.setAttribute(
"x1",
x1+30
);


line3.setAttribute(
"y1",
next.top+
next.height/2-
wrapper.top
);


line3.setAttribute(
"x2",
x2
);


line3.setAttribute(
"y2",
next.top+
next.height/2-
wrapper.top
);


line3.setAttribute(
"stroke",
"#999"
);


line3.setAttribute(
"stroke-width",
"2"
);


svg.appendChild(line3);



}



}


}



window.addEventListener(
"load",
drawLines
);


window.addEventListener(
"resize",
drawLines
);
