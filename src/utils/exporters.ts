export const downloadJSON = (data: unknown, name = "model.json") => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
};

export const savePNG = (canvas: HTMLCanvasElement, name = "scene.png") => {
  const a = Object.assign(document.createElement("a"), { href: canvas.toDataURL("image/png"), download: name });
  document.body.appendChild(a); a.click(); a.remove();
};
