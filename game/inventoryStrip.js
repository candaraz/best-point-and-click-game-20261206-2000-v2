// inventoryStrip: the inventory strip along the bottom of the screen — two or more
// objects, drawn big enough to read, with the selected one raised and lit.

export const ITEM_LABELS = {
  oilCan: 'Oil Can',
  brassKey: 'Brass Key',
  signalFlag: 'Signal Flag',
};

export function paintInventoryStrip(ctx, state, W, H) {
  const stripY = H - 64;
  ctx.fillStyle = 'rgba(12,16,32,0.92)';
  ctx.fillRect(0, stripY, W, 64);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, stripY);
  ctx.lineTo(W, stripY);
  ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 18, stripY + 26);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#e8ecff';
  ctx.fillText('Click an object to carry it, then click what to use it on.', 18, stripY + 48);

  const slots = state.inventory.length === 0 ? ['— empty —'] : state.inventory;
  slots.forEach((item, i) => {
    const x = 560 + i * 120;
    const y = stripY + 8;
    const selected = state.selectedItem === item;
    ctx.fillStyle = selected ? '#3a2f1c' : '#1c2438';
    ctx.strokeStyle = selected ? '#f7c948' : '#5a6a7a';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(x, y, 104, 48, 8);
    ctx.fill();
    ctx.stroke();
    if (item === '— empty —') {
      ctx.fillStyle = '#8a94a8';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(item, x + 52, y + 30);
      return;
    }
    paintInventoryIcon(ctx, item, x + 24, y + 24);
    ctx.fillStyle = '#e8ecff';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(ITEM_LABELS[item] || item, x + 44, y + 30);
  });
}

export function paintInventoryIcon(ctx, item, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (item === 'oilCan') {
    ctx.fillStyle = '#7a8a9a';
    ctx.fillRect(-10, -8, 20, 16);
    ctx.fillStyle = '#5a6a7a';
    ctx.fillRect(10, -4, 10, 6);
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -8, 5, Math.PI, 0);
    ctx.stroke();
  } else if (item === 'brassKey') {
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-4, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(14, 0);
    ctx.moveTo(10, 0);
    ctx.lineTo(10, 6);
    ctx.moveTo(14, 0);
    ctx.lineTo(14, 6);
    ctx.stroke();
  } else if (item === 'signalFlag') {
    ctx.strokeStyle = '#8a6b3a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(0, 12);
    ctx.stroke();
    ctx.fillStyle = '#c33b2e';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(16, -6);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function inventorySlotAt(state, x, y, H) {
  if (y < H - 64) return null;
  const index = Math.floor((x - 560) / 120);
  if (index < 0 || index >= state.inventory.length) return null;
  return state.inventory[index];
}
