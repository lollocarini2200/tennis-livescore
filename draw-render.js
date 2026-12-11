function renderDraw(draw){

const container=document.getElementById("draw");

container.innerHTML=`
<svg class="connections"></svg>
`;
const svg = container.querySelector(".connections");

const rounds=[
"R32",
"R16",
"QF",
"SF",
"FINAL"
];


// posizione verticale centrale di ogni match
const positions=[

[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30],

[1,5,9,13,17,21,25,29],

[3,11,19,27],

[7,23],

[15]

];

function drawLines(){

const svg=document.querySelector(".connections");

svg.innerHTML="";


const rounds=document.querySelectorAll(".round");


for(let r=0;r<rounds.length-1;r++){


const current=rounds[r].querySelectorAll(".match");
const next=rounds[r+1].querySelectorAll(".match");


current.forEach((match,i)=>{


if(i%2!==0) return;


let a=match.getBoundingClientRect();

let b=current[i+1].getBoundingClientRect();

let c=next[Math.floor(i/2)].getBoundingClientRect();


let x=a.right;
let y1=a.top+a.height/2;

let y2=b.top+b.height/2;

let y3=c.top+c.height/2;

let mid=x+30;



svg.innerHTML += `

<path d="
M ${x} ${y1}
L ${mid} ${y1}
L ${mid} ${y2}
L ${x} ${y2}
" />

<path d="
M ${mid} ${(y1+y2)/2}
L ${c.left-10} ${y3}
" />

`;

});


}


}

draw.forEach((round,roundIndex)=>{


let column=document.createElement("div");

column.className="round";

column.innerHTML=`

<h3>${rounds[roundIndex]}</h3>

<div class="bracket"></div>

`;


let bracket=column.querySelector(".bracket");



round.forEach((match,matchIndex)=>{

match.matchId = `${roundIndex}-${matchIndex}`;

let box=document.createElement("div");

box.className="match";


// posizione fissa

box.style.top =
(positions[roundIndex][matchIndex] * 45)+"px";



let p1="TBD";
let p2="TBD";


if(match.player1)
p1=`
<span class="player-name">${match.player1.name}</span>
<span class="country">${match.player1.country}</span>
`;


if(match.player2)
p2=`
<span class="player-name">${match.player2.name}</span>
<span class="country">${match.player2.country}</span>
`;



box.innerHTML=`

<div class="player">
${p1}
</div>

<div class="player">
${p2}
</div>

<div class="score">
${match.score || ""}
</div>

`;



// vincitore

if(match.winner){

if(match.player1 &&
match.winner.name===match.player1.name){

box.children[0].classList.add("winner");

}


if(match.player2 &&
match.winner.name===match.player2.name){

box.children[1].classList.add("winner");

}

}



box.onclick=function(){

openMatch(
roundIndex,
matchIndex
);

};


bracket.appendChild(box);


});



container.appendChild(column);


});


}
