import { ChevronRight, Loader2, Mic, MicOff } from "lucide-react";

export function PromptComposer({
  listening,
  loading,
  onSubmit,
  onTextChange,
  onToggleListening,
  speechSupported,
  text,
}) {
  return (
    <form
      className="flex h-[82px] w-full max-w-[920px] items-center gap-4 rounded-[24px] border border-[#2e66ba] bg-[#113c7a]/76 px-5 shadow-[0_0_0_5px_rgba(34,91,174,0.22),0_24px_70px_rgba(4,26,64,0.34)] backdrop-blur"
      onSubmit={onSubmit}
    >
      <button
        aria-label={listening ? "Stop recording" : "Record voice"}
        className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl transition disabled:cursor-not-allowed disabled:opacity-45 ${
          listening
            ? "bg-white text-red-600"
            : "text-[#4f8fe6] hover:bg-white/8 hover:text-white"
        }`}
        disabled={!speechSupported || loading}
        onClick={onToggleListening}
        title={listening ? "Stop recording" : "Record voice"}
        type="button"
      >
        {listening ? <MicOff className="h-7 w-7" /> : <Mic className="h-7 w-7" />}
      </button>

      <input
        className="min-w-0 flex-1 bg-transparent text-2xl font-medium text-white outline-none placeholder:text-blue-100/68 sm:text-3xl"
        onChange={(event) => onTextChange(event.target.value)}
        placeholder="Ask whatever you want"
        value={text}
      />

      <button
        aria-label="Send message"
        className="flex h-[70px] w-[70px] flex-none items-center justify-center rounded-[22px] bg-[#2f6fce] text-white shadow-[0_16px_42px_rgba(31,93,181,0.42)] transition hover:bg-[#397de4] disabled:cursor-not-allowed disabled:opacity-55"
        disabled={loading || !text.trim()}
        type="submit"
      >
        {loading ? (
          <Loader2 className="h-8 w-8 animate-spin" />
        ) : (
          <ChevronRight className="h-10 w-10 stroke-[2.5]" />
        )}
      </button>
    </form>
  );
}
