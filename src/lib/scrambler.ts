const axes = [["U", "D"], ["L", "R"], ["F", "B"]];
const modifiers = ["", "'", "2"];

export default function generateScramble(length = 20) {
  const moves = [];
  let lastAxis = -1;
  let lastFace = null;
  let prevAxis = -1; // eje del movimiento anterior al último

  while (moves.length < length) {
    const axis = Math.floor(Math.random() * 3);
    const face = axes[axis][Math.floor(Math.random() * 2)];

    if (axis === lastAxis) {
      if (prevAxis === axis) continue; // ya se usó el par completo en este eje
      if (face === lastFace) continue; // misma cara repetida
    }

    const modifier = modifiers[Math.floor(Math.random() * 3)];
    moves.push(face + modifier);

    prevAxis = lastAxis;
    lastAxis = axis;
    lastFace = face;
  }

  return moves.join(" ");
}