// paintCliffPath: the moonlit cliff path outside — sea, two waiting ships, the signal
// rock, and the lighthouse tower behind Mira. The lamp beam sweeps here when lit.

import { paintMira } from './paintCharacter.js';

export function paintCliffPath(ctx, state, W, H) {
  // night sky
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, '#0b1026');
  sky.addColorStop(0.6, '#1c2a4a');
  sky.addColorStop(1, '#3a4a6e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 420);
  // stars
  ctx.fillStyle = '#e8ecff';
  const stars = [[90, 60], [220, 110], [360, 50], [520, 90], [700, 55], [860, 120], [1010, 70], [1160, 140], [150, 180], [640, 160], [980, 200]];
  for (const [sx, sy] of stars) {
    ctx.fillRect(sx, sy, 3, 3);
  }
  // moon
  ctx.fillStyle = '#f2ead0';
  ctx.beginPath();
  ctx.arc(1080, 110, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(242,234,208,0.25)';
  ctx.beginPath();
  ctx.arc(1080, 110, 62, 0, Math.PI * 2);
  ctx.fill();

  // sea
  const sea = ctx.createLinearGradient(0, 380, 0, 560);
  sea.addColorStop(0, '#2e4a6e');
  sea.addColorStop(1, '#16233c');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 380, W, 180);
  ctx.strokeStyle = 'rgba(232,236,255,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const y = 400 + i * 20;
    ctx.beginPath();
    ctx.moveTo((i * 173) % 1280, y);
    ctx.lineTo(((i * 173) % 1280) + 90, y);
    ctx.stroke();
  }
  // moon path on the water
  ctx.fillStyle = 'rgba(242,234,208,0.3)';
  ctx.fillRect(1040, 380, 80, 180);

  paintShip(ctx, 480, 400, state.shipsAnswered, 'Northern Ship');
  paintShip(ctx, 820, 430, state.shipsAnswered, 'Southern Ship');

  // lighthouse tower behind the path
  ctx.fillStyle = '#d8d2c4';
  ctx.beginPath();
  ctx.moveTo(96, 560);
  ctx.lineTo(116, 240);
  ctx.lineTo(164, 240);
  ctx.lineTo(184, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a2e2e';
  ctx.fillRect(104, 400, 72, 44);
  ctx.fillStyle = '#2e2a26';
  ctx.fillRect(112, 210, 56, 34);
  ctx.fillStyle = state.lampLit ? '#ffe9a8' : '#3a3f4a';
  ctx.fillRect(118, 216, 44, 22);

  // lamp beam sweeping to the ships when lit
  if (state.lampLit) paintLampBeam(ctx, state);

  // rocky ground and path
  ctx.fillStyle = '#3a3f4a';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(0, 720);
  ctx.lineTo(1280, 720);
  ctx.lineTo(1280, 600);
  ctx.lineTo(900, 560);
  ctx.lineTo(500, 580);
  ctx.lineTo(200, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a7a5a';
  ctx.beginPath();
  ctx.ellipse(640, 660, 520, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  // rocks
  ctx.fillStyle = '#4a4f5a';
  ctx.beginPath();
  ctx.ellipse(620, 540, 46, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(1060, 500, 60, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  // gulls
  ctx.strokeStyle = '#e8ecff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(600, 500);
  ctx.quadraticCurveTo(610, 492, 620, 500);
  ctx.moveTo(620, 500);
  ctx.quadraticCurveTo(630, 492, 640, 500);
  ctx.stroke();

  // oil can glinting by the path, before it is taken
  if (state.progress < 1) paintOilCan(ctx, 300, 520);

  // door back into the lamp room
  ctx.fillStyle = '#3d2b1a';
  ctx.fillRect(60, 420, 90, 140);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4;
  ctx.strokeRect(60, 420, 90, 140);

  const bob = state.mira.walking ? Math.abs(Math.sin(state.now / 90)) * -4 : 0;
  paintMira(ctx, state.mira.x, state.mira.y, state.mira.facing, state.mira.walking, bob);
}

export function paintShip(ctx, x, y, answered, name) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#1c2438';
  ctx.beginPath();
  ctx.moveTo(-52, 0);
  ctx.lineTo(52, 0);
  ctx.lineTo(38, 18);
  ctx.lineTo(-38, 18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a2f1c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -46);
  ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(0, -46);
  ctx.lineTo(26, -8);
  ctx.lineTo(0, -8);
  ctx.closePath();
  ctx.fill();
  // answering lamp: a warm light when the ships reply
  ctx.fillStyle = answered ? '#ffd76a' : '#8a94a8';
  ctx.beginPath();
  ctx.arc(0, -52, answered ? 9 : 5, 0, Math.PI * 2);
  ctx.fill();
  if (answered) {
    ctx.fillStyle = 'rgba(255,215,106,0.4)';
    ctx.beginPath();
    ctx.arc(0, -52, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintOilCan(ctx, x, y) {
  ctx.fillStyle = '#7a8a9a';
  ctx.fillRect(x - 18, y - 26, 36, 26);
  ctx.fillStyle = '#5a6a7a';
  ctx.beginPath();
  ctx.moveTo(x + 18, y - 20);
  ctx.lineTo(x + 34, y - 30);
  ctx.lineTo(x + 34, y - 12);
  ctx.lineTo(x + 18, y - 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 30, 8, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#f7c948';
  ctx.beginPath();
  ctx.arc(x + 22, y - 34, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function paintLampBeam(ctx, state) {
  const angle = state.beamAngle;
  ctx.save();
  ctx.translate(140, 227);
  ctx.rotate(angle);
  const beam = ctx.createLinearGradient(0, 0, 900, 0);
  beam.addColorStop(0, 'rgba(255,233,168,0.55)');
  beam.addColorStop(1, 'rgba(255,233,168,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(900, -70);
  ctx.lineTo(900, 70);
  ctx.lineTo(0, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
