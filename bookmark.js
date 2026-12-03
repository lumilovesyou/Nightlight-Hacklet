javascript: (function () {
  /* Get current pronouns */
  openSettings();
  pronouns = [];
  const pronounsContainer = document.getElementById("pronouns-bucket");
  [...document.getElementById("pronouns-bucket").children].forEach((item) => {pronouns.push(item.textContent)});
  document.getElementById("settings-div").style.display = "none";

  /* Prompt user for new pronouns */
  const userInput = prompt("Input pronouns:", pronouns.join("/") || "He/She/They");

  /* Update pronouns */
  openSettings();
  pronounsContainer.innerHTML = "";
  userInput.split("/").forEach((item) => { let pronoun = document.createElement("span"); pronoun.textContent = item; pronounsContainer.appendChild(pronoun); });
  onSettingsChange();

  document.body.style.backgroundColor = 'lightblue';
})();
