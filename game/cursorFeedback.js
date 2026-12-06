// cursorFeedback: the cursor says what answers back — a verb label that follows the
// mouse and names the hotspot under it, so the player never has to guess.

export function paintCursorLabel(ctx, state, mouse) {
  if (!mouse) return;
  const label = state.hoverHotspot
    ? `${state.cursorVerb}: ${state.hoverHotspot.label}`
    : state.selectedItem
      ? `Use ${state.selectedItem} — click a hotspot`
      : 'Walk to';
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  const width = ctx.measureText(label).width + 20;
  const x = Math.min(mouse.x + 18, 1280 - width - 8);
  const y = Math.max(mouse.y - 34, 8);
  ctx.fillStyle = 'rgba(12,16,32,0.9)';
  ctx.beginPath();
  ctx.roundRect(x, y, width, 28, 6);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 10, y + 19);
  ctx.restore();
}

export function updateHoverVerb(state, hotspot) {
  state.hoverHotspot = hotspot;
  if (hotspot) state.cursorVerb = hotspot.verb;
  else if (state.selectedItem) state.cursorVerb = 'Use';
  else state.cursorVerb = 'Walk to';
}
