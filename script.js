const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// Event listener for the "Sign Up" button in the overlay
signUpButton.addEventListener('click', () => {
    // Add the class to start the sliding animation
	container.classList.add("right-panel-active");
});

// Event listener for the "Sign In" button in the overlay
signInButton.addEventListener('click', () => {
    // Remove the class to reverse the sliding animation
	container.classList.remove("right-panel-active");
});