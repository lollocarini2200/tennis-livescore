function openMatch(roundIndex, matchIndex){


let match = drawData[roundIndex][matchIndex];


if(!match.player1 || !match.player2){

alert("Partita non completa");

return;

}



let score = prompt(

"Risultato:\n\n"+
match.player1.name+
" - "+
match.player2.name+
"\n\nEsempio: 6-3 6-4"

);



if(!score){

return;

}



let winner = confirm(

"OK = "+match.player1.name+" vince\n"+
"Annulla = "+match.player2.name+" vince"

)

?

match.player1

:

match.player2;



match.score = score;

match.winner = winner;



let nextRound = roundIndex + 1;


if(drawData[nextRound]){


let nextMatch = Math.floor(matchIndex/2);



if(matchIndex % 2 === 0){

drawData[nextRound][nextMatch].player1 = winner;

}

else{

drawData[nextRound][nextMatch].player2 = winner;

}


}



saveTournament(drawData);


renderDraw(drawData);


}