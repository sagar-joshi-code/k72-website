import React from "react";

const Video = () => {
  return (
    <div className="w-full h-screen overflow-hidden">
      <video
        autoPlay
        loop
        muted
        className="w-full h-full object-cover"
        src="https://download-video-ak.vimeocdn.com/v3-1/playback/36bc59b8-6671-4358-abc2-15555fc6ae59/69496b2d?__token__=st=1796821891~exp=1796825491~acl=%2Fv3-1%2Fplayback%2F36bc59b8-6671-4358-abc2-15555fc6ae59%2F69496b2d%2A~hmac=f1909adecabf620592ed126133b87afe3919ff2ba913e7435d269ece8e767f44&r=dXMtZWFzdDE%3D"
      ></video>
    </div>
  );
};

export default Video;
