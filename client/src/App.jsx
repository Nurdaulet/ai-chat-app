import { useCallback, useState } from "react";
import { AssistantHeader } from "./components/AssistantHeader";
import { ErrorBanner } from "./components/ErrorBanner";
import { MessageList } from "./components/MessageList";
import { PromptComposer } from "./components/PromptComposer";
import { WelcomePanel } from "./components/WelcomePanel";
import { useChat } from "./hooks/useChat";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";

function App() {
  const [text, setText] = useState("");
  const { error, hasMessages, loading, messages, sendMessage, setError } =
    useChat();

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      const prompt = text.trim();

      if (!prompt || loading) {
        return;
      }

      setText("");

      const sent = await sendMessage(prompt);

      if (!sent) {
        setText(prompt);
      }
    },
    [loading, sendMessage, text],
  );

  const { listening, speechSupported, toggleListening } = useSpeechRecognition({
    onError: setError,
    onValueChange: setText,
    value: text,
  });

  return (
    <main className="min-h-screen overflow-hidden bg-[#0d3976] text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 sm:px-10 lg:px-20 lg:py-16">
        <AssistantHeader hasMessages={hasMessages} />

        {hasMessages ? (
          <MessageList loading={loading} messages={messages} />
        ) : (
          <WelcomePanel />
        )}

        <div className={hasMessages ? "mt-auto" : "mt-auto pb-8 sm:pb-12"}>
          <ErrorBanner message={error} />

          <PromptComposer
            listening={listening}
            loading={loading}
            onSubmit={handleSubmit}
            onTextChange={setText}
            onToggleListening={toggleListening}
            speechSupported={speechSupported}
            text={text}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
