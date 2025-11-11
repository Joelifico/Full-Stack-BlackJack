/////////////////////////////////////////////////////////////////////////////////
//Author: Nnamdi Nwanze
//Purpose: Controls the bidirectional sockets of the battleship game
/////////////////////////////////////////////////////////////////////////////////
//mySocket.js
var myURL = "http://127.0.0.1:3000";
var socket = io(myURL, {secure: true});// connect to socket
$.ajax({
    url: myURL,
    type: 'GET',
    success: function (data) {
        socket.emit('emit_from_here');
    }
});
// add unique event listener for the socket

//broadcast each time  a player
socket.on('broadcast', function (data) {
    console.log("Broadcast: ",data);
});

// Listen for updates to the mini board
socket.on("updateMiniBoard", function(data) {
    console.log("Update mini board received:", data);
    // Update the mini board with the received data
    updateMiniBoard(data);
});

// Function to send player move to the server
// I tried to use this function to send the player moves to the server but I couldn't get it to work
// for some reason it throws an error saying that the socket is not initialized
function sendPlayerMove(moveData) {
    socket.emit("playermoves", moveData);
}
// Function to update the mini board
function updateMiniBoard(data) {
    const miniBoard = document.getElementById('POV2player'); //  get the miniboard from the gameplay.html
    const moveElement = document.createElement('div'); // it will create the div element that will be used to display the player and the move
    moveElement.textContent = `Player: ${data.player}, Move: ${data.move}`;
    miniBoard.appendChild(moveElement);// it will append the div created to the miniboard
    //I couldn't figure out how to  actually display the miniboard, I tried to use the example but I couldn't get it to work
}

