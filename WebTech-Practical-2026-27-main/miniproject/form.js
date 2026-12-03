const form = document.getElementById("studentForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop the page from refreshing.
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    message.textContent = "Please fill in all fields.";
  } else if (password.length < 6) {
    message.textContent = "Password must contain at least 6 characters.";
  } else {
    message.textContent = "Registration form submitted successfully!";
    form.reset();
  }
});
