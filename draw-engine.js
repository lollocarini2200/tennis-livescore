function generateDraw(players, size){


let list=[...players];


while(list.length<size){

    list.push(null);

}



let rounds=[];


// primo turno

let current=[];


for(let i=0;i<list.length;i+=2){


current.push({

matchId:`0-${i/2}`,

player1:list[i],
player2:list[i+1],
score:"",
winner:null

});


}


rounds.push(current);



// genera turni successivi

while(current.length>1){


let next=[];


for(let i=0;i<current.length;i+=2){


next.push({

matchId:`${rounds.length}-${i/2}`,

player1:null,
player2:null,
score:"",
winner:null

});


}


rounds.push(next);


current=next;


}



return rounds;


}