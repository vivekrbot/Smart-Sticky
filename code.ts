figma.showUI(__html__, { width: 400, height: 260 });

function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16) / 255,
    g: parseInt(h.substring(2, 4), 16) / 255,
    b: parseInt(h.substring(4, 6), 16) / 255
  };
}
function getFormattedTimestamp(): string {
  return new Date().toLocaleString(undefined, {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

figma.ui.onmessage = async (msg) => {

  if (msg.type === "create-sticky") {

    // Load fonts
await figma.loadFontAsync({ family: "Inter", style: "Bold" });
await figma.loadFontAsync({ family: "Inter", style: "Regular" });

// Frame
const frame = figma.createFrame();
frame.resize(450, 1);
frame.cornerRadius = 12;
frame.layoutMode = "VERTICAL";
frame.paddingTop = 16;
frame.paddingBottom = 16;
frame.paddingLeft = 16;
frame.paddingRight = 16;
frame.itemSpacing = 14;
frame.name = "Sticky Note";

frame.fills = [{
  type: "SOLID",
  color: hexToRgb(msg.color || "#FFF59D")
}];

frame.effects = [
  {
    type: "DROP_SHADOW",
    color: { r: 0, g: 0, b: 0, a: 0.25 }, 
    offset: { x: 0, y: 4 },            
    radius: 4,                          
    spread: 0,
    visible: true,
    blendMode: "NORMAL"
  }
];

//Title
const title = figma.createText();
title.characters = "Sticky Note";
title.fontName = { family: "Inter", style: "Bold" };
title.fontSize = 16;
title.lineHeight = { value: 24, unit: "PIXELS" };
title.textAutoResize = "HEIGHT";
title.layoutAlign = "STRETCH";
title.layoutPositioning = "AUTO";

// Body
const body = figma.createText();
body.characters = "Write your note here...";
body.fontName = { family: "Inter", style: "Regular" };
body.fontSize = 13;
body.resize(frame.width, 44);
body.lineHeight = { value: 18, unit: "PIXELS" };
body.textAutoResize = "HEIGHT";
body.layoutAlign = "STRETCH";
body.layoutPositioning = "AUTO";

//Footer
const authorName = figma.currentUser?.name || "Guest";
const timestamp = getFormattedTimestamp();

const footer = figma.createText();
footer.characters = `${authorName} • ${timestamp}`;
footer.fontName = { family: "Inter", style: "Regular" };
footer.fontSize = 10;
footer.opacity = 0.45;
footer.textAutoResize = "HEIGHT";
footer.layoutAlign = "STRETCH";
footer.layoutPositioning = "AUTO";
footer.name = "Meta / Author & Time";
footer.locked = true;


// Assemble
frame.appendChild(title);
frame.appendChild(body);
frame.appendChild(footer);

frame.setPluginData("author", authorName);
frame.setPluginData("createdAt", new Date().toISOString());

figma.currentPage.appendChild(frame);
figma.viewport.scrollAndZoomIntoView([frame]);
  }
};

//Test comment