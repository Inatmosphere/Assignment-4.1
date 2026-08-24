const playerForm = document.getElementById("playerForm");// Find form in the HTML using id="playerForm".
const gameOutput = document.getElementById("gameOutput");// Find form in the HTML using id="gameOutput".

playerForm.addEventListener("submit", function (event) {    // Wait for the user to click "Start Game"
    event.preventDefault();  // Stop form from refreshing the webpage after submission

    const username = document.getElementById("username").value.trim();// Gets name entered by the player.
    const weapon = document.getElementById("weapon").value.trim(); // Gets the weapon entered by the player.
    const health = document.getElementById("health").value; // Gets the point total number entered by the player.
    const points = document.getElementById("points").value; // Gets the point total number entered by the player.


    gameOutput.value =   // ${variable} inserts the value stored in that variable into the text.
        `User Name\n${username}\n\n` +
        `Weapons\n${weapon}\n\n` +
        `Health / Damage\n${health}\n\n` +
        `Point Total\n${points}`;
});