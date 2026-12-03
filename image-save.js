javascript: (function () {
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
})();
