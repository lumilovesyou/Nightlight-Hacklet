javascript: (function () {
  /* Import JSZip Min */
  const jszip = document.createElement("script");
  jszip.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
  jszip.onload = async () => {
    let zip = new JSZip();
    let i = 0;
    /* Select all images and put in zip */
    for (const img of document.getElementsByTagName("img")) {
      i++;
      const response = await fetch(img.src);
      zip.file(`${i}-${img.src.split("/").at(-1)}`, await response.blob())
    }
    /* Download zip */
    generateAsync({ type: "blob" }).then(function (blob) {
      saveAs(blob, "images.zip");
    });
  };
  document.head.appendChild(jszip)
})();
