import React from "react";
import "./VideoBackground.css";
import mountainsVideo from "../assets/videos/Nature.mp4";

function VideoBackground() {
  return (
    <div className="video-container">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
      >
        <source src={mountainsVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="overlay"></div>
    </div>
  );
}

export default VideoBackground;
