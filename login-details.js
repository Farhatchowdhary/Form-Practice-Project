const loginPage = document.querySelector(".login-page");
const button = document.querySelector(".form-btn");
const learnButton = document.querySelector(".learn-more-button");

if (button) {
  button.addEventListener("click", () => {
    // open a new page when submit button is clicked
    window.open("login-details.html", "_blank");
  });
}

// open a new page after clicking a button
learnButton.addEventListener("click", (e) => {
  window.open("learn-more.html");
  e.preventDefault();
  // alert("Successful");
});
