function applyResultsToDraw(results, draw){


if(!draw || !results) return;


results.forEach(result=>{


let parts=result.matchId.split("-");

let roundIndex=parseInt(parts[0]);

let matchIndex=parseInt(parts[1]);


let match=draw[roundIndex]?.[matchIndex];


if(!match) return;



console.log("Aggiorno match:", match, result);



match.score=result.score;



let winner=null;



if(match.player1 &&
match.player1.name===result.winner){

winner=match.player1;

}


if(match.player2 &&
match.player2.name===result.winner){

winner=match.player2;

}



if(winner){


match.winner=winner;



// manda il vincitore al turno successivo

let nextRound=draw[roundIndex+1];


if(nextRound){

let nextMatchIndex=Math.floor(matchIndex/2);

let nextMatch=nextRound[nextMatchIndex];


if(matchIndex % 2 === 0){

nextMatch.player1=winner;

}

else{

nextMatch.player2=winner;

}


}

}



});



renderDraw(draw);


}