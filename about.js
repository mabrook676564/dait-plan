// Animate About Section when shown
const aboutSection = document.getElementById("about");
if (aboutSection) {
  setTimeout(() => {
    aboutSection.classList.add("show");
  }, 1500); // Delay to sync with other animations
}