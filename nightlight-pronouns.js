javascript: (function () {
  /* Prompt user for new pronouns and auto-submit them */
  const pronouns = prompt("Input pronouns (max 100 characters):", selectedPronouns.join("/") || "He/She/They");

  /* Length of more than 100 causes a 504 */
  if (pronouns.length > 100) {
    alert(`Your pronouns are too long! (${pronouns.length} > 100)`);
    return;
  }

  document.getElementById("pronounsValue").value = pronouns;
  document.getElementById("settingsForm").submit();
})();
