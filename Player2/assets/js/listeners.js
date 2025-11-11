/////////////////////////////////////////////////////////////////////////////////
//Author: Joel Forero Mejia
//Reference: Nnamdi Nwanze
//Purpose: Controls the listeners of an MVC blackjack game
/////////////////////////////////////////////////////////////////////////////////
//listeners.js
//const queryString= window.location.search;
const dealButton = document.getElementById("deal");
const hitButton = document.getElementById("hit");
const incrementButton = document.getElementById("increment_bet");
const stayButton = document.getElementById("stay");
const decrementButton = document.getElementById("decrement_bet");
const resetButton = document.getElementById("reset");  
const JqueryButton = document.getElementById("AJAXJquery");
/**/
const pushButton = document.getElementById("push");
const audio_push = new Audio();
const audio_click = new Audio();
audio_click.src = "assets/sounds/mouse-click-sound.mp3";
audio_push.src ="assets/sounds/homer_simpson_dough.mp3";

// these buttons should not being able to be clicked until the deal button was clicked
hitButton.disabled = true;
stayButton.disabled = true;
decrementButton.disabled = true;
// this is just to put a sound in the push button
pushButton.addEventListener("click", function(){
    audio_push.play();
});

hitButton.addEventListener("click", function() {

    //Deal card to user
    audio_click.play();
    blackjack.hit();
    if(gamePlay.isGameOver('hitCondition')){
        buttonsForHit();
        noHardCoding5();
        updateBet(blackjack.player.getUserBet());
    }
    noHardCoding6();
});
//disable hit button before the user clicks deal
// desable deal until the user incremenet the bet
dealButton.disabled = true;
dealButton.addEventListener("click",function(){
// this one will as soon as the user deal, it will display 2 cards for the user and one for the dealer
    audio_click.play();
    if(gamePlay.isGameOver('dealCondition')){
            gamePlay.Blackjack.resethand();
            blackjack.deal(); 
            buttonsforDealGameOver();
        }else{
            blackjack.deal();
            buttonsForDealNotGameOver();
        }  
        noMoney();
});
// I use this to let the user clicked just once
incrementButton.addEventListener("click", function(){
    audio_click.play();
    //increment bet
    dealButton.disabled = false;
    blackjack.setBet(100);
    if(blackjack.player.getUserBet()=== blackjack.player.userWallet.getValue()){
        incrementButton.disabled = true;
        alert("You can't bet more than you have");
    }
        decrementButton.disabled = false;
        dealButton.disabled = false;
    //blackjack.setBet(100);
});

stayButton.addEventListener("click", function(){
    
    audio_click.play();
    blackjack.stay();
    if(gamePlay.isGameOver('stayCondition')){
        buttonsforStay();
        noHardCoding5();
        updateBet(blackjack.player.getUserBet());
    }
    noHardCoding6();
});




decrementButton.addEventListener("click", function(){
    audio_click.play();
    //decrement bet
    blackjack.setBet(-100);
    //blackjack.setBet(-100);
    decrementButton.disabled = false;
    if(blackjack.player.getUserBet() === 0){
        alert("Please increment the bet");
        decrementButton.disabled = true;
        dealButton.disabled = true;
    }
    else if(blackjack.player.getUserBet()< 0){  
        alert("You can't bet negative money, please increment the bet");  
        dealButton.disabled = true;
    }
    else{
        decrementButton.disabled = false;
        incrementButton.disabled = false;
    }
});
    //decrement bet
resetButton.addEventListener("click", function(){
    audio_click.play();
    blackjack.reset();
    noHardCoding5();
    
    
});
function buttonsForHit(){
    hitButton.disabled = true;
    dealButton.disabled = false;
    stayButton.disabled = true;
    incrementButton.disabled = false;
    decrementButton.disabled = false;
    
};
function buttonsforStay(){
    hitButton.disabled = true;
    dealButton.disabled = false;
    incrementButton.disabled = false;
    decrementButton.disabled = false;
    stayButton.disabled = true;

};
function buttonsforDealGameOver(){
    incrementButton.disabled = true;
    decrementButton.disabled = true;
    stayButton.disabled = false; 
    hitButton.disabled = false;
    
};
function buttonsForDealNotGameOver(){
    hitButton.disabled = false;
    dealButton.disabled = true;
    stayButton.disabled = false; 
    incrementButton.disabled = true;
    decrementButton.disabled = true;
  
};


function noHardCoding5(){
    // THis will get the username from the URL
    var player_username = function(){
        let URLparameters = new URLSearchParams(queryString);
        let username = URLparameters.get("username");
        return username;
    }
    // store the current status of the game(hit or stay)
    var Pmove =  blackjack.currentStatus;
    var Pwallet  = blackjack.player.userWallet.getValue();// Store the wallet
    blackjack.getAJAXCallP(player_username(),Pmove,Pwallet);// make the AJAX call to the server 
    // handle player move in the listener
    blackjack.handlePlayerMove(Pmove);
}

function isGameOverfunction(advice){
    let adviceLower = advice.toLowerCase();
    // depending on the advice it will check if the game is over in order to 
    // enable the buttons to keep playing
    if(adviceLower === "hit"){ 
        if (gamePlay.isGameOver("hitCondition")){
            updateBet(gamePlay.Blackjack.player.getUserBet());
            buttonsForHit();
        }
    }
    else if(adviceLower ==="stay"){
        if(gamePlay.isGameOver("stayCondition")){
            updateBet(gamePlay.Blackjack.player.getUserBet());
            buttonsforStay();
        }
    }
}

function noHardCoding6(){
    // this will check if the user has no more money after clicking the buttons
    if(blackjack.player.userWallet.getValue()===  0){
        noMoney();
    }
}

