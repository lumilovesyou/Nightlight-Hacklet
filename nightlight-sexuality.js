javascript: (function () {
  /* Prompt user for new sexuality and auto-submit it */
  const customSexualityText = prompt("Input sexuality (max 100 characters):", sexuality.value || "none");

  /* Length of more than 100 causes a 504 */
  if (customSexualityText.length > 100) {
    alert(`Your sexuality is too long! (${customSexualityText.length} > 100)`);
    return;
  }

  /* the select field needs to have a custom option for this to work. the
     alternative is sending the request manually. */
  const sexualityOption = new Option("trans rights!", customSexualityText);
  document.getElementById("sexuality").add(sexualityOption);
  document.getElementById("sexuality").value = customSexualityText;

  document.getElementById("settingsForm").submit();
})();
