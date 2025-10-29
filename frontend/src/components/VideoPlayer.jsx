import { useEffect, useRef } from "react";
import OverlayRenderer from "./OverlayRenderer";
import Hls from "hls.js";

const VideoPlayer = ({ overlays }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const hls = new Hls();
    hls.loadSource("http://127.0.0.1:5000/hls/stream.m3u8");
    hls.attachMedia(video);
    return () => hls.destroy();
  }, []);

  return (
    <div style={{ position: "relative", width: "700px", height: "400px" }}>
      <video ref={videoRef} controls width="700" height="400" style={{ borderRadius: "20px" }} />
      <OverlayRenderer overlays={overlays} />
    </div>
  );
};

export default VideoPlayer;
