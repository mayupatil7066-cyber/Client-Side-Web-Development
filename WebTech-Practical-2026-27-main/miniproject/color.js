// Select all buttons and change the page color when one is clicked.
document.querySelectorAll("button[data-color]").forEach(function (button) {
  button.addEventListener("click", function () {
    document.body.style.backgroundColor = button.dataset.color;
  });
});
