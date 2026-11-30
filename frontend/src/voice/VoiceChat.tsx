import React, { useEffect, useRef, useState } from "react";
import "./VoiceChat.css";

type Signal = { type?: string; sdp?: string; candidate?: RTCIceCandidateInit };
type Peer = { pc: RTCPeerConnection; audio: HTMLAudioElement };
type Props = {
  active: boolean;
  name: string;
  players: string[];
  send: (packet: any) => void;
};

const getIceServers = (): RTCIceServer[] => {
  const configured = process.env.REACT_APP_ICE_SERVERS;
  if (configured) {
    try { return JSON.parse(configured) as RTCIceServer[]; } catch (_) { /* use the public STUN fallback */ }
  }
  return [{ urls: "stun:stun.l.google.com:19302" }];
};

/** Room-wide mesh voice for the game's existing 10-player WebSocket room. */
export default function VoiceChat({ active, name, players, send }: Props) {
  const stream = useRef<MediaStream | null>(null);
  const peers = useRef<Map<string, Peer>>(new Map());
  const pending = useRef<Map<string, Signal[]>>(new Map());
  const retryTimers = useRef<Map<string, number>>(new Map());
  const [enabled, setEnabled] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");
  const [inputs, setInputs] = useState<MediaDeviceInfo[]>([]);
  const [inputId, setInputId] = useState("");
  const [outputs, setOutputs] = useState<MediaDeviceInfo[]>([]);
  const [outputId, setOutputId] = useState("");
  const latest = useRef({ name, players, send });
  latest.current = { name, players, send };
  const enabledRef = useRef(false);
  const inputRef = useRef("");
  enabledRef.current = enabled;
  inputRef.current = inputId;

  const closePeers = () => {
    peers.current.forEach(({ pc, audio }) => {
      pc.onicecandidate = null;
      pc.ontrack = null;
      pc.close();
      audio.srcObject = null;
    });
    peers.current.clear();
    retryTimers.current.forEach((timer) => window.clearTimeout(timer));
    retryTimers.current.clear();
  };

  const makePeer = (other: string) => {
    const pc = new RTCPeerConnection({ iceServers: getIceServers() });
    const audio = new Audio();
    audio.autoplay = true;
    const peer = { pc, audio };
    peers.current.set(other, peer);
    stream.current?.getTracks().forEach((track) => pc.addTrack(track, stream.current!));
    pc.ontrack = (event) => {
      audio.srcObject = event.streams[0];
      const sink = (audio as any).setSinkId;
      if (outputId && sink) sink.call(audio, outputId).catch(() => undefined);
      audio.play().catch(() => undefined);
    };
    pc.onicecandidate = (event) => {
      if (event.candidate) latest.current.send({ command: "voice-signal", target: other, signal: { candidate: event.candidate.toJSON() } });
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "failed" || pc.connectionState === "closed") {
        pc.close();
        peers.current.delete(other);
        if (pc.connectionState === "failed" && stream.current && latest.current.players.includes(other)) {
          const timer = window.setTimeout(async () => {
            retryTimers.current.delete(other);
            if (!stream.current || peers.current.has(other) || !latest.current.players.includes(other)) return;
            const replacement = makePeer(other).pc;
            if (latest.current.name.localeCompare(other) < 0) {
              try {
                const offer = await replacement.createOffer();
                await replacement.setLocalDescription(offer);
                latest.current.send({ command: "voice-signal", target: other, signal: { type: offer.type, sdp: offer.sdp } });
              } catch (_) { replacement.close(); peers.current.delete(other); }
            }
          }, 1200);
          retryTimers.current.set(other, timer);
        }
      }
    };
    const queued = pending.current.get(other) || [];
    pending.current.delete(other);
    queued.forEach((signal) => applySignal(pc, other, signal));
    return peer;
  };

  const applySignal = async (pc: RTCPeerConnection, from: string, signal: Signal) => {
    try {
      if (signal.sdp) {
        await pc.setRemoteDescription(new RTCSessionDescription({ type: signal.type as RTCSdpType, sdp: signal.sdp }));
        if (signal.type === "offer") {
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
      latest.current.send({ command: "voice-signal", target: from, signal: { type: answer.type, sdp: answer.sdp } });
        }
      } else if (signal.candidate) {
        await pc.addIceCandidate(new RTCIceCandidate(signal.candidate));
      }
    } catch (_) {
      // A transient/out-of-order candidate is discarded; the peer can renegotiate.
    }
  };

  const handleSignal = (event: Event) => {
    const { from, signal } = (event as CustomEvent).detail;
    if (!from || from === latest.current.name || !signal) return;
    const peer = peers.current.get(from);
    if (!peer) {
      const queue = pending.current.get(from) || [];
      queue.push(signal);
      pending.current.set(from, queue);
      if (stream.current) makePeer(from);
      return;
    }
    const current = peers.current.get(from);
    if (current) applySignal(current.pc, from, signal);
  };

  const refreshDevices = async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    const devices = await navigator.mediaDevices.enumerateDevices();
    setInputs(devices.filter((device) => device.kind === "audioinput"));
    setOutputs(devices.filter((device) => device.kind === "audiooutput"));
  };

  const start = async (deviceId?: string) => {
    try {
      setError("");
      const next = await navigator.mediaDevices.getUserMedia({
        audio: { deviceId: deviceId ? { exact: deviceId } : undefined, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
      stream.current?.getTracks().forEach((track) => track.stop());
      stream.current = next;
      next.getAudioTracks().forEach((track) => (track.enabled = !muted));
      setEnabled(true);
      if (next.getAudioTracks()[0]?.getSettings().deviceId) setInputId(next.getAudioTracks()[0].getSettings().deviceId!);
      await refreshDevices();
      closePeers();
      for (const other of latest.current.players.filter((player) => player !== latest.current.name).sort()) {
        const { pc } = makePeer(other);
        if (latest.current.name.localeCompare(other) < 0) {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          latest.current.send({ command: "voice-signal", target: other, signal: { type: offer.type, sdp: offer.sdp } });
        }
      }
    } catch (e) {
      setError(e?.name === "NotAllowedError" ? "请允许浏览器使用麦克风。" : "无法启用语音，请检查麦克风设备。");
    }
  };

  useEffect(() => {
    if (!active) return;
    window.addEventListener("sh-voice-signal", handleSignal);
    const disconnected = () => closePeers();
    const reconnected = () => { if (enabledRef.current) start(inputRef.current || undefined); };
    window.addEventListener("sh-voice-disconnected", disconnected);
    window.addEventListener("sh-voice-reconnected", reconnected);
    const pendingSignals = pending.current;
    return () => {
      window.removeEventListener("sh-voice-signal", handleSignal);
      window.removeEventListener("sh-voice-disconnected", disconnected);
      window.removeEventListener("sh-voice-reconnected", reconnected);
      closePeers();
      stream.current?.getTracks().forEach((track) => track.stop());
      stream.current = null;
      pendingSignals.clear();
    };
    // name and transport callbacks remain stable for the lifetime of a room connection.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, name]);

  const playersKey = players.join("|");
  useEffect(() => {
    if (!active || !enabled || !stream.current) return;
    latest.current.players.filter((player) => player !== latest.current.name).sort().forEach(async (other) => {
      if (peers.current.has(other)) return;
      const { pc } = makePeer(other);
      if (latest.current.name.localeCompare(other) < 0) {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        latest.current.send({ command: "voice-signal", target: other, signal: { type: offer.type, sdp: offer.sdp } });
      }
    });
    Array.from(peers.current.keys()).filter((peer) => !latest.current.players.includes(peer)).forEach((peer) => {
      peers.current.get(peer)?.pc.close();
      peers.current.delete(peer);
    });
    // Player membership is represented by playersKey; transport functions are read from latest.current.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, enabled, name, playersKey]);

  useEffect(() => {
    stream.current?.getAudioTracks().forEach((track) => (track.enabled = !muted));
  }, [muted]);

  useEffect(() => {
    peers.current.forEach(({ audio }) => {
      const sink = (audio as any).setSinkId;
      if (sink) sink.call(audio, outputId).catch(() => undefined);
    });
  }, [outputId]);

  if (!active) return null;
  return (
    <aside className="voice-chat" aria-label="房间语音">
      <strong>房间语音</strong>
      <span className="voice-status">{enabled ? `已连接 ${peers.current.size} 人` : "语音未启用"}</span>
      {!enabled ? <button onClick={() => start()}>启用麦克风</button> : <button onClick={() => setMuted(!muted)}>{muted ? "取消静音" : "静音"}</button>}
      {inputs.length > 1 && <select aria-label="麦克风" value={inputId} onChange={(e) => { setInputId(e.target.value); start(e.target.value); }}><option value="">默认麦克风</option>{inputs.map((d) => <option key={d.deviceId} value={d.deviceId}>{d.label || "麦克风"}</option>)}</select>}
      {outputs.length > 1 && <select aria-label="扬声器" value={outputId} onChange={(e) => setOutputId(e.target.value)}><option value="">默认扬声器</option>{outputs.map((d) => <option key={d.deviceId} value={d.deviceId}>{d.label || "扬声器"}</option>)}</select>}
      {error && <span className="voice-error">{error}</span>}
    </aside>
  );
}
