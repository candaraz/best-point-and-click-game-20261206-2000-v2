// paintCharacter: Mira the keeper and Old Tomas, drawn by silhouette so each reads
// at a glance — Mira tall in her oilskin coat and red scarf, Tomas small and stooped.

export function paintMira(ctx, x, y, facing, walking, bob) {
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  // oilskin coat
  ctx.fillStyle = '#2e4a5e';
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(-13, -58);
  ctx.lineTo(13, -58);
  ctx.lineTo(16, 0);
  ctx.closePath();
  ctx.fill();
  // coat skirt flare
  ctx.fillStyle = '#24394a';
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(16, 0);
  ctx.lineTo(20, 8);
  ctx.lineTo(-20, 8);
  ctx.closePath();
  ctx.fill();
  // head and hair
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(0, -70, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.arc(0, -73, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-11, -76, 4, 16);
  // red scarf, the focal point
  ctx.fillStyle = '#c33b2e';
  ctx.fillRect(-12, -60, 24, 7);
  ctx.fillRect(8, -58, 6, 18);
  // legs while walking
  ctx.strokeStyle = '#1d2c38';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const step = walking ? Math.sin(bob * 0.9) * 7 : 0;
  ctx.beginPath();
  ctx.moveTo(-5, 6);
  ctx.lineTo(-5 + step, 26);
  ctx.moveTo(5, 6);
  ctx.lineTo(5 - step, 26);
  ctx.stroke();
  // lantern glow in her hand
  ctx.fillStyle = '#f7c948';
  ctx.beginPath();
  ctx.arc(18, -34, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintOldTomas(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // stooped back, seated by the stove
  ctx.fillStyle = '#5a4632';
  ctx.beginPath();
  ctx.ellipse(0, -34, 20, 26, -0.25, 0, Math.PI * 2);
  ctx.fill();
  // grey beard and head
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(-8, -62, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d8d0';
  ctx.beginPath();
  ctx.moveTo(-16, -58);
  ctx.lineTo(-2, -58);
  ctx.lineTo(-9, -38);
  ctx.closePath();
  ctx.fill();
  // flat cap
  ctx.fillStyle = '#3d3126';
  ctx.beginPath();
  ctx.arc(-8, -66, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-20, -67, 24, 4);
  // walking stick
  ctx.strokeStyle = '#6b4f2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(14, -58);
  ctx.lineTo(18, 0);
  ctx.stroke();
  // knees and boots
  ctx.fillStyle = '#4a3826';
  ctx.beginPath();
  ctx.ellipse(-4, -6, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
