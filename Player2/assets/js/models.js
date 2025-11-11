/////////////////////////////////////////////////////////////////////////////////
//Author: Joel Forero Mejia
//Purpose:Blackjack v1.0
//references: Blackjack skeleton by Dr. Nwanze
/////////////////////////////////////////////////////////////////////////////////
//models.js
//setup variables for global use
const suits = ["H","S","C","D"];	//allowable suits
const maxCardsPerSuit = 13;		//max cards per suit
const gameStatus = ["win","lose","push","gameover"];	//game status
//card object defining setters and getters
var card = {
    rank:0,
    values:0,
    //sets rank of card
    setRank: function (value) { this.rank = value; },
    setSuit: function (suits){this.suits= suits},
    // So, I want to have the ranks and the values of the cards separently. in this way I can manipulate the cards without afecting their rank
    setValue: function(value){
        this.values = value;
        if(this.values === 1){// ace
            this.values = 11; // if the value is 1, then it is an Ace
        }
        else if(this.values > 10 ){
            this.values = 10;        // In this way I don't have to deal with changing anything in the rank, I can just use the value of the card. 
        }
    },
    //gets rank of card
    getRank: function () { return this.rank; },
    getSuit: function() {return this.suits},
    getValue: function(){return this.values}, // gets suit of card
    getRankandSuit: function(){return this.suits+ this.rank}
};
//object to define a card deck
var card_deck = {
    deck: [],
    discard_deck:[],// I added a discard deck to store the cards that are not in play
    cardsleft: 0,
    standardDeckSize: 52,
    //creates 52 cards (four suits: Hearts, Clubs, Spades, Diamonds, 13 each (Ace, 2-10, Jack, Queen, King))
    initialize: function () { 
            for(let i =0;i<suits.length;i++){// loop through the suits
                for(let j=1;j<maxCardsPerSuit+1;j++){ // loop to get the 13 ranks for the cards.
                    const newcards= Object.create(card); // as each card is an object, I have to make 52 objects, that will be my deck
                    newcards.setSuit(suits[i]) ; 
                    newcards.setRank(j);
                    newcards.setValue(j);    
                    this.deck.push(newcards);
            }
        }
    },
    shuffle:() =>{
        /*I need to for loop between the deck
        remember to use references to get access to the Number and use a swap function to make the swaps to shuffle the deck*/
        let copy_deck = this.card_deck.deck; 
        for(let i =1; i< copy_deck.length;i++){
            let random_index = Math.floor(Math.random()* i);// makes the random index to swap the values
            let temp = copy_deck[i];
            copy_deck[i]= copy_deck[random_index];
            copy_deck[random_index]= temp;
        }
        console.log(copy_deck);
    },
    dealCard: function(){
        /*selects and returns a card from the top of the deck. If there are
        less than 16 cards left in the deck, it should shuffle the cards not in play and
        alert the user that the cards are being shuffled. */
        this.cardsleft= this.deck.length
        let dealtCard = this.deck.pop();
        this.discard_deck.push(dealtCard);// this will push the dealt card into the discard deck
        if(this.cardsleft <=52 && this.cardsleft >= 16){     
            return  dealtCard;
        }
        // So here was supposed to be like if(cards < 16) them shuffle the deck and all that, But I did this on a function, it was more combinent
        // because if there is 16 cards left, it will check in each deal, hit or stay. Otherwise it will give me an error of undefined
        },
        resetDeck: function (){ // this will reset the deck by popping out all the cards in the deck
            while(this.deck.length >0){
            this.deck.pop();
            }   
            this.initialize(); // this will initialize the deck again if needed
    },resetDiscardDeck: function(){
        while(this.discard_deck.length >0){
            this.discard_deck.pop();
        }
    }
};
// function that returns the number of cards left
function getNumCardsLeft(){
    return card_deck.deck.length;
};
// function that will check if the deck has less than 16 cards
// So I notice that if I just leave this in my dealCard, it will give me an error of undefined, so I had to make it as a function. 
function lessthan16Cards(){ 
    if(card_deck.deck.length <= 16){
        addMessage('The cards were shuffled!','controlWindow');
        for (let i= card_deck.discard_deck.length; i>0 ;i--){
            card_deck.deck.push(card_deck.discard_deck.pop());
        }
        card_deck.shuffle();
        console.log("new deck:",card_deck.deck);
    }
    
};
//object defining a players hand, I use the stack data structure to make my life easier here
var hand = {
    cards: [],
    // creates an initialize card funtion that makes the array for the cards
    score:0,
    addCard: function(card){
        // I want to put a card in the cards array, So I just push them.
        this.cards.push(card);
    },
    setScore: function (value){  
        this.score= value;
    },
    getScore:function(){
        let total = 0;
        let aces = 0;
        // Calculate the total score and count the number of Aces
        for (let i = 0; i < this.cards.length; i++) {
            total += this.cards[i].getValue();
            if (this.cards[i].getRank() === 1) {
                aces++;
            }    
        }
        // Adjust the total score if there are Aces
        while (total > 21 && aces > 0) { // if the total is more than 21 and there are aces, set the aces to 1
            total -= 10; // Count one Ace as 1 instead of 11
            aces--;
        }
        return total;
    },
    reset: function(){
        this.setScore(0);// set the score to 0
        // pop all the elements in the cards array
        while(this.cards.length >0){
            this.cards.pop();
        } 
    },initialize: function() {
        this.cards = [];} ,
    resetHandOnly: function(){ // I added this because once the first round of the game is over, I want to restore the hand, but keep the score
        while(this.cards.length >0){
            this.cards.pop();
        } 
    }
};
//accounting model object for a player
var wallet = {
    value: 0,
    setValue: function (amount){
        this.value= amount; 
    },
    getValue: function(){ return this.value},
    addValue: function (amount){
        let total = this.getValue() + amount;
        this.setValue(total);
        return total;// used to increment the value of the wallet with the button
    },
    decrementValue: function (amount){
        let total = this.getValue() - amount;
        this.setValue(total);
        return total;// used to decrement the value of the wallet with the button
    }, reset: function(){ // Using this ti restart the wallet of the user
        this.setValue(0); 
    }
};
//model for defining a user in the game
var user = {
    userhand: Object.create(hand),
    // create the userBet, userWallet members/objects 
    userBet:0,
    userWallet: Object.create(wallet),

    setUserBet:function (amount){// set the bet amount for the user
        this.userBet = amount
    },getUserBet:function(){
        return this.userBet;// gets the get amount from the user
    },
    initialize:function (){
       this.userWallet.setValue(1000);// set the wallet to 1000
      
    }
};
    // this function will create the two first cards for the player and the dealer
