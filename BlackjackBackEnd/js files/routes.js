/////////////////////////////////////////////////////////////////////////////////
//Author: Joel Forero Mejia
//Purpose: use of routs to get username, player1, player 2, and highest score
/////////////////////////////////////////////////////////////////////////////////
//routes.js
var express = require('express');
var router = express.Router();
var mydb = require('./dbmgr.js');
// use the url module
const url =require('url');
const { parse } = require('path');
var bestScore = 0;
// to keep thje count rounds for both players 
var RoundsP1 =1;
var RoundsP2 =1;
// I tried to use the same varible to keep the score, but it was not working, so I used two different variables

// setup database, only need to run this once. Unblock to run once then block this line again
//mydb.setup();
// create unique index on username field

// Rout for username, needs post requests containing a username
router.post('/username', function(req,res){
    const {username} = req.body;
    //Rounds = 0;
   mydb.findRec({username: username}, function(err,data){
        if(err){// handle the error
            res.status(500).send(JSON.stringify("Internal server error"));
        } if(data){ // if the username is already in the database it will return a message
            return res.status(200).send("The username is inserted in the DB");
        } mydb.insertRec({username: username}, function(err){// if its not in the database, it will insert it
            if(err){
                res.status(500).send("Internal server error");
            }
          });

        
   });;
   
});


// rout for player 1, needs get to contain the first player's username, round status (win,loss, push,gameover), and wallet amount
router.get('/Player1',function(req,res){
    const{ username, round_status, wallet_amount} =req.query;
    console.log(req.query);
    console.log("Rounds before: ",RoundsP1);    
    if(round_status === "gameover"){
        // Checks if the user is in the database
        mydb.findRec({username:username}, function(err,data){
            if(err){ // handle the error
                res.status(500).send("Internal server error");
            }
            // if it's not in the database, insert the username
            if(!data){
                mydb.insertRec({username: username, bestScore: 0}, function(err){
                    if(err){
                        res.status(500).send("Internal server error");
                    }
                });
            }
            else{
                // this will check if the best score is in the record, if it gives an undefined value, it will set it to 0
                if(data.bestScore === undefined){
                    data.bestScore = 0;
                }
                let RoundsP  = RoundsP1 -1; // as everytime the user clicks any of the buttons, the rounds increases, this will allow me to fix the rounds
                console.log("Rounds: ",RoundsP);
                console.log("Best score from the db new:  ",data.bestScore);
                if(RoundsP > data.bestScore){ // check if the current round is greater than the best score
                    console.log("Best Scores: ",data.bestScore);
                    data.bestScore = RoundsP; // if that's the case, update the best score
                    // if that's the case, update the database
                    mydb.updateData({username:username},data, function(err){
                        if(err){
                            return res.status(500).send("Internal server error");
                        }
                        return res.status(200).send("The username is updated in the DB");
                });  
                }
                RoundsP1 = 1;  
                // this will restore the rounds to 1
            }
        }
    );
    }
    else{
        // this will keep the rounds counting
        RoundsP1++;
        res.status(200).send("Its counting the rounds");
    }
});
// rout for player 2, needs get to contain the second player's username, round status(win, loss, push, gameover)  , and wallet amount
router.get('/Player2',function(req,res){
    const{ username, round_status, wallet_amount} =req.query;
    console.log(req.query);
    console.log("Rounds before: ",RoundsP2);
    if(round_status === "gameover"){
        // Checks if the user is in the database
        mydb.findRec({username:username}, function(err,data){
            if(err){ // handle the error
                res.status(500).send("Internal server error");
            }
            // if it's not in the database, insert the username
            if(!data){
                mydb.insertRec({username: username, bestScore: 0}, function(err){
                    if(err){
                        res.status(500).send("Internal server error");
                    }
                });
            }
            else{
                // this will check if the best score is in the record, if it gives an undefined value, it will set it to 0
                if(data.bestScore === undefined){
                    data.bestScore = 0;
                }
                let RoundsP = RoundsP2-1;// as everytime the user clicks any of the buttons, the rounds increases, this will allow me to fix the rounds
                console.log("Rounds : ",RoundsP);
                console.log("Best score from the db new:  ",data.bestScore);
                if(RoundsP > data.bestScore){// check if the current round is greater than the best score
                    console.log("Round P: ",RoundsP);
                    data.bestScore = RoundsP; // if that's the case, update the best score
                    console.log("Best Scores: ",data.bestScore);
                    // if that's the case, update the database
                    mydb.updateData({username:username},data, function(err){
                        if(err){
                            return res.status(500).send("Internal server error");
                        }
                        return res.status(200).send("The username is updated in the DB");
                });
                }
                    RoundsP2 = 1;
            }
        }
    );
    }
    else{
        RoundsP2++;
        res.status(200).send("Its counting the rounds");
    }
    
   
});

// rout for highestscore
router.get('/highscores', function(req,res){
    // Find all the high scores from the users
    mydb.findAll(0,function (err, results){
        if(err){ 
            console.log(err);
            return res.status(500).send('Internal server error');
        }
        return res.status(200).json(results);
    });
    
});


module.exports = router;