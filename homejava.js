document.addEventListener("DOMContentLoaded", () => {
  const introVideo = document.getElementById("introVideo");
  const intro = document.getElementById("intro");
  const main = document.getElementById("main-content");

  // Function to show main content and trigger animation
  const showMainContent = () => {
    intro.style.display = "none";
    main.style.display = "block";
    document.body.style.overflow = "auto";

    // Delay slightly to allow rendering before animation
    setTimeout(() => {
      const elements = document.querySelectorAll(".animate-up");
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add("show");
        }, index * 300);
      });
    }, 100); // Small delay to prevent white flash
  };

  // Trigger when video ends
  introVideo.onended = showMainContent;

  // Fallback in case video doesn't end
  setTimeout(() => {
    if (intro.style.display !== "none") {
      showMainContent();
    }
  }, 8000); // 8 seconds fallback
});