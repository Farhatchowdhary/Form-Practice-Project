const inputName = document.getElementById("input-name");
const inputLastName = document.getElementById("input-last-name");
const inputAge = document.getElementById("input-age");
const button = document.querySelector(".form-btn");

if (button) {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const nameText = inputName.value;
    const lastNameText = inputLastName.value;
    const ageText = inputAge.value;

    let isValid = true;
// input form data
    if (nameText === "" || nameText.length < 2) {
      console.log("First name invalid");
      isValid = false;
    }

    if (lastNameText === "" || lastNameText.length < 2) {
      console.log("Last name invalid");
      isValid = false;
    }

    if (ageText === "" || ageText.length < 2) {
      console.log("Age is invalid");
      isValid = false;
    }
    if (isValid) {
      window.open("login-details.html", "_blank");
    } else {
      alert("Fix the errors");
    }
  });
}
