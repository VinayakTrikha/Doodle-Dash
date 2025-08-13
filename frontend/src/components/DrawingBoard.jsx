import { useRef, useState, useEffect } from "react";
import { floodFill } from "../utils/floodFill";
import { hexToRgbaArray } from "../utils/helpers";
import Selectors from "./Selectors";

const DrawingBoard = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("black");
  const [brushSize, setBrushSize] = useState(3);
  const [tool, setTool] = useState("brush");
  const [fillColor, setFillColor] = useState("black");

  const reInitializeValues = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 460;
    canvas.height = 500;
    setFillColor("black");
    reInitializeValues();
  }, []);

  useEffect(() => {
    reInitializeValues();
  }, [color, brushSize]);

  const startDrawing = (e) => {
    if (tool === "fill") {
      const ctx = canvasRef.current.getContext("2d");
      const x = Math.floor(e.nativeEvent.offsetX);
      const y = Math.floor(e.nativeEvent.offsetY);
      const rgbaColor = hexToRgbaArray(fillColor);
      floodFill(ctx, x, y, rgbaColor);
      // Later: emit fill event through socket with x,y,color
      return;
    }
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing || (tool !== "brush" && tool !== "eraser")) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const enableBrush = () => {
    setTool("brush");
    setColor(color);
    setBrushSize(3);
  };

  const enableEraser = () => {
    setTool("eraser");
    setColor("white");
    setBrushSize(10);
  };

  const enableFill = () => {
    setTool("fill");
  };

  const clearCanvas = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    ctx.beginPath();
    setColor('black');
    setBrushSize(3);
  };

  return (
    <div className="min-w-[460px]">
      <Selectors
        enableBrush={enableBrush}
        enableEraser={enableEraser}
        enableFill={enableFill}
        clearCanvas={clearCanvas}
        handleColor={(val) => (setColor(val), setBrushSize(3))}
        handleFillColor={(val) => setFillColor(val)}
        color={color}
        fillColor={fillColor}
      />
      <canvas
        ref={canvasRef}
        className={`border-[1px] border-s rounded-lg border-black bg-white ${
          tool === "fill" ? "cursor-pointer" : "cursor-crosshair"
        }`}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />
    </div>
  );
};

export default DrawingBoard;
