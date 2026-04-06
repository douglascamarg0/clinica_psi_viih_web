import React, { useEffect, useRef, useState, useCallback } from "react";
import styled from "styled-components";
import { Mic, MicOff, Video, VideoOff } from "lucide-react";
import { Button } from "../../../components/button/Button";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 24px;
  background: #f8fafc;
`;

const PreviewCard = styled.div`
  background: white;
  padding: 32px;
  border-radius: 24px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

const VideoPreview = styled.div`
  width: 100%;
  aspect-ratio: 16/9;
  background: #1e293b;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Controls = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 16px;
`;

const ControlButton = styled.button<{ active: boolean }>`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background: ${(props) => (props.active ? "#3b82f6" : "#ef4444")};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: scale(1.1);
  }
`;

const Title = styled.h2`
  color: #1e293b;
  margin: 0;
  font-size: 1.5rem;
`;

const Subtitle = styled.p`
  color: #64748b;
  margin: 0;
  text-align: center;
`;

interface WaitingRoomProps {
  onJoin: () => void;
  userName: string;
}

export const WaitingRoom: React.FC<WaitingRoomProps> = ({
  onJoin,
  userName,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [error, setError] = useState<string>("");

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [stream]);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError("");
    } catch (err) {
      console.error("Error accessing media devices:", err);
      setError(
        "Não foi possível acessar a câmera ou microfone. Verifique as permissões do seu navegador.",
      );
      setIsCamOn(false);
      setIsMicOn(false);
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  const toggleMic = () => {
    if (stream) {
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !isMicOn;
        setIsMicOn(!isMicOn);
      }
    }
  };

  const toggleCam = () => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !isCamOn;
        setIsCamOn(!isCamOn);
      }
    }
  };

  return (
    <Container>
      <PreviewCard>
        <div style={{ textAlign: "center" }}>
          <Title>Sala de Espera</Title>
          <Subtitle>Prepare-se para entrar na consulta, {userName}.</Subtitle>
        </div>

        <VideoPreview>
          {!isCamOn && <div style={{ color: "white" }}>Câmera Desligada</div>}
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: isCamOn ? "block" : "none",
            }}
          />
          {error && (
            <div
              style={{
                position: "absolute",
                color: "#ef4444",
                padding: 20,
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}
        </VideoPreview>

        <Controls>
          <ControlButton
            active={isMicOn}
            onClick={toggleMic}
            title={isMicOn ? "Desativar Microfone" : "Ativar Microfone"}
          >
            {isMicOn ? <Mic size={24} /> : <MicOff size={24} />}
          </ControlButton>
          <ControlButton
            active={isCamOn}
            onClick={toggleCam}
            title={isCamOn ? "Desativar Câmera" : "Ativar Câmera"}
          >
            {isCamOn ? <Video size={24} /> : <VideoOff size={24} />}
          </ControlButton>
        </Controls>

        <Button fullWidth onClick={onJoin} style={{ marginTop: 16 }}>
          Entrar na Sala Agora
        </Button>
      </PreviewCard>
    </Container>
  );
};
