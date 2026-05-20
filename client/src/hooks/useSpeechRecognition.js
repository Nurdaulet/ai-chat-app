import { useCallback, useEffect, useRef, useState } from "react";

const getSpeechRecognition = () => {
  if (typeof window === "undefined") return null;

  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
};

export const useSpeechRecognition = ({ onError, onValueChange, value }) => {
  const [listening, setListening] = useState(false);
  const [speechSupported] = useState(() => Boolean(getSpeechRecognition()));
  const recognitionRef = useRef(null);
  const transcriptBaseRef = useRef("");

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  const toggleListening = useCallback(() => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const SpeechRecognition = getSpeechRecognition();

    if (!SpeechRecognition) {
      onError("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    transcriptBaseRef.current = value.trim();

    recognition.lang = navigator.language || "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      onError("");
      setListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(" ")
        .trim();
      const base = transcriptBaseRef.current;

      onValueChange(
        `${base}${base && transcript ? " " : ""}${transcript}`.trim(),
      );
    };

    recognition.onerror = (event) => {
      const message =
        event.error === "not-allowed"
          ? "Microphone permission was denied."
          : "Could not read voice input.";

      onError(message);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [listening, onError, onValueChange, value]);

  return {
    listening,
    speechSupported,
    toggleListening,
  };
};
