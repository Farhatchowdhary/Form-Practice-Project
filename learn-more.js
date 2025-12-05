const learnButton = document.querySelector(".learn-more-button");

if (learnButton) {
  learnButton.addEventListener("click", () => {
    window.open("learn-more.html", "_blank");
    // alert("Successful");
  });
}
