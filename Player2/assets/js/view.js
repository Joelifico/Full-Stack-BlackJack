/////////////////////////////////////////////////////////////////////////////////
//Author: Joel Forero Mejia
//references: Nnamdi Nwanze
//Purpose: Controls the View of an MVC blackjack game
/////////////////////////////////////////////////////////////////////////////////
//view.js

//------------------------------------------------------------------------------
//addMessage(msg) – adds a given text (msg) to the message div.
function addMessage(msg,where) {
    var messageDiv = document.getElementById(where);
    if (messageDiv !== null)
        messageDiv.innerHTML += msg+"<br>";
    //scroll the message div to see new messages
    messageDiv.scrollTop = messageDiv.scrollHeight;
}
//clearMessages – Removes all messages from the message div.
function clearMessages(where) {
    var messageDiv = document.getElementById(where)
    if(messageDiv){
        messageDiv.innerHTML = "";
    }
}
//show a div given the div's ID
function showDiv(divID) {
    var userDiv = document.getElementById(divID);
    if (userDiv !== null)
        userDiv.style.display = "block"; 
}
//hide a div given the div's ID
function hideDiv(divID) {
    var userDiv = document.getElementById(divID)   
    if (userDiv !== null){
        userDiv.style.display = 'none';
    }
}
//check if a class has a given class
function hasClass(element, className) { return element.classList.contains(className);}

//adds a given class to an element if it does not have the class. Does nothing otherwise.
function addClass(element, className) {
    if (element.classList)	// if element has a class list
        element.classList.add(className);	// add class
    else if (!hasClass(element, className))	// else check if it doesn't have the class
        element.className += " " + className;
}
//removeClass(element, className) – removes a given class from an element if the class has it. Does nothing otherwise.
function removeClass(element, className) {
    if (element.classList)
        element.classList.remove(className);
}
// i will need a function that creates an DIV  with Id to display the card that is dealing 
function createDivCards(id_parameter, where) {
    var divCreated = document.createElement('div');
    divCreated.setAttribute('class', 'card_deck');
    divCreated.setAttribute('id', id_parameter);
    const parentElement = document.getElementById(where);
    if (parentElement) {
        parentElement.appendChild(divCreated);
    } else {
        console.error(`Element with id ${where} not found.`);
    }
}/*showDealtCard(player, facedown) – shows a dealt card for a given player (user or dealer) 
with a boolean to face the card down */
function showDealtCard(player, facedown) { // my idea was to first determine what player is in charge,
    let handElementId;// like if the user or the dealer
    let playerHand;
    if (player === "user") {
        handElementId = "userSpace";// if the user is in charge, it will takle the playerHand and set it to the user and the userspace
        playerHand = blackjack.player.userhand;
    } else if (player === "dealer") {// if the dealer is in charge, it will take the playerHand and set it to the dealer and the dealerSpace
        handElementId = "DealerSpace";
        playerHand = blackjack.dealer;
    }
    const handElement = document.getElementById(handElementId);
    if (!handElement) {
        console.error(`Element with id ${handElementId} not found.`);
        return; //  this will check if the element is not found, it will throw an error
    }
    const existingCards = handElement.getElementsByClassName('card_deck');
    if (existingCards.length <= playerHand.cards.length) {// this will create the new card for the next card that is pulling out of the deck
        createNewCard(playerHand, blackjack.carddeck, handElementId, blackjack.indexForNextcards);
    }
    if (facedown) { // depending if the facedown is true or false it will show the card or not
        hideDiv(playerHand.cards[playerHand.cards.length -1].getRankandSuit());
    } else {
        showDiv(playerHand.cards[playerHand.cards.length -1].getRankandSuit());
    }
}
function updateBet(bet){
    document.getElementById("betAmount").innerHTML ="Bet amount: $" +bet;
/* updates the view based on changes to setting the bet value*/
}
function setUsername(userName,where){
/*Displays username on the game page */
    var userDiv = document.getElementById(where);
    if (userDiv !== null){
        userDiv.innerHTML = userName + ": ";
    }
    // Send the user name to the server using a post AJAX call
    // first create the fetch parameters
    const myFetchParams={
        method: 'POST',
        mode: 'cors',
        headers:{
            "content-type": "application/json" 
        },
        body: JSON.stringify({username: userName}),
    };
    fetch(`http://127.0.0.1:3000/username`,myFetchParams)
    .then(response=>{
        return response.json();
    })
    .then(data => {
        console.log("Successful",data);
    })
    .catch(err=>{
        console.log("Error: ",err);
    });
}
function enableButton(buttonId){ 
    // this will enable any button that is disabled
    document.getElementById(buttonId).disabled = false;
};
function disableButton(buttonId){
    document.getElementById(buttonId).disabled = true;
}
function disableButtons(){
    document.getElementById("hit").disabled = true;
    document.getElementById("stay").disabled = true;
    document.getElementById("deal").disabled = true;
    document.getElementById("increment_bet").disabled = true;   
    document.getElementById("decrement_bet").disabled = true;
}
function resetView(){
    // all this is hardcoding 
    // clear all the messages
    clearMessages("controlWindow");
    clearMessages("betAmount");
    clearMessages("messageWindow");
    clearCardfromScreen(blackjack.player.userhand)
    clearCardfromScreen(blackjack.dealer);
    showDiv("facedown");// this will show the facedown card
    disableButton("deal");
    disableButton("hit");  
    disableButton("stay");
    enableButton("increment_bet");
    disableButton("decrement_bet");
    // reset the wallet display
    clearMessages('walletDiv');
    addMessage(`Your Chips: $${blackjack.player.userWallet.getValue()}`, 'walletDiv');
    addMessage(`Cards left: ${getNumCardsLeft()}`, 'walletDiv');    
};

function clearCardImages(elementId){
    const element = document.getElementById(elementId);
        if (element) {
            element.remove(); // Clear all child elements (card images)
        }
}
function clearCardfromScreen(hand){
    var handelement = hand;
    for(let i=0; i< handelement.cards.length; i++){
        clearCardImages(handelement.cards[i].getRankandSuit());
    }
}
