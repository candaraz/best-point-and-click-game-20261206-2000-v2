// paintLampRoom: the lamp room interior at dusk — stone walls, a round window on the
// sea, the brass lantern on its table, the Great Lamp housing, and Tomas by the stove.

import { paintMira, paintOldTomas } from './paintCharacter.js';

export function paintLampRoom(ctx, state, W, H) {
  // dusk wall gradient
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, '#3a2f4d');
  wall.addColorStop(0.55, '#57405a');
  wall.addColorStop(1, '#2c2138');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // stone courses
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 9; row++) {
    const y = 60 + row * 58;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
    for (let col = 0; col < 8; col++) {
      const x = ((row % 2) * 80) + col * 160;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 58);
      ctx.stroke();
    }
  }

  // round window on the sea, clear of the Great Lamp
  ctx.save();
  ctx.beginPath();
  ctx.arc(250, 170, 92, 0, Math.PI * 2);
  ctx.clip();
  const sea = ctx.createLinearGradient(0, 80, 0, 260);
  sea.addColorStop(0, '#e8907c');
  sea.addColorStop(0.5, '#b45a6e');
  sea.addColorStop(1, '#2e3d5c');
  ctx.fillStyle = sea;
  ctx.fillRect(158, 78, 184, 184);
  ctx.fillStyle = '#f7c948';
  ctx.beginPath();
  ctx.arc(210, 130, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f7c948';
  ctx.fillRect(158, 190, 184, 4);
  ctx.fillRect(158, 220, 184, 3);
  ctx.restore();
  ctx.strokeStyle = '#8a6b3a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(250, 170, 92, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(158, 170);
  ctx.lineTo(342, 170);
  ctx.moveTo(250, 78);
  ctx.lineTo(250, 262);
  ctx.stroke();

  // floor, raised so it shows above the dialogue box
  ctx.fillStyle = '#4a3423';
  ctx.fillRect(0, 500, W, 220);
  ctx.fillStyle = '#5a4028';
  for (let i = 0; i < 16; i++) ctx.fillRect(i * 80 + 4, 500, 72, 220);
  // rug
  ctx.fillStyle = '#7a2e2e';
  ctx.fillRect(420, 512, 440, 44);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4;
  ctx.strokeRect(436, 520, 408, 28);

  paintGreatLampHousing(ctx, state);
  paintBrassLanternTable(ctx, state);
  paintLogbookDesk(ctx);
  paintStove(ctx, state);
  paintCliffDoor(ctx);

  // characters
  paintOldTomas(ctx, 950, 540);
  const bob = state.mira.walking ? Math.abs(Math.sin(state.now / 90)) * -4 : 0;
  paintMira(ctx, state.mira.x, state.mira.y, state.mira.facing, state.mira.walking, bob);
}

export function paintGreatLampHousing(ctx, state) {
  // the great lens housing, the room's focal point
  ctx.save();
  ctx.translate(640, 300);
  ctx.fillStyle = '#6e5326';
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.lampLit ? '#ffe9a8' : '#1c2438';
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 20, Math.sin(a) * 20);
    ctx.lineTo(Math.cos(a) * 56, Math.sin(a) * 56);
    ctx.stroke();
  }
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 130);
    glow.addColorStop(0, 'rgba(255,233,168,0.55)');
    glow.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 130, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8a6b3a';
  ctx.fillRect(-14, 70, 28, 60);
  if (!state.housingUnlocked) {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.arc(0, 74, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintBrassLanternTable(ctx, state) {
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(300, 480, 110, 12);
  ctx.fillRect(348, 492, 10, 68);
  // brass lantern
  ctx.fillStyle = '#b98a2e';
  ctx.beginPath();
  ctx.moveTo(330, 480);
  ctx.lineTo(330, 440);
  ctx.lineTo(380, 440);
  ctx.lineTo(380, 480);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = state.lanternFilled ? '#ffd76a' : '#2a2f3a';
  ctx.fillRect(338, 448, 34, 26);
  ctx.fillStyle = '#8a6b3a';
  ctx.beginPath();
  ctx.arc(355, 436, 12, Math.PI, 0);
  ctx.fill();
  if (state.lanternFilled) {
    ctx.fillStyle = 'rgba(255,215,106,0.35)';
    ctx.beginPath();
    ctx.arc(355, 461, 34, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function paintLogbookDesk(ctx) {
  ctx.fillStyle = '#4a3423';
  ctx.fillRect(130, 520, 110, 40);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(150, 500, 70, 26);
  ctx.strokeStyle = '#7a6a4a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(158, 510);
  ctx.lineTo(212, 510);
  ctx.moveTo(158, 518);
  ctx.lineTo(205, 518);
  ctx.stroke();
}

export function paintStove(ctx, state) {
  ctx.fillStyle = '#2e2a26';
  ctx.fillRect(1020, 460, 90, 100);
  ctx.fillStyle = state.lampLit ? '#ff9a3c' : '#e07830';
  ctx.fillRect(1040, 490, 50, 40);
  ctx.fillStyle = '#1c1a18';
  ctx.fillRect(1060, 420, 12, 44);
}

export function paintCliffDoor(ctx) {
  ctx.fillStyle = '#3d2b1a';
  ctx.fillRect(1100, 380, 110, 180);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4;
  ctx.strokeRect(1100, 380, 110, 180);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1192, 470, 6, 0, Math.PI * 2);
  ctx.fill();
}
