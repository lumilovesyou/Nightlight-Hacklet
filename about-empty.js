javascript: (function () {
  let input = prompt("Enter a URL");
  const win = window.open();
  win.document.body.innerHTML = `<iframe src="${!(input.includes("https://") || input.includes("http://")) ? "https://" : ""}${input}${input.slice(-1) != "/" ? "/" : ""}" style='width: 100%; height: 100%'></iframe>`;
  Object.assign(win.document.body.style, {
    backgroundColor: "white",
    margin: 0
  })
})();
