"use client";

import React, { useState, useRef } from "react";
import { useCart } from "@/app/context/CartContext";

interface AiReturnedItem {
    id: number;
    name: string;
    price: number;
    image?: string;
    quantity: number;
    note?: string | null;
}

export default function AiOrderBox() {
    const { addToCart } = useCart();
    const [prompt, setPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [isTranscribing, setIsTranscribing] = useState(false);
    const [reply, setReply] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    // Shared function to send text to /api/ai-order and add items to cart
    const submitOrderText = async (textToSend: string) => {
        const cleaned = textToSend.trim();
        if (!cleaned) return;

        setLoading(true);
        setReply(null);
        setError(null);

        try {
            const res = await fetch("/api/ai-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: cleaned }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Something went wrong. Please try again.");
                return;
            }

            const items: AiReturnedItem[] = data.items || [];
            items.forEach((item) => {
                for (let i = 0; i < item.quantity; i++) {
                    addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                    });
                }
            });

            setReply(data.assistantMessage || "Items added to your cart!");
            if (items.length > 0) {
                setPrompt("");
            }
        } catch (err) {
            console.error(err);
            setError("Could not reach the AI assistant. Make sure the server is running.");
        } finally {
            setLoading(false);
        }
    };

    const handleAiOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        await submitOrderText(prompt);
    };

    // Start or stop microphone recording
    const toggleRecording = async () => {
        setError(null);
        setReply(null);

        if (isRecording && mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = async () => {
                // Release the microphone light/indicator
                stream.getTracks().forEach((track) => track.stop());

                const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
                const formData = new FormData();
                formData.append("file", audioBlob, "order.webm");

                setIsTranscribing(true);
                try {
                    const res = await fetch("/api/ai-transcribe", {
                        method: "POST",
                        body: formData,
                    });
                    const data = await res.json();

                    if (!res.ok || !data.text) {
                        setError(data.error || "Could not hear anything clearly. Try again.");
                        return;
                    }

                    // Put the transcribed text in the input and immediately order
                    setPrompt(data.text);
                    await submitOrderText(data.text);
                } catch (err) {
                    console.error(err);
                    setError("Voice transcription failed. Check your connection and try again.");
                } finally {
                    setIsTranscribing(false);
                }
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error(err);
            setError("Microphone access denied. Please allow mic permissions in your browser.");
        }
    };

    const isBusy = loading || isTranscribing;

    return (
        <div className="w-full max-w-2xl mx-auto mt-2 mb-6 px-4">
            <div className="p-4 rounded-2xl border border-neutral-800 bg-neutral-950/90 text-white shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <span className="text-sm font-semibold tracking-wide text-amber-400">
                        AI Smart Order Assistant
                    </span>
                    <span className="text-xs text-neutral-400">
                        Type or tap Mic — English &amp; Pidgin supported
                    </span>
                </div>

                <form onSubmit={handleAiOrder} className="flex flex-col sm:flex-row gap-2">
                    <div className="flex flex-1 gap-2">
                        <input
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={
                                isRecording
                                    ? "Listening... tap Stop when done"
                                    : isTranscribing
                                        ? "Transcribing your voice..."
                                        : "Tell us what you're craving or your budget..."
                            }
                            disabled={isBusy || isRecording}
                            className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                        />
                        <button
                            type="button"
                            onClick={toggleRecording}
                            disabled={isBusy}
                            title={isRecording ? "Stop recording" : "Speak your order"}
                            className={`px-3.5 py-2.5 rounded-xl font-semibold text-sm transition cursor-pointer shrink-0 ${isRecording
                                    ? "bg-red-600 hover:bg-red-500 text-white animate-pulse"
                                    : "bg-neutral-800 hover:bg-neutral-700 text-amber-400 border border-neutral-700"
                                }`}
                        >
                            {isRecording ? (
                                "Stop"
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-5 h-5"
                                >
                                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                    <line x1="12" x2="12" y1="19" y2="22" />
                                </svg>
                            )}
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={isBusy || isRecording || !prompt.trim()}
                        className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-neutral-700 disabled:text-neutral-400 text-black font-semibold text-sm transition cursor-pointer"
                    >
                        {isTranscribing
                            ? "Listening..."
                            : loading
                                ? "Thinking..."
                                : "Add with AI"}
                    </button>
                </form>

                {reply && (
                    <p className="mt-3 text-sm text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 rounded-xl px-3 py-2">
                        {reply}
                    </p>
                )}

                {error && (
                    <p className="mt-3 text-sm text-red-400 bg-red-950/40 border border-red-800/50 rounded-xl px-3 py-2">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
}