const params = new URLSearchParams(window.location.search);
const source = params.get("url") || "about:blank";
const width = Number(params.get("width") || 393);
const height = Number(params.get("height") || 852);
const frame = document.getElementById("deviceFrame");
const iframe = document.getElementById("previewFrame");

frame.style.width = `${width}px`;
frame.style.height = `${height}px`;
iframe.src = source;
iframe.width = `${width}`;
iframe.height = `${height}`;
