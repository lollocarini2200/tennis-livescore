const STORAGE_KEY="itf_tournament_draw";


function saveTournament(draw){


localStorage.setItem(

STORAGE_KEY,

JSON.stringify(draw)

);


}



function loadTournament(){


let data=localStorage.getItem(STORAGE_KEY);



if(data){

return JSON.parse(data);

}



return null;


}




function resetTournament(){


localStorage.removeItem(STORAGE_KEY);


location.reload();


}