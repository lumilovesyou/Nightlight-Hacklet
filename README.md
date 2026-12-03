# Helpful Bookmarklets

## Nightlight Pronouns

Allows you to freely set your pronouns on [nightlightapp.net](https://nightlightapp.net/).

```js
javascript:(function(){document.getElementById("pronounsValue").value=prompt("Input pronouns:",selectedPronouns.join("/")||"He/She/They"),document.getElementById("settingsForm").submit()})();
```

## Image Saver

Saves all traditional images on a page as a ZIP file.

```js
javascript:(function(){const e=document.createElement("div");Object.assign(e,{id:"loadingScreen",innerText:"Loading..."}),Object.assign(e.style,{width:"100vw",height:"100vh",position:"fixed",backgroundColor:"#99BABFC2",color:"white",textAlign:"center",lineHeight:"100vh",zIndex:"99999",inset:0}),document.body.append(e);const t=document.createElement("script");t.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",t.onload=async()=>{let e=new JSZip,t=0;for(const n of[...document.getElementsByTagName("img")]){t+=1;const i=await fetch(n.src);e.file(`${t}-${n.src.split("/").at(-1).split("?")[0]}`,await i.blob())}e.generateAsync({type:"base64"}).then(function(e){window.location="data:application/zip;base64,"+e}),document.getElementById("loadingScreen").remove()},document.head.append(t)})();
```

# About Empty

Opens an about:empty window containing the entered URL

```js
javascript: (function () {let t=prompt("Enter a URL");const e=window.open();e.document.body.innerHTML=`<iframe src="${t.includes("https://")||t.includes("http://")?"":"https://"}${t}${"/"!=t.slice(-1)?"/":""}" style='width: 100%; height: 100%'></iframe>`,Object.assign(e.document.body.style,{backgroundColor:"white",margin:0})})();
```
