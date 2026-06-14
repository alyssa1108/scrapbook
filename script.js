function openBook() {
  document.getElementById("cover").classList.add("hidden");
  document.getElementById("passwordPage").classList.remove("hidden");
}

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const correctPassword = "joashlove"; // change this to your chosen password

  if (input === correctPassword) {
    document.getElementById("passwordPage").classList.add("hidden");
    document.getElementById("scrapbook").classList.remove("hidden");

    // Add a smooth reveal effect
    document.getElementById("scrapbook").style.opacity = 0;
    setTimeout(() => {
      document.getElementById("scrapbook").style.transition = "opacity 1.5s ease";
      document.getElementById("scrapbook").style.opacity = 1;
    }, 100);
  } else {
    alert("Incorrect password, try again!");
  }
}
