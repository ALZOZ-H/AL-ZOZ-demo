function login() {
  alert("Demo login! (Firebase not connected yet)");
}

document.addEventListener("DOMContentLoaded", () => {
  const isAdmin = true; // set false to test normal user view
  const adminButtons = document.querySelectorAll(".admin-only");
  adminButtons.forEach(btn => {
    btn.style.display = isAdmin ? "block" : "none";
  });
});
