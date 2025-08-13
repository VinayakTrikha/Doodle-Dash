import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className=" flex flex-col items-center justify-center min-w-[350px] min-h-[400px] bg-white rounded-xl shadow-lg p-8 mt-6">
      <label className=" mb-5">Player Name</label>
      <input
        type="text"
        className="mb-4 w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-300"
        placeholder="Enter player name"
      ></input>
      <button
        onClick={() => navigate("/lobby")}
        className="mb-2 w-full py-2 rounded bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow hover:from-blue-600 hover:to-purple-600 transition"
      >
        Join
      </button>
      <button className="w-full py-2 rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition">
        Create a Lobby
      </button>
    </div>
  );
};
export default Home;
