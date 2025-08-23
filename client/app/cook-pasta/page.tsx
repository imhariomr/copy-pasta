"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/ui/navbar";
import { Skeleton } from "@/components/ui/skeleton";
import axios from "axios";
import { useRef, useState, useLayoutEffect } from "react";

interface Message {
  sender: "user" | "grok";
  text: string;
}

export default function ChatGrok() {
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const apiURL = process.env.NEXT_PUBLIC_API_URL;

  // Auto-scroll to bottom whenever messages or loading change
  useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!inputRef.current?.value.trim()) return;

    const userMessage = inputRef.current.value.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    inputRef.current.value = "";
    setLoading(true);

    try {
      const response = await axios.post(`${apiURL}/extractdata`, {
        prompt: userMessage,
      });
      const grokReply = response.data.message || "...";
      setMessages((prev) => [...prev, { sender: "grok", text: grokReply }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { sender: "grok", text: "Error: Something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col h-screen">
        <Navbar />
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xl break-words ${
                  msg.sender === "user"
                    ? "bg-primary text-white rounded-tr-none"
                    : "bg-gray-800 text-white rounded-tl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-700 rounded-lg h-6 w-40 animate-pulse"></div>
            </div>
          )}
        </div>

        <div className="flex gap-2 p-4 sticky bottom-0 bg-black">
          <Input
            ref={inputRef}
            placeholder="Type your message..."
            className="flex-1"
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <Button onClick={handleSend} disabled={loading}>
            {loading ? "Sending..." : "Send"}
          </Button>
        </div>
      </div>
    </>
  );
}