function createFirstTwoCards(playerHand, cardDeck, numCards, divId) {
        for (let i = 0; i < numCards; i++) {
            playerHand.addCard(cardDeck.dealCard());
            createDivCards(playerHand.cards[playerHand.cards.length - 1].getRankandSuit(), divId);
        }
    }
    // create the new cards for the player and the dealer
function createNewCard(playerHand,cardDeck,divId,indexToaccess){
    // it will add a new card to the hand
     playerHand.addCard(cardDeck.dealCard());
     let cards = playerHand.cards;
     for(let i= indexToaccess;i<cards.length;i++){ // it will iterate through the cards starting from the index that is after the first two cards
        createDivCards(cards[i].getRankandSuit(),divId);
        if(i === cards.length){
            createDivCards(cards[i].getRankandSuit(),divId);
        }// I did  this in order to display the cards that are in the hand
    };
}
//blackjack game model
var blackjack = {
    carddeck: Object.create(card_deck),
    dealer: Object.create(hand),
    player: Object.create(user),
    dealersHitLimit: 16,
    indexForNextcards:2,// I initialize this to 2 because the first two cards are already dealt
    limitScore: 21,// avoiding hard coding
    //Initializes a blackjack game (creates a deck, shuffles the deck, gets the users's chips ready)
    // status of the game
    currentMove:"",
    currentStatus:"",

    initialize: function () {
        this.carddeck.initialize(); // initialize the deck with the cards
        this.carddeck.shuffle();    // shuffle the deck
        // this will initialize hand for the dealer and the player hand, this is annoying because the data type [] has to be initialize using another function
        this.dealer.initialize();
        this.player.userhand.initialize();
        // player  initialization( this will display the cards and get the score from those hands)
        // I want to get the value from the card and store it into the player score
        // this could be use as the hand for the user.
        this.player.initialize();   // initialize the wallet for the user with $1000
        // display the wallet amount
        console.log(this.player.userWallet.getValue());
        noHardCoding3();
        updateBet(0);
    },
    deal:function(){
        // this will deal the first two cards for the player and the dealer
        lessthan16Cards();// this will check if the deck has less than 16 cards
        createFirstTwoCards(this.player.userhand,this.carddeck,2,"userSpace");// this is for the deal card
        createFirstTwoCards(this.dealer,this.carddeck,2,"DealerSpace");
        console.log('dealercard 1:', this.dealer.cards[0]);
        console.log((this.dealer.cards[1]));
        // this will the first card of the hand for the dealer
        showDealtCard("dealer", true);
        // this will set the user score
        this.player.userhand.setScore(this.player.userhand.getScore());
        console.log('user score:', this.player.userhand.getScore());
        clearMessages('walletDiv');
        noHardCoding3();
        noMoney();
    },
    hit: function(){
        this.currentMove = "hit";
        console.log("Current move:  ",this.currentMove);
        //Every time the user hits, a new card is created and displayed
        lessthan16Cards();// checking before hitting if the deck has less than 16 cards
        createNewCard(this.player.userhand,this.carddeck,"userSpace",this.indexForNextcards);
        this.player.userhand.setScore(this.player.userhand.getScore()); // this will get the value of the card and store it in the hand
        this.indexForNextcards++;
        console.log('user score:', this.player.userhand.getScore());
        console.log("user hand:", this.player.userhand.cards);
        if(this.didPlayerBust()){// Self explanatory, if burst, dealer wins
            NoHardCoding2();
            console.log('Player Bust: ',this.currentStatus);
            NoHardCoding1("Player Burst, Dealer Wins",this.player.userWallet.decrementValue(this.player.getUserBet()));  
                
        }
        else if(this.didPlayerGetTwentyOne()){// if got  21, player wins
            console.log('Player got 21');
            NoHardCoding1("Player got 21, Player Wins",this.player.userWallet.addValue(this.player.getUserBet()));   
              
        }
        console.log('user score:', this.player.userhand.getScore());
        console.log("user hand:", this.player.userhand.cards);
        // sending the current move to the web socket
        //socket.emit('playermoves',{playermove: this.currentMove});
        
        //noMoney();
    }
    ,setBet: function(amount){
        // set the bet amount for the user, and update the view to display the bet amount
        this.player.setUserBet(this.player.userBet+amount);
        updateBet(this.player.getUserBet());
    },
    didPlayerBust: function(){ // check if the score is more than 21
        if(this.player.userhand.getScore()> this.limitScore){
            this.currentStatus = gameStatus[1]; 
            return true
        }
        else{ return false}
    },
    didPlayerGetTwentyOne: function(){// check if the score is 21
        if(this.player.userhand.getScore() === this.limitScore){
            this.currentStatus = gameStatus[0];    
            return true
        }else{
            return false
        };
    },stay: function(){
        // saves the current move as stay
        this.currentMove= "stay";
        lessthan16Cards();
        NoHardCoding2();
        // my logic behind it was that it will  show the cards that are in the dealer hand, ns somehow it works haha, I did something before going to work and when I got back, it worked
        this.indexForNextcards = 1; // I initialize this to 1 because after being debugging my stay, I noticed that it would display the other cards if it stays at 2, So i tried 0 and it broke, So I tried with 1 and it worked  
        // this will make the dealer hit until the score is more than 16
        while(this.dealer.getScore() < this.dealersHitLimit){
            this.indexForNextcards++;
            createNewCard(this.dealer,this.carddeck,"DealerSpace",this.indexForNextcards);
            this.dealer.setScore(this.dealer.getScore());// once the card is dealt, it will get the value and add it to the rest of the hand
        };
        console.log('dealer score:', this.dealer.getScore());
        console.log("dealer hand:", this.dealer.cards);
        // game conditions for the dealer to win or lose or tie, most of this is just displaying the messages
        // this will display in the screen the message and the amount of chips that the player will get
         if(this.didPlayerGetTwentyOne()){
            console.log('Player got 21,Player Wins');
            NoHardCoding1("Player Wins",this.player.userWallet.addValue(this.player.getUserBet()));
        }
        else if(this.dealer.getScore() > this.limitScore){
            console.log('Dealer Bust, Player Wins');
            this.currentStatus = gameStatus[0];    
            NoHardCoding1("Dealer Bust, Player Wins",this.player.userWallet.addValue(this.player.getUserBet()));
        }
        else if(this.dealer.getScore() >this.player.userhand.getScore()){
            console.log('Dealer Wins');
            this.currentStatus = gameStatus[1];    
            NoHardCoding1("Dealer Wins",this.player.userWallet.decrementValue(this.player.getUserBet()));
        } 
        else if(this.dealer.getScore() < this.player.userhand.getScore()&& this.player.userhand.getScore()<=this.limitScore){
            console.log('Player Wins');
            this.currentStatus = gameStatus[0];    
            NoHardCoding1("Player Wins",this.player.userWallet.addValue(this.player.getUserBet()));
        } 
        else{
            console.log('Tie');
            this.currentStatus = gameStatus[2];    
            addMessage('Tie','controlWindow');
        }
        console.log('discard deck:',this.carddeck.discard_deck);
        // sending the current move to the web socket
       // socket.emit('playermoves',{playermove: this.currentMove});
        //noMoney();
    },reset: function(){ // this will be use to reset the whole game
        // reset the user hand (it pops the cards in the array and set the score to 0) but I wasn't able to make it not display the cards
        this.currentStatus = gameStatus[3];
        console.log("Current status: ",this.currentStatus);
        blackjack.indexForNextcards = 2;
        this.carddeck.resetDeck();
        this.carddeck.resetDiscardDeck();
        this.carddeck.shuffle();
        this.player.userWallet.reset();
        this.player.initialize();
        resetView(); 
        this.player.userhand.reset();
        // same but for the dealer
        this.dealer.reset();
        this.player.setUserBet(0);
        this.setBet(this.player.getUserBet());
        //this.currentMove = "";
        
        // this will erase the cards from the screen and reset the view but it will erase everything :(
        // this will reset the deck and shuffle it
        // I need to do here a reset view
        console.log("USer hand: ",this.player.userhand.cards, "userScore:",this.player.userhand.getScore());
        console.log("dealer hand",this.dealer.cards,"dealer score:",this.dealer.getScore());    
        console.log(this.carddeck.deck);             
    },resethand: function(){
        // this has to reset the hand of the user and the dealer.
        blackjack.indexForNextcards = 2;
        resetView(); 
        this.player.userhand.reset();
        this.dealer.reset();
        console.log("USer hand: ",this.player.userhand.cards, "userScore:",this.player.userhand.getScore());
        console.log("dealer hand",this.dealer.cards,"dealer score:",this.dealer.getScore());    
        console.log(this.carddeck.deck);
    
    },getAJAXCallP: function(username, round_status, wallet_amount)
        {
            const myFetchParams={
                method: 'GET',
                mode: 'cors',
                referrerPolicy: 'origin',
                cache: 'no-store'
            }
            var URL = `http://127.0.0.1:3000/Player2?username=${username}&round_status=${round_status}&wallet_amount=${wallet_amount}`;
            fetch(URL,myFetchParams)
            .then(response =>{
                return response.json();
            })
            .then(data =>{
                console.log("Succesfull",data);
            })
            .catch(err=>{
                console.log("Error: ",err);
            });  
        }
        // this will handle the current move of the player and send it to the web socket
    ,handlePlayerMove:function(move){
        this.currentMove = move; // Save the current move
        const moveData = {
            playermove: this.currentMove
        };
        return moveData;// send the current move via webSocket
    }
    
};
// this function that will be hold here will reduce hard coding when I display things when either the player or the dealer wins
function NoHardCoding1(Winner,addOrSub){  
    addMessage(Winner,"controlWindow");
    clearMessages("walletDiv");
    addMessage(`Your Chips: $${addOrSub}`, "walletDiv");
    addMessage(`Cards left: ${getNumCardsLeft()}`,'walletDiv');
}//n this will prevent to hard code the facedown and the showdealtcard for the hit and the stay
function NoHardCoding2(){
    hideDiv("facedown");// I had to change it manually because my showDealerCard working as intended
        for(let i=0; i<blackjack.dealer.cards.length;i++){
            showDealtCard("dealer",false) }
};
function noMoney(){ // function that will stop everything if the user loses all the money
    blackjack.currentStatus = gameStatus[3];
    gamePlay.endGame();
};
function noHardCoding3(){ // function to avoid repeating the same add message for the players chips and cards left
    addMessage(`Your Chips: $${blackjack.player.userWallet.getValue()}`,"walletDiv");
    addMessage(`Cards left: ${getNumCardsLeft()}`,'walletDiv');
}

