/////////////////////////////////////////////////////////////////////////////////
//Author: Joel Forero Mejia
//Purpose: Server that will handle the request 
/////////////////////////////////////////////////////////////////////////////////
//Server.js
// include express module
var express= require('express');
// include express cors,routes,io,and bodyParser module
const cors =require('cors');
var routes = require('./routes.js');

const io = require("socket.io")(http, {cors: {origin: "*", methods: ["GET", "POST"]}});
const app = express();
var http = require('http').Server(app);
const port = 3000;
const bodyParser = require('body-parser');


// Apply cors to allow cross origin access
app.use(bodyParser.urlencoded({ extended: false }));

app.use(bodyParser.json());

//Apply CORS to allow cross origin access
app.use(cors());

// use routes module for /
app.use('/',routes);
// Web socket listiner
var users = 0;
io.on("connection",function(socket){
    users++;
    // broadcast the number of users that are connected
    io.sockets.emit("broadcast", {description: users + " users connected"});
    // listen broadcast the opposing moves of the players to update the mini board
    socket.on("playermoves",function(data){  
        console.log("PLayer move data: ",data)
        socket.broadcast.emit("playermoves",data);
    });
    // disconnect the user.
    socket.on("Disconnect",function(){
        users--;
        io.sockets.emit("broadcast", {description: users + " users connected"});
    });
});



// listiner for the server
http.listen(port, () => {console.log(`Server is running on 127.0.0.1:3000` )});

