function createDraw(matches){


let container=document.getElementById("draw");


matches.forEach(match=>{


let box=document.createElement("div");

box.className="match";


box.innerHTML=`

<div>${match.player1}</div>

<div>${match.player2}</div>

<hr>

<div class="score">
${match.score || ""}
</div>

`;


container.appendChild(box);


});


}