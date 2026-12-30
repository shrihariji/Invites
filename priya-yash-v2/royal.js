// ROYAL EDITION: mirror-work chips (Sheesh Mahal) that catch the light on the gate and the countdown canopy
(() => {
  const put = (el, pts) => { if (!el) return; pts.forEach(([x, y], i) => { const m = document.createElement("i"); m.className = "mir"; m.setAttribute("aria-hidden", "true"); m.style.cssText = `left:${x}%;top:${y}%;--d:${(i * .61) % 3.4}s`; el.append(m); }); };
  put(document.querySelector("#count"), [[5, 6], [95, 6], [22, 3], [78, 3], [50, 2], [36, 5], [64, 5]]);
  put(document.querySelector("#open"), [[7, 22], [93, 22], [16, 12], [84, 12], [30, 6], [70, 6]]);
})();
