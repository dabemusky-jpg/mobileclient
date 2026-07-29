const devicePresets = {
  "iphone-15": { label: "iPhone 15", width: 393, height: 852, deviceScaleFactor: 3, mobile: true, frameColor: "#101828" },
  "iphone-se": { label: "iPhone SE", width: 375, height: 667, deviceScaleFactor: 2, mobile: true, frameColor: "#0f172a" },
  "pixel-8": { label: "Pixel 8", width: 412, height: 915, deviceScaleFactor: 3, mobile: true, frameColor: "#111827" },
  "galaxy-s24": { label: "Galaxy S24", width: 412, height: 915, deviceScaleFactor: 3, mobile: true, frameColor: "#1f2937" },
  "vivo-android": { label: "Vivo Android", width: 440, height: 920, deviceScaleFactor: 3, mobile: true, frameColor: "#111827" },
  "samsung-a-series": { label: "Samsung Galaxy A Series", width: 412, height: 915, deviceScaleFactor: 3, mobile: true, frameColor: "#0f172a" },
  "nokia-android": { label: "Nokia Android", width: 390, height: 844, deviceScaleFactor: 3, mobile: true, frameColor: "#0f172a" },
  "motorola-android": { label: "Motorola Android", width: 412, height: 915, deviceScaleFactor: 3, mobile: true, frameColor: "#111827" },
  "xiaomi-android": { label: "Xiaomi Android", width: 430, height: 915, deviceScaleFactor: 3, mobile: true, frameColor: "#111827" },
  "huawei-android": { label: "Huawei Android", width: 430, height: 920, deviceScaleFactor: 3, mobile: true, frameColor: "#0f172a" },
  "oppo-android": { label: "Oppo Android", width: 412, height: 915, deviceScaleFactor: 3, mobile: true, frameColor: "#111827" },
  "ipad-mini": { label: "iPad Mini", width: 768, height: 1024, deviceScaleFactor: 2, mobile: false, frameColor: "#0f172a" },
  "nexus-7": { label: "Nexus 7", width: 800, height: 1280, deviceScaleFactor: 2, mobile: true, frameColor: "#111827" },
  "oneplus-12": { label: "OnePlus 12", width: 450, height: 950, deviceScaleFactor: 3, mobile: true, frameColor: "#111827" }
};

const select = document.getElementById("deviceSelect");
const orientationSelect = document.getElementById("orientationSelect");
const applyButton = document.getElementById("applyButton");
const resetButton = document.getElementById("resetButton");
const statusMessage = document.getElementById("statusMessage");

function updateStatus(text) {
  if (statusMessage) {
    statusMessage.textContent = text;
  }
}

function getActiveTab() {
  return new Promise((resolve) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      resolve(tabs[0]);
    });
  });
}

async function openPreviewWindow(config, orientation) {
  const tab = await getActiveTab();

  if (!tab || !tab.url) {
    updateStatus("Open a normal webpage first, then apply a device preset.");
    return false;
  }

  const width = orientation === "landscape" ? config.height : config.width;
  const height = orientation === "landscape" ? config.width : config.height;
  const previewUrl = chrome.runtime.getURL(`preview.html?url=${encodeURIComponent(tab.url)}&width=${width}&height=${height}`);

  await chrome.windows.create({
    url: previewUrl,
    type: "popup",
    width: Math.max(width + 80, 480),
    height: Math.max(height + 80, 600),
    focused: true
  });

  updateStatus(`${config.label} ${orientation} preview opened.`);
  return true;
}

function initializePopup() {
  if (!select || !orientationSelect || !applyButton || !resetButton || !statusMessage) {
    console.error("Popup UI is missing one or more required elements.");
    return;
  }

  applyButton.addEventListener("click", async () => {
    const config = devicePresets[select.value];
    const orientation = orientationSelect.value;

    if (!config) {
      updateStatus("Choose a supported device preset.");
      return;
    }

    await chrome.storage.local.set({ mobileViewPreset: select.value, mobileViewOrientation: orientation });
    await openPreviewWindow(config, orientation);
  });

  resetButton.addEventListener("click", async () => {
    await chrome.storage.local.remove(["mobileViewPreset", "mobileViewOrientation"]);
    updateStatus("Mobile emulation reset.");
  });

  chrome.storage.local.get(["mobileViewPreset", "mobileViewOrientation"], (result) => {
    const savedPreset = result.mobileViewPreset || "iphone-15";
    const savedOrientation = result.mobileViewOrientation || "portrait";
    select.value = savedPreset;
    orientationSelect.value = savedOrientation;
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePopup);
} else {
  initializePopup();
}
