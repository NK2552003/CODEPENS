const cards = document.querySelectorAll("[data-card]");
const canvases = document.querySelectorAll("[data-canvas]");
const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settingsPanel");
const colorOptions = document.querySelectorAll(".color-option");

let globalMouseX = window.innerWidth / 2;
let globalMouseY = window.innerHeight / 2;
let lastMouseX = globalMouseX;
let lastMouseY = globalMouseY;
let mouseVelocity = 0;

settingsBtn.addEventListener("click", () => {
  settingsPanel.classList.toggle("active");
});

document.addEventListener("click", (e) => {
  if (!settingsBtn.contains(e.target) && !settingsPanel.contains(e.target)) {
    settingsPanel.classList.remove("active");
  }
});

colorOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const color = option.dataset.color;
    const secondary = option.dataset.secondary;
    document.documentElement.style.setProperty(
      "--electric-border-color",
      color
    );
    document.documentElement.style.setProperty(
      "--electric-border-secondary",
      secondary
    );
    canvases.forEach((canvas, i) => {
      cardData[i].color = color;
      cardData[i].secondaryColor = secondary;
    });
  });
});

const cardData = [];

cards.forEach((card, index) => {
  const canvas = canvases[index];
  const ctx = canvas.getContext("2d");
  const rect = card.getBoundingClientRect();

  canvas.width = rect.width + 60;
  canvas.height = rect.height + 60;

  const data = {
    canvas,
    ctx,
    card,
    mouseX: canvas.width / 2,
    mouseY: canvas.height / 2,
    targetMouseX: canvas.width / 2,
    targetMouseY: canvas.height / 2,
    isNearBorder: false,
    borderPoints: [],
    color: getComputedStyle(document.documentElement)
      .getPropertyValue("--electric-border-color")
      .trim(),
    secondaryColor: getComputedStyle(document.documentElement)
      .getPropertyValue("--electric-border-secondary")
      .trim(),
    velocityBoost: 1,
    gradientOffset: 0
  };

  const numPoints = 120;
  const radius = 24;
  const borderWidth = rect.width;
  const borderHeight = rect.height;
  const offsetX = 30;
  const offsetY = 30;

  function getPointOnRoundedRect(t, w, h, r) {
    const perimeterTop = w - r * 2;
    const perimeterRight = h - r * 2;
    const perimeterBottom = w - r * 2;
    const perimeterLeft = h - r * 2;
    const arcLength = (Math.PI * r) / 2;
    const totalPerimeter =
      perimeterTop +
      perimeterRight +
      perimeterBottom +
      perimeterLeft +
      Math.PI * 2 * r;

    let distance = t * totalPerimeter;

    if (distance < perimeterTop) {
      return { x: r + distance, y: 0 };
    }
    distance -= perimeterTop;

    if (distance < arcLength) {
      const angle = -Math.PI / 2 + (distance / arcLength) * (Math.PI / 2);
      return { x: w - r + Math.cos(angle) * r, y: r + Math.sin(angle) * r };
    }
    distance -= arcLength;

    if (distance < perimeterRight) {
      return { x: w, y: r + distance };
    }
    distance -= perimeterRight;

    if (distance < arcLength) {
      const angle = 0 + (distance / arcLength) * (Math.PI / 2);
      return { x: w - r + Math.cos(angle) * r, y: h - r + Math.sin(angle) * r };
    }
    distance -= arcLength;

    if (distance < perimeterBottom) {
      return { x: w - r - distance, y: h };
    }
    distance -= perimeterBottom;

    if (distance < arcLength) {
      const angle = Math.PI / 2 + (distance / arcLength) * (Math.PI / 2);
      return { x: r + Math.cos(angle) * r, y: h - r + Math.sin(angle) * r };
    }
    distance -= arcLength;

    if (distance < perimeterLeft) {
      return { x: 0, y: h - r - distance };
    }
    distance -= perimeterLeft;

    const angle = Math.PI + (distance / arcLength) * (Math.PI / 2);
    return { x: r + Math.cos(angle) * r, y: r + Math.sin(angle) * r };
  }

  for (let i = 0; i < numPoints; i++) {
    const t = i / numPoints;
    const point = getPointOnRoundedRect(t, borderWidth, borderHeight, radius);
    data.borderPoints.push({
      x: point.x + offsetX,
      y: point.y + offsetY,
      originalX: point.x + offsetX,
      originalY: point.y + offsetY,
      vx: 0,
      vy: 0
    });
  }

  cardData.push(data);
});

