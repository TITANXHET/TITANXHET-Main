// Orthographic projection of a rotating bundle of closed curves.
// Geometry is sampled once per shape, then only the view changes each frame.
const tau = Math.PI * 2;
const { cos, sin } = Math;
export function sculpture(mode) {
  const strands = 96,
    steps = 192;
  return Array.from({ length: strands }, (_, line) => {
    const a = (line * tau) / strands;
    const points = new Float32Array(steps * 3);
    for (let j = 0; j < steps; j++) {
      const t = (tau * j) / steps;
      let x, y, z;
      if (mode === 0) {
        const r = 0.55 + 0.24 * cos(3 * t) + 0.17 * cos(a + 3 * t);
        x = r * cos(2 * t);
        y = r * sin(2 * t);
        z = 0.33 * sin(3 * t) + 0.18 * sin(a + 3 * t);
      } else if (mode === 1) {
        const r = 0.67 + 0.25 * cos(a + 2 * t);
        x = r * cos(t);
        y = r * sin(t);
        z = 0.32 * sin(3 * t) + 0.23 * sin(a + 2 * t);
      } else {
        const r = 0.58 + 0.24 * cos(5 * t + 0.62 * sin(a)) + 0.13 * cos(a);
        x = r * cos(t);
        y = r * sin(t);
        z = 0.25 * sin(5 * t) + 0.21 * sin(a);
      }
      points.set([x, y, z], j * 3);
    }
    return points;
  });
}

export function renderForm(
  ctx,
  lines,
  angle = 0,
  tilt = 0.4,
  roll = -0.3,
  palette = 0,
) {
  const size = ctx.canvas.width;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.scale(size * 0.475, size * 0.475);
  ctx.rotate(roll);
  const cy = cos(angle),
    sy = sin(angle),
    cx = cos(tilt),
    sx = sin(tilt);
  const ink = ctx.createLinearGradient(-0.72, -0.72, 0.68, 0.72);
  const colours = [
    [
      "#ff7540",
      "#ff420d",
      "#ffc877",
      "#ff7824",
      "#ff4d2c",
      "#b582ff",
      "#599aff",
    ],
    [
      "#56edff",
      "#9fbdff",
      "#b69efa",
      "#6755ff",
      "#ff997a",
      "#ff7341",
      "#ff4312",
    ],
    [
      "#ff8733",
      "#ffb347",
      "#ffdd8c",
      "#ff6275",
      "#ba6cff",
      "#7b85ff",
      "#6bbaff",
    ],
  ][palette];
  colours.forEach((c, i) => ink.addColorStop(i / (colours.length - 1), c));
  ctx.strokeStyle = ink;
  ctx.globalCompositeOperation = "lighter";
  ctx.lineWidth = 0.0035;
  for (let i = 0; i < lines.length; i++) {
    const points = lines[i];
    ctx.beginPath();
    for (let j = 0; j < points.length; j += 3) {
      const x = points[j],
        y = points[j + 1],
        z = points[j + 2];
      ctx.lineTo(cy * x + sy * z, cx * y - sx * (cy * z - sy * x));
    }
    ctx.closePath();
    ctx.globalAlpha = 0.39 + 0.21 * cos((tau * i) / lines.length);
    ctx.stroke();
  }
  ctx.restore();
}
