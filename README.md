# Helpful Hacklets

## Nightlight Pronouns

Allows you to freely set your pronouns on [nightlightapp.net](https://nightlightapp.net/).

```js
javascript:(function(){document.getElementById("pronounsValue").value=prompt("Input pronouns:",selectedPronouns.join("/")||"He/She/They");document.getElementById("settingsForm").submit()})();
```

## Image Saver

Saves all traditional images on a page as a ZIP file.

```js
javascript:(function(){const loadingScreen=document.createElement("div");Object.assign(loadingScreen,{id:"loadingScreen",innerText:"Loading..."});Object.assign(loadingScreen.style,{width:"100vw",height:"100vh",position:"fixed",backgroundColor:"#99BABFC2",color:"white",textAlign:"center",lineHeight:"100vh",zIndex:"99999",inset:0});document.body.append(loadingScreen);const jszip=document.createElement("script");jszip.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";jszip.onload=async()=>{let zip=new JSZip();let i=0;for(const img of[...document.getElementsByTagName("img")]){i+=1;const response=await fetch(img.src);zip.file(`${ i }-${img.src.split("/").at(-1).split("?")[0]}`,await response.blob())}zip.generateAsync({type:"base64"}).then(function(base64){window.location="data:application/zip;base64,"+base64});document.getElementById("loadingScreen").remove()};document.head.append(jszip)})();
```
