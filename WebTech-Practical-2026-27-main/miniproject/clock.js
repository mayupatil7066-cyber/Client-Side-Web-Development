function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
}
updateClock(); // Show the time immediately.
setInterval(updateClock, 1000); // Update once every second.
