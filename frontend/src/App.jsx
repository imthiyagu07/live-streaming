import { useState, useEffect } from "react";
import VideoPlayer from "./components/VideoPlayer";
import OverlayEditor from "./components/OverlayEditor";
import "./index.css";

const App = () => {
  const [overlays, setOverlays] = useState([]);

  const fetchOverlays = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/overlays");
      const data = await res.json();
      setOverlays(data);
    } catch (err) {
      console.error("Error fetching overlays:", err);
    }
  };

  useEffect(() => {
    fetchOverlays();
  }, []);

  return (
    <div className="main">
      <h1 className="title">Live Stream</h1>
      <VideoPlayer overlays={overlays} />
      <OverlayEditor onOverlayChange={fetchOverlays} overlays={overlays} />
    </div>
  );
};

export default App;
