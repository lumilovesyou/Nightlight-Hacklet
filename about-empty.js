javascript: (async function () {
  let input = prompt("Enter a URL");
  let page = await fetch(`${!(input.includes("https://") || input.includes("http://")) ? "https://" : ""}${input}`, {
      "method": "GET"
  });
  const win = window.open();
  win.document.innerHTML = page.text();
  Object.assign(win.document.body.style, {
    backgroundColor: "white",
    margin: 0
  })
})();