function updateMousePosition(data) {
  const smoothing = 0.12;
  data.mouseX += (data.targetMouseX - data.mouseX) * smoothing;
  data.mouseY += (data.targetMouseY - data.mouseY) * smoothing;
}

function updateBorderPoints(data) {
  const influenceRadius = 100;
  const baseDisplacement = 30;
  const maxDisplacement = baseDisplacement * Math.min(data.velocityBoost, 2);
  const elasticity = 0.1;
  const damping = 0.82;

  data.borderPoints.forEach((point) => {
    const dx = data.mouseX - point.x;
    const dy = data.mouseY - point.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (data.isNearBorder && distance < influenceRadius) {
      const influence = 1 - distance / influenceRadius;
      const force = influence * influence * maxDisplacement;

      const centerX = data.canvas.width / 2;
      const centerY = data.canvas.height / 2;
      const toCenterDx = centerX - point.originalX;
      const toCenterDy = centerY - point.originalY;
      const toCenterDist = Math.sqrt(
        toCenterDx * toCenterDx + toCenterDy * toCenterDy
      );

      const outwardX = -toCenterDx / toCenterDist;
      const outwardY = -toCenterDy / toCenterDist;

      point.vx += outwardX * force * elasticity;
      point.vy += outwardY * force * elasticity;
    }

    const springX = (point.originalX - point.x) * elasticity;
    const springY = (point.originalY - point.y) * elasticity;

    point.vx += springX;
    point.vy += springY;
    point.vx *= damping;
    point.vy *= damping;

    point.x += point.vx;
    point.y += point.vy;
  });

  data.velocityBoost *= 0.95;
}

function drawBorder(data) {
  data.ctx.clearRect(0, 0, data.canvas.width, data.canvas.height);

  data.ctx.beginPath();
  data.ctx.moveTo(data.borderPoints[0].x, data.borderPoints[0].y);

  for (let i = 0; i < data.borderPoints.length; i++) {
    const current = data.borderPoints[i];
    const next = data.borderPoints[(i + 1) % data.borderPoints.length];
    const nextNext = data.borderPoints[(i + 2) % data.borderPoints.length];

    const cp1x = current.x + (next.x - current.x) * 0.5;
    const cp1y = current.y + (next.y - current.y) * 0.5;
    const cp2x = next.x - (nextNext.x - current.x) * 0.16;
    const cp2y = next.y - (nextNext.y - current.y) * 0.16;

    data.ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, next.x, next.y);
  }

  data.ctx.closePath();

  // Create gradient along the path
  data.gradientOffset += 0.5;
  const totalLength = data.borderPoints.length;
  const gradient = data.ctx.createLinearGradient(
    0,
    0,
    data.canvas.width,
    data.canvas.height
  );

  // Animate gradient
  const offset = (data.gradientOffset % 100) / 100;
  gradient.addColorStop(0, data.color);
  gradient.addColorStop(0.5, data.secondaryColor);
  gradient.addColorStop(1, data.color);

  data.ctx.strokeStyle = gradient;
  data.ctx.lineWidth = 2;
  data.ctx.stroke();
}

function animate() {
  cardData.forEach((data) => {
    updateMousePosition(data);
    updateBorderPoints(data);
    drawBorder(data);
  });
  requestAnimationFrame(animate);
}

animate();

document.addEventListener("mousemove", (e) => {
  globalMouseX = e.clientX;
  globalMouseY = e.clientY;

  const dx = globalMouseX - lastMouseX;
  const dy = globalMouseY - lastMouseY;
  const velocity = Math.sqrt(dx * dx + dy * dy);
  mouseVelocity = velocity;

  lastMouseX = globalMouseX;
  lastMouseY = globalMouseY;

  cardData.forEach((data) => {
    const rect = data.card.getBoundingClientRect();
    data.targetMouseX = e.clientX - rect.left + 30;
    data.targetMouseY = e.clientY - rect.top + 30;

    const distanceFromEdge = Math.min(
      e.clientX - rect.left,
      e.clientY - rect.top,
      rect.right - e.clientX,
      rect.bottom - e.clientY
    );

    const distanceFromCard = Math.max(
      0,
      Math.max(
        rect.left - e.clientX,
        e.clientX - rect.right,
        rect.top - e.clientY,
        e.clientY - rect.bottom
      )
    );

    data.isNearBorder =
      distanceFromCard < 80 && (distanceFromEdge < 80 || distanceFromCard > 0);

    if (mouseVelocity > 10) {
      data.velocityBoost = 1 + mouseVelocity / 50;
    }
  });
});

let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    location.reload();
  }, 250);
});
