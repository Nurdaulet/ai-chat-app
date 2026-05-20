import { Loader2 } from "lucide-react";

export function MessageList({ loading, messages }) {
  return (
    <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pb-6 pr-1">
      {messages.map((message) => (
        <article
          className={`flex ${
            message.role === "user" ? "justify-end" : "justify-start"
          }`}
          key={message.id}
        >
          <div
            className={`max-w-[85%] rounded-2xl px-5 py-4 text-base leading-7 shadow-[0_18px_58px_rgba(7,29,68,0.2)] sm:max-w-[70%] ${
              message.role === "user"
                ? "bg-[#2f6fce] text-white"
                : "border border-white/12 bg-white/10 text-blue-50 backdrop-blur"
            }`}
          >
            {message.content}
          </div>
        </article>
      ))}

      {loading && (
        <div className="flex justify-start">
          <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/10 px-5 py-4 text-base text-blue-50 backdrop-blur">
            <Loader2 className="h-5 w-5 animate-spin" />
            Thinking
          </div>
        </div>
      )}
    </div>
  );
}
