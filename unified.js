javascript: (async function () {
  let input = prompt("Select tool:\n1. Nightlight Pronouns\n2. About Empty\n3. Image Save");
  while (true) {
    try {
      input = parseInt(input);
      if (input < 4) {
        break;
      } else if (input == "") {
        throw new Error();
      };
    } catch {};
    input = prompt("Select tool:\n1. Nightlight Pronouns\n2. About Empty\n3. Image Save", "Invalid input!");
  };
  switch (input) {
    case 1:
      one();
      break;
    case 2:
      two();
      break;
    case 3:
      three();
      break;
  }

    function one() {
      /* Prompt user for new pronouns and auto-submit them */
      document.getElementById("pronounsValue").value = prompt("Input pronouns:", selectedPronouns.join("/") || "He/She/They");
      document.getElementById("settingsForm").submit();
    }

    async function two() {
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
    }

    function three() {
      /* Create loading screen */
      const loadingScreen = document.createElement("div");
      Object.assign(loadingScreen, {
        id: "loadingScreen",
        innerText: "Loading..."
      });
      Object.assign(loadingScreen.style, {
        width: "100vw",
        height: "100vh",
        position: "fixed",
        backgroundColor: "#99BABFC2",
        color: "white",
        textAlign: "center",
        lineHeight: "100vh",
        zIndex: "99999",
        inset: 0
      });
      document.body.append(loadingScreen);

      /* Import JSZip Min */
      const jszip = document.createElement("script");
      jszip.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
      jszip.onload = async () => {
        let zip = new JSZip();
        let i = 0;
        /* Select all images and put in zip */
        for (const img of [...document.getElementsByTagName("img")]) {
          i++;
          const response = await fetch(img.src);
          zip.file(`${i}-${img.src.split("/").at(-1).split("?")[0]}`, await response.blob())
        }
        /* Download zip and remove loading screen*/
        zip.generateAsync({ type: "base64" }).then(function (base64) {
          window.location = "data:application/zip;base64," + base64;
        });
        document.getElementById("loadingScreen").remove();
      };

      /* Start script */
      document.head.append(jszip);
    }
})();
