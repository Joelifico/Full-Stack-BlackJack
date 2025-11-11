const queryString= window.location.search;
/////////////////////////////////////////////////////////////////////////////////
// Author : Joel Forero Mejia
//references: Nnamdi Nwanze
//Purpose: Create a blackjack game using objects and an MVC design
/////////////////////////////////////////////////////////////////////////////////
//app.js
// declaration of variables to hold wins, loses, ties and rounds


var gamePlay = {
    Blackjack: Object.create(blackjack),
    getUsername: function(){
        // get the username from the URL
        let URLparameters = new URLSearchParams(queryString);
        let username = URLparameters.get("username");
        return username;
    },
    playGame: function(){
        //start the game
        this.Blackjack.initialize();
        //set username in the screen
        setUsername(this.getUsername(),"userSpace");   
    }, 
    reset: function(){
        // reset the game
        this.Blackjack.reset();

    }, // check if the round is done
    isGameOver(action){ 
        if(action === 'hitCondition'){
            return isGameOverHit();
        }else if(action === "stayCondition"){
            return isGameOverStay();
        }else if(action === "dealCondition"){
            return isGameOverDeal();
        }
    },// the game is done once the user don't have any money
    endGame: function(){
        if(this.Blackjack.player.userWallet.getValue() === 0){
            alert("You have no more money to bet, GAME OVER!");
            disableButtons();
            noHardCoding5();
        }else{return;}}
    
};
//start a blackjack game
gamePlay.playGame();
function isGameOverHit(){
    if(gamePlay.Blackjack.didPlayerGetTwentyOne()){ 
        return true;
    }else if(gamePlay.Blackjack.didPlayerBust()){
        return true;
    }else if(gamePlay.Blackjack.dealer.getScore() === gamePlay.Blackjack.player.userhand.getScore()){
        return true;
    }else{
        return false;
    }
}
function isGameOverStay(){
    if(gamePlay.Blackjack.dealer.getScore() > gamePlay.Blackjack.limitScore){
        
        return true;
    }else if(gamePlay.Blackjack.dealer.getScore() > gamePlay.Blackjack.player.userhand.getScore()){
        
        return true;
    }else if(gamePlay.Blackjack.dealer.getScore() < gamePlay.Blackjack.player.userhand.getScore() && gamePlay.Blackjack.player.userhand.getScore() <= gamePlay.Blackjack.limitScore){
        
        return true;
    }else if(gamePlay.Blackjack.didPlayerGetTwentyOne()){
        
        return true;
    }else if(gamePlay.Blackjack.dealer.getScore() === gamePlay.Blackjack.player.userhand.getScore()){
        
        return true;
    }else{
        return false;
    }
};
function isGameOverDeal(){
    if(gamePlay.Blackjack.dealer.getScore() >0){
        return true;
    }else{
        return false;
    }
};

function URLReturn(){ // I  create this function to return the URL, JS goosy loosy aspect allowed me to do this haha best language ever. It only takes the dealer score from the visible card and the user score
    return `http://127.0.0.1:3000/?userscore=${gamePlay.Blackjack.player.userhand.getScore()}&dealerscore=${gamePlay.Blackjack.dealer.cards[0].getValue()}`;
}
var myDiv = document.getElementById("messageWindow");

/*==================================
 Set up for the FetchAPI request
=======================================*/
function fetchAPIJoel(){
    //
const myFetchParams = {
    method: 'GET',//using a POST instead of a GET. Both will get the job done
    mode: 'cors',//using cors to allow different origin calls
    referrerPolicy: 'origin',
    cache: 'no-store'// Had to use no store because it was caching the response and store into cache, so every time I click the button, it wouldn't work
};
let myFetchRequestURL = new Request(URLReturn());
fetch(myFetchRequestURL,myFetchParams)
  .then(response => {
    return response.json(); // it will get the response and convert it to json
  })
  .then(data => {// if the response is successful, it will show the advice and make the move
    console.log(data);
    nohardCoding4(data.content.Advice,myDiv);
    isGameOverfunction(data.content.Advice);
  })
  .catch(err => {
    console.log("Error");// it will catch the error and tell the user to try again
    myDiv.innerHTML = "Advice: Try again, Server Error" + "<br>";
    console.log(err);
  })
};


function nohardCoding4(advice,div){// to avoid hard coding specially with my innerHTML i prefer to use this function to print the advice and make the move either hit or stay based on the advice
    div.innerHTML = "Advice:" + advice + "<br>";
    gamePlay.Blackjack.getRemoteAdvice(advice);
    //isGameOverfunction();
}
