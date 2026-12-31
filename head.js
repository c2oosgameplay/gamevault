const root = document.currentScript.getAttribute("src").replace("head.js", "");

document.write(`
  <link rel="icon" type="image/png" href="${root}favicon.png">
  <link rel="stylesheet" href="${root}style.css">
`);
