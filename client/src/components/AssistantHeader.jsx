import { MessageCircle } from "lucide-react";

export function AssistantHeader({ hasMessages }) {
  return (
    <div
      className={`transition-all duration-300 ${
        hasMessages ? "mb-6 flex items-center gap-4" : "mb-10"
      }`}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2f6fce] shadow-[0_18px_58px_rgba(34,100,196,0.52)] sm:h-[76px] sm:w-[76px]">
        <MessageCircle className="h-8 w-8 fill-white text-white sm:h-9 sm:w-9" />
      </div>

      {hasMessages ? (
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-white sm:text-3xl">
            AI Chat
          </h1>
          <p className="text-sm text-blue-100/70">ChatGPT assistant</p>
        </div>
      ) : null}
    </div>
  );
}
