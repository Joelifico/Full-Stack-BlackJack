/////////////////////////////////////////////////////////////////////////////////
//Author: Joel Forero Mejia
//Purpose: This will get the response from the server and get the advice to either hit or stay
/////////////////////////////////////////////////////////////////////////////////
const { get } = require("http");
//Blackjackadvice .js
// this function will validate the scores
function validateScores(userscore,dealerscore,callbackfn){
    let user_score = Number(userscore);// convert the user score from a string to a number
    let dealer_score = Number(dealerscore); // convert the dealer score from a string to a number
    console.log('Before user: ',user_score);
    console.log('Before dealer: ',dealer_score);

        // this will check if both scores are not numbers, or if both scores are invalid, if that's the case, it will throw the error
    if((isNaN(user_score)&& isNaN(dealer_score)) || ((user_score < 4 || user_score > 21 ) && (dealer_score < 2 || dealer_score > 11 ))  ){
        const error ={
            status: 404,
            content:{
                'Error': 'Both Entries are wrong, please enter a valid score for the user or the dealer'
            }
        }
        // call the callback function with the error included
        callbackfn(error, {userscore,dealerscore});
    }
    // first validation user is valid and dealer is invalid , set dealer score =6;
    else if(isNaN(dealer_score) || dealer_score > 11 || dealer_score < 2){
        dealerscore ='6';
        callbackfn(null,{userscore,dealerscore});

    }
    // second validation, dealer valid and user invalid, set user score = 14
    else if ((isNaN(user_score) || user_score > 21 || user_score < 4) && (dealer_score > 2 && dealer_score <= 11) ){
        userscore = '14';
        callbackfn(null,{userscore,dealerscore});
    }
    else{ // if both entries are valid, we just call back the function
        callbackfn(null,{userscore,dealerscore});
    }
};

exports.generateAdvice = function(userscore,dealerscore, callbackFn ){
    // using my validateScores function to determine whether  the user score and dealer score are valid
    //
    validateScores(userscore,dealerscore,function (err,dataValidated) {
        if (err) {
            console.log('Error: ', err) // check if there is an error, if so, it will handle it
            callbackFn(err);
        }
        const format = { // this is the format for the JSON file with the status, and content
            status: 'Success'
            , content: {
                'User`s Score': dataValidated.userscore,
                'Dealer`s Score': dataValidated.dealerscore,
                'Advice': ''
            }
        };
        if (!err) { // if there is no error, this will run the callback function get advice with a callback function that holds the data
            // thanks to this, I was able to avoid an error of writing after end that node.js was throwing
            getadvice(format, function (data) {
                callbackFn(data);
            });
        }
    }
);
    
};
function getadvice(getAdviceData, callbackfn){

    let data = getAdviceData; // to simplify this, I set the parameter getAdviceData to data
    let user_score = Number(data.content['User`s Score']); // take the user score from the json file and convert it to a number
    let dealer_score = Number(data.content['Dealer`s Score']);// same but with the dealer score.
    // this is pretty much the pattern that was given
    if((user_score >=4 && user_score <=12) && (dealer_score >=2 && dealer_score <=5)){
        data.content.Advice = 'Hit';
    }else if((user_score >=4 && user_score <=12) && (dealer_score >=6 && dealer_score <=11)){
        data.content.Advice = 'Hit';
    }else if((user_score >= 13 && user_score <=16) && (dealer_score >=2 && dealer_score <=5)){
        data.content.Advice = 'Stay';
    }else if((user_score >= 13 && user_score <= 16) && (dealer_score >=6 && dealer_score <=11)){
        data.content.Advice = 'Hit';
    }else if((user_score >= 17 && user_score <= 21) && (dealer_score >=2 && dealer_score <=5)){
        data.content.Advice = 'Stay';
    }else if((user_score >= 17 && user_score <= 21) && (dealer_score >=6 && dealer_score <=11)){
        data.content.Advice = 'Stay';
    }
    // this is to check if it is working
    console.log('User score: ',user_score);
    console.log('Dealer score: ',dealer_score);
    console.log('Prueba: ',getAdviceData);
    callbackfn(getAdviceData);// callback function
    // the reason of why I am not checking for errors here its because the validation function will take care of it.
    // As my validation is checking for all the errors that might happen, this is just in charge of giving the advice
    
    
};
