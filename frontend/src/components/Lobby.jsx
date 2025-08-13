import ChatBox from "./ChatBox";
import DrawingBoard from "./DrawingBoard";
import ScoreBoard from "./Scoreboard";

const Lobby = () => {
  return (
    <div className="flex flex-row min-w-screen  justify-center h-[560px]">
      <ScoreBoard />
      <DrawingBoard />
      <ChatBox />
    </div>
  );
};
export default Lobby;
