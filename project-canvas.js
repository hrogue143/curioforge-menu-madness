"use strict";

// Each project paints in 720 × 390 document coordinates at either preview resolution.
const ProjectInk = {
  rect(c, x, y, w, h, color) {
    c.fillStyle = color; c.fillRect(x, y, w, h);
  },
  circle(c, x, y, r, color) {
    c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  },
  line(c, x1, y1, x2, y2, color, width = 1) {
    c.strokeStyle = color; c.lineWidth = width;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  },
  path(c, svgD, fill = null, stroke = null, width = 1) {
    const shape = new Path2D(svgD);
    if (fill) { c.fillStyle = fill; c.fill(shape); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(shape); }
  },
  text(c, value, x, y, size, color, weight = 600, family = "Arial", align = "left") {
    c.save();
    c.font = weight + " " + size + "px " + family; c.textAlign = align;
    c.fillStyle = color; c.fillText(value, x, y); c.restore();
  }
};
