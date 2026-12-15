# Helpful Bookmarklets

## Mono

Combination of the all the below

```js
javascript:(async function(){let input=prompt("Select tool:\n1. Nightlight Pronouns\n2. About Empty\n3. Image Save");while(true){try{input=parseInt(input);if(input<4){break}else if(input==""){throw new Error()}}catch{};input=prompt("Select tool:\n1. Nightlight Pronouns\n2. About Empty\n3. Image Save","Invalid input!")};switch(input){case 1:one();break;case 2:two();break;case 3:three();break}function one(){const pronouns=prompt("Input pronouns (max 100 characters):",selectedPronouns.join("/")||"He/She/They");if(pronouns.length>100){alert(`Your pronouns are too long! (${pronouns.length } > 100)`);return}document.getElementById("pronounsValue").value=pronouns;document.getElementById("settingsForm").submit()}async function two(){let input=prompt("Enter a URL");let page=await fetch(`${!(input.includes("https://")||input.includes("http://"))?"https://":""}${ input }`,{"method":"GET"});const win=window.open();win.document.innerHTML=page.text();Object.assign(win.document.body.style,{backgroundColor:"white",margin:0})}function three(){const loadingScreen=document.createElement("div");Object.assign(loadingScreen,{id:"loadingScreen",innerText:"Loading..."});Object.assign(loadingScreen.style,{width:"100vw",height:"100vh",position:"fixed",backgroundColor:"#99BABFC2",color:"white",textAlign:"center",lineHeight:"100vh",zIndex:"99999",inset:0});document.body.append(loadingScreen);const jszip=document.createElement("script");jszip.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";jszip.onload=async()=>{let zip=new JSZip();let i=0;for(const img of[...document.getElementsByTagName("img")]){i+=1;const response=await fetch(img.src);zip.file(`${ i }-${img.src.split("/").at(-1).split("?")[0]}`,await response.blob())}zip.generateAsync({type:"base64"}).then(function(base64){window.location="data:application/zip;base64,"+base64});document.getElementById("loadingScreen").remove()};document.head.append(jszip)}})();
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
