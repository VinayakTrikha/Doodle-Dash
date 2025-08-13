const Selectors = ({
  enableBrush,
  enableEraser,
  enableFill,
  clearCanvas,
  handleColor,
  handleFillColor,
  color,
  fillColor
}) => {
  return (
    <div style={{ marginBottom: 10 }}>
      <button
        onClick={enableBrush}
        className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
      >
        Brush
      </button>
      <button
        onClick={enableEraser}
        className="bg-red-500 text-white px-4 py-2 rounded mr-2"
      >
        Eraser
      </button>
      <button
        onClick={enableFill}
        className="bg-green-500 text-white px-4 py-2 rounded mr-2"
      >
        Fill
      </button>
      <button
        onClick={clearCanvas}
        className="bg-gray-500 text-white px-4 py-2 rounded"
      >
        Clear All
      </button>
      <input
        type="color"
        value={color}
        onChange={(e) => handleColor(e.target.value)}
        className="ml-5"
      />
      <input
        type="color"
        value={fillColor}
        onChange={(e) => handleFillColor(e.target.value)}
        className="ml-5"
      />
    </div>
  );
};

export default Selectors;
