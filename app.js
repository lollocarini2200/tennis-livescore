let drawData = [];


document.addEventListener("DOMContentLoaded", function(){


    let saved = loadTournament();


    if(saved){

        drawData = saved;

    }

    else{

        drawData = generateDraw(
            tournament.players,
            tournament.mainDraw
        );

        saveTournament(drawData);

    }


  window.drawData = drawData;


applyResultsToDraw(results, drawData);


renderDraw(drawData);


});