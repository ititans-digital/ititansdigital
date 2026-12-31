/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useState } from "react";
import { Explore } from "@/components/Explore";
import { Phone } from "@/components/Phone";

const platforms = [
  {
    id: "lsa",
    name: "Local Services Ads",
    line: "Shown above the other results. You pay when someone calls or messages you.",
  },
  { id: "search", name: "Google Search", line: "Be there when someone looks for the exact job you want." },
  { id: "maps", name: "Google Maps", line: "Your reviews, hours and a call button on the map." },
  {
    id: "chatgpt",
    name: "ChatGPT ads",
    line: "Your ad under the answer when someone asks ChatGPT for help.",
  },
  {
    id: "ai",
    name: "AI search",
    line: "Help assistants like ChatGPT and Gemini understand and mention you.",
  },
  { id: "apple", name: "Apple Maps", line: "Found by people who search on an iPhone." },
  { id: "bing", name: "Bing", line: "Found by people on Windows computers." },
  { id: "facebook", name: "Facebook", line: "Ads and posts in front of people in your area." },
  { id: "instagram", name: "Instagram", line: "Your best work, shown to people nearby." },
  { id: "reddit", name: "Reddit", line: "Useful answers where people ask for advice." },
  { id: "x", name: "X", line: "Quick tips and updates that keep your name around." },
  { id: "website", name: "Your website", line: "Where people decide to call you." },
  { id: "call", name: "Phone", line: "Every call answered, even at 2 am." },
  { id: "text", name: "Text", line: "A missed call gets a text right away." },
  { id: "email", name: "Email", line: "Past customers come back." },
];

export function Platforms({ children }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setActive((prev) => (prev + 1) % platforms.length), 4500);
    return () => clearInterval(timer);
  }, [playing]);
  const platform = platforms[active];
  return (
    <div className="plat">
      <div className="ptext">{children}</div>
      <div className="pphone">
        <Phone id={platform.id} />
      </div>
      <div className="ppick">
        <p className="plead" aria-live={playing ? "off" : "polite"}>
          <strong>{platform.name}.</strong> {platform.line}
        </p>
        <div className="pills" role="group" aria-label="Choose a platform">
          {platforms.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setPlaying(false);
                setActive(index);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
        <p className="pgo">
          <Explore pale />
          {playing && (
            <button type="button" className="pstop" onClick={() => setPlaying(false)}>
              Pause
            </button>
          )}
        </p>
        <p className="small">Example screens with a made-up business.</p>
      </div>
    </div>
  );
}
