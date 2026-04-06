import React, { useEffect, useRef, useState } from "react";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";

declare global {
  interface Window {
    JitsiMeetExternalAPI: any;
  }
}

interface JitsiRoomProps {
  roomName: string;
  userName: string;
  onLeft: () => void;
}

export const JitsiRoom: React.FC<JitsiRoomProps> = ({
  roomName,
  userName,
  onLeft,
}) => {
  const jitsiRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJitsiScript = () => {
      if (window.JitsiMeetExternalAPI) {
        setLoading(false);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://meet.jit.si/external_api.js";
      script.async = true;
      script.onload = () => setLoading(false);
      document.body.appendChild(script);
    };

    loadJitsiScript();
  }, []);

  useEffect(() => {
    if (!loading && jitsiRef.current) {
      const domain = "meet.jit.si";
      const options = {
        roomName: roomName,
        width: "100%",
        height: "100%",
        parentNode: jitsiRef.current,
        lang: "pt",
        configOverwrite: {
          prejoinPageEnabled: false, // We have our own waiting room
          startWithAudioMuted: false,
          startWithVideoMuted: false,
        },
        interfaceConfigOverwrite: {
          SHOW_JITSI_WATERMARK: false,
          SHOW_BRAND_WATERMARK: false,
          TOOLBAR_BUTTONS: [
            "microphone",
            "camera",
            "closedcaptions",
            "desktop",
            "fullscreen",
            "fodeviceselection",
            "hangup",
            "profile",
            "chat",
            "recording",
            "livestreaming",
            "etherpad",
            "sharedvideo",
            "settings",
            "raisehand",
            "videoquality",
            "filmstrip",
            "invite",
            "feedback",
            "stats",
            "shortcuts",
            "tileview",
            "videobackgroundblur",
            "download",
            "help",
            "mute-everyone",
            "security",
          ],
        },
        userInfo: {
          displayName: userName,
        },
      };

      const api = new window.JitsiMeetExternalAPI(domain, options);

      api.addEventListeners({
        videoConferenceLeft: () => {
          api.dispose();
          onLeft();
        },
        readyToClose: () => {
          api.dispose();
          onLeft();
        },
      });

      return () => {
        api.dispose();
      };
    }
  }, [loading, roomName, userName, onLeft]);

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <div
      ref={jitsiRef}
      style={{ width: "100%", height: "100vh", background: "#000" }}
    />
  );
};
