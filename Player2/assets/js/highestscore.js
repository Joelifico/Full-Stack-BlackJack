// Joel Forero mejia
// Highestscore.js
// fetches the high scores from the server and displays them in the table.
document.addEventListener('DOMContentLoaded', function() {
    fetchHighScores();
});

function fetchHighScores() {
    var url = "http://127.0.0.1:3000/highscores";
    const FetchParams ={
                method: 'GET',
                mode: 'cors',
                referrerPolicy: 'origin',
                cache: 'no-store'
    };
    fetch(url, FetchParams)
        .then(response =>{
            return response.json();
        })
        .then(data => {
            console.log(data);
            const table = document.getElementById("Highest_scores");
            //table.innerHTML = ''; // Clear existing rows
            data.forEach(score => {
                const row = table.insertRow();
                const nameCell = row.insertCell(0);
                const scoreCell = row.insertCell(1);
                nameCell.textContent = score.username;
                scoreCell.textContent = score.bestScore;
            });
        })
        .catch(error => console.error('Error fetching high scores:', error));
}