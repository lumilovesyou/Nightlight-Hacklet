javascript: (function () {
  /* Prompt user for new pronouns and auto-submit them */
  document.getElementById("pronounsValue").value = prompt("Input pronouns:", selectedPronouns.join("/") || "He/She/They");
  document.getElementById('settingsForm').submit();
})();
