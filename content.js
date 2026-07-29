const MOBILE_VIEW_STYLE_ID = "mobile-view-emulation-style";
const MOBILE_VIEW_FRAME_ID = "mobile-view-emulation-frame";
const LISTENER_FLAG = "__mobileViewEmulationListenerRegistered";

if (window[LISTENER_FLAG]) {
  console.log("Mobile preview listener already registered.");
}

function removeEmulation() {
  const styleElement = document.getElementById(MOBILE_VIEW_STYLE_ID);
  if (styleElement) {
    styleElement.remove();
  }

  const frameElement = document.getElementById(MOBILE_VIEW_FRAME_ID);
  if (frameElement) {
    frameElement.remove();
  }

  document.documentElement.style.background = "";
  document.body.style.width = "";
  document.body.style.maxWidth = "";
  document.body.style.margin = "";
  document.body.style.padding = "";
  document.body.style.background = "";
  document.body.style.transform = "";
  document.body.style.transformOrigin = "";
  document.body.style.overflowX = "";
  document.body.style.overflowY = "";
  document.body.style.minHeight = "";
  document.body.style.position = "";
}

function applyEmulation(config) {
  const orientation = config.orientation === "landscape" ? "landscape" : "portrait";
  const frameWidth = orientation === "landscape" ? config.height : config.width;
  const frameHeight = orientation === "landscape" ? config.width : config.height;
  const fitScale = config.scale;

  const frameElement = document.createElement("div");
  frameElement.id = MOBILE_VIEW_FRAME_ID;
  frameElement.style.position = "fixed";
  frameElement.style.top = "0";
  frameElement.style.left = "0";
  frameElement.style.right = "0";
  frameElement.style.bottom = "0";
  frameElement.style.pointerEvents = "none";
  frameElement.style.display = "flex";
  frameElement.style.alignItems = "flex-start";
  frameElement.style.justifyContent = "center";
  frameElement.style.padding = "24px 0";
  frameElement.style.background = "linear-gradient(180deg, rgba(15, 23, 42, 0.45), rgba(15, 23, 42, 0.75))";
  frameElement.style.zIndex = "2147483646";
  frameElement.innerHTML = `
    <div style="
      width: ${frameWidth}px;
      height: ${frameHeight}px;
      border-radius: 32px;
      background: ${config.frameColor};
      box-shadow: 0 24px 80px rgba(0,0,0,0.35);
      position: relative;
      border: 4px solid rgba(255,255,255,0.12);
    ">
      <div style="
        position: absolute;
        top: 8px;
        left: 50%;
        transform: translateX(-50%);
        width: 120px;
        height: 24px;
        border-radius: 999px;
        background: rgba(0,0,0,0.55);
      "></div>
    </div>
  `;

  document.documentElement.appendChild(frameElement);

  const styleElement = document.createElement("style");
  styleElement.id = MOBILE_VIEW_STYLE_ID;
  styleElement.textContent = `
    html {
      overflow-x: auto !important;
      background: ${config.background} !important;
    }

    body {
      width: ${frameWidth}px !important;
      max-width: ${frameWidth}px !important;
      margin: 0 auto !important;
      padding: 0 !important;
      transform: scale(${fitScale}) !important;
      transform-origin: top center !important;
      min-height: ${frameHeight}px !important;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      border-radius: 28px;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.2);
      position: relative !important;
      background: ${config.background} !important;
    }
  `;

  document.head.appendChild(styleElement);
}

if (!window[LISTENER_FLAG]) {
  window[LISTENER_FLAG] = true;

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === "mobile-view-enable") {
      removeEmulation();
      applyEmulation(message.config);
      sendResponse({ success: true });
      return true;
    }

    if (message.type === "mobile-view-disable") {
      removeEmulation();
      sendResponse({ success: true });
      return true;
    }

    return false;
  });
}
