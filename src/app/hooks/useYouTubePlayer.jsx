"use client"

import { useEffect } from "react";

const useYouTubePlayer = (videoId, elementId) => {
  const playerElementId = elementId || "video_player"

  // 1. load the youtube api script
  // 2. embed youtube vidoe player
  // 3. track changes to video

  useEffect(() => {
    // 1. This code loads the IFrame Player API code asynchronously.
    var tag = document.createElement("script");

    tag.src = "https://www.youtube.com/iframe_api";
    var firstScriptTag = document.getElementsByTagName("script")[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = () => {
      console.log("Youtube API is ready to roll out.");

      const videOptions = {
        height: "390",
        width: "640",
        videoId: videoId,
        playerVars: {
          playsinline: 1,
        },
        events: {
            'onReady': (event) => {console.log('on ready', event)},
            'onStateChange': (event) => {console.log('on state change', event)}
        }
      };

      new window.YT.Player(playerElementId, videOptions)
      
    };
  }, [videoId, playerElementId]);

  return "";
};

export default useYouTubePlayer;
