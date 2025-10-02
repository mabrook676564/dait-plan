const languages = [
  "Hindi", "English", "Punjabi", "Bengali", "Assamese", "Odia",
  "Marathi", "Gujarati", "Tamil", "Telugu", "Kannada", "Malayalam"
];

const list = document.getElementById("language-list");

languages.forEach(lang => {
  const li = document.createElement("li");
  li.textContent = lang;
  list.appendChild(li);
});