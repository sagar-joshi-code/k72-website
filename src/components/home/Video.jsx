import React from "react";

const Video = () => {
  return (
    <div className="w-full h-screen overflow-hidden">
      <video
        autoPlay
        loop
        muted
        className="w-full h-full object-cover"
        src="/public/videos/hero1.mp4"
      ></video>
    </div>
  );
};

export default Video;
