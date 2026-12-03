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
    inset: 0,
    backgroundColor: "#99BABFC2",
    textAlign: "center",
    lineHeight: "100vh"
  });
  document.body.append(loadingScreen);

  /* Import JSZip Min */
  console.log("A");
  const jszip = document.createElement("script");
  jszip.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
  jszip.onload = async () => {
    console.log("B");
    let zip = new JSZip();
    let i = 0;
    /* Select all images and put in zip */
    for (const img of document.getElementsByTagName("img")) {
      console.log("C");
      i++;
      const response = await fetch(img.src);
      zip.file(`${i}-${img.src.split("/").at(-1)}`, await response.blob())
    }
    /* Download zip and remove loading screen*/

    console.log("D");
    zip.generateAsync({ type: "base64" }).then(function (base64) {
      window.location = "data:application/zip;base64," + base64;
    });
    console.log("E");
    document.getElementById("loadingScreen").remove();
    console.log("F");
  };

  /* Start script */
  document.head.append(jszip);
})();
