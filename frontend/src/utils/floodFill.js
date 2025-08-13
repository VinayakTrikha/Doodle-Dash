export function floodFill(ctx, startX, startY, fillColor) {
  const canvasWidth = ctx.canvas.width;
  const canvasHeight = ctx.canvas.height;

  // Get image data for whole canvas
  const imageData = ctx.getImageData(0, 0, canvasWidth, canvasHeight);
  const data = imageData.data;

  // Get starting pixel color
  const startPos = (startY * canvasWidth + startX) * 4;
  const startColor = [
    data[startPos],     // R
    data[startPos + 1], // G
    data[startPos + 2], // B
    data[startPos + 3]  // A
  ];

  // If the start color is same as fill color, do nothing
  if (colorsMatch(startColor, fillColor)) return;

  // Stack for DFS
  const stack = [[startX, startY]];

  while (stack.length) {
    const [x, y] = stack.pop();

    if (x < 0 || y < 0 || x >= canvasWidth || y >= canvasHeight) continue;

    const pos = (y * canvasWidth + x) * 4;
    const currentColor = [
      data[pos],
      data[pos + 1],
      data[pos + 2],
      data[pos + 3]
    ];

    if (!colorsMatch(currentColor, startColor)) continue;

    // Set pixel to new color
    data[pos] = fillColor[0];
    data[pos + 1] = fillColor[1];
    data[pos + 2] = fillColor[2];
    data[pos + 3] = fillColor[3];

    // Push neighboring pixels
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  // Apply updated pixels to canvas
  ctx.putImageData(imageData, 0, 0);
}

function colorsMatch(a, b) {
  return (
    a[0] === b[0] &&
    a[1] === b[1] &&
    a[2] === b[2] &&
    a[3] === b[3]
  );
}
