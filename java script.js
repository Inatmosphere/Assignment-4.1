const movieInput = document.getElementById("movieInput"); // Get input from the HTML using id="movieInput"
const addButton = document.getElementById("addButton"); // Get input from the HTML using id="addButton"
const displayButton = document.getElementById("displayButton"); // Get input from the HTML using id="displayButton"
const resetButton = document.getElementById("resetButton"); // Get input from the HTML using id="resetButton"
const movieList = document.getElementById("movieList"); // Get input from the HTML using id="movieList"

let movies = []; // Create empty array

function addMovie() { // Function runs when the user clicks the Add Movie button
  const movieTitle = movieInput.value.trim();

  if (movieTitle === "") {  // Checks whether the input box is empty
    alert("Please enter a movie title.");
    return;
  }

  movies.push(movieTitle);  // Adds the entered movie title
  movieInput.value = "";    // Clears the input
  movieInput.focus();   // Places the typing cursor back

  alert(movieTitle + " was added to the list.");
}

function displayMovies() {  // Function runs when the user clicks Display List button
  movieList.innerHTML = "";

  if (movies.length === 0) {  // Shows a message when no movie title if no input
    movieList.textContent = "No movies have been added yet.";
    return;
  }

  const list = document.createElement("ol");  // Creates an ordered list

  for (let i = 0; i < movies.length; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = movies[i];
    list.appendChild(listItem);
  }
  movieList.appendChild(list);   // Adds the completed list item
}


function resetList() {  // Function when the user clicks Reset List button
  movies = [];
  movieInput.value = "";
  movieList.textContent = "Your movie list will appear here.";
  movieInput.focus();
}

addButton.addEventListener("click", addMovie);  // Runs the addMovie function
displayButton.addEventListener("click", displayMovies); // Runs the displayMovies function
resetButton.addEventListener("click", resetList); // Runs the resetList function

movieInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {   // If Enter key is presses add movie
    addMovie();
  }
});