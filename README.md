# Helpful Bookmarklets

## Mono

Combination of the all the below

```js
javascript:(function(){let input=prompt("Select tool:\n1. Nightlight Pronouns\n2. About Empty\n3. Image Save");for(;;){try{if(input=parseInt(input),input<4)break;if(""==input)throw new Error}catch{}input=prompt("Select tool:\n1. Nightlight Pronouns\n2. About Empty\n3. Image Save","Invalid input!")}switch(input){case 1:one();break;case 2:two();break;case 3:three()}function one(){document.getElementById("pronounsValue").value=prompt("Input pronouns:",selectedPronouns.join("/")||"He/She/They"),document.getElementById("settingsForm").submit()}async function two(){let t=prompt("Enter a URL"),e=await fetch(`${t.includes("https://")||t.includes("http://")?"":"https://"}${t}`,{method:"GET"});const n=window.open();n.document.innerHTML=e.text(),Object.assign(n.document.body.style,{backgroundColor:"white",margin:0})}function three(){const t=document.createElement("div");Object.assign(t,{id:"loadingScreen",innerText:"Loading..."}),Object.assign(t.style,{width:"100vw",height:"100vh",position:"fixed",backgroundColor:"#99BABFC2",color:"white",textAlign:"center",lineHeight:"100vh",zIndex:"99999",inset:0}),document.body.append(t);const e=document.createElement("script");e.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",e.onload=async()=>{let t=new JSZip,e=0;for(const n of[...document.getElementsByTagName("img")]){e++;const o=await fetch(n.src);t.file(`${e}-${n.src.split("/").at(-1).split("?")[0]}`,await o.blob())}t.generateAsync({type:"base64"}).then(function(t){window.location="data:application/zip;base64,"+t}),document.getElementById("loadingScreen").remove()},document.head.append(e)}})();
```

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
