"use client";

import { useEffect } from "react";

const INJECT_URL = "https://cdn.botpress.cloud/webchat/v3.6/inject.js";
const CONFIG_URL =
  "https://files.bpcontent.cloud/2026/05/09/21/20260509211824-87ZZZH80.js";

declare global {
  interface Window {
    botpress?: {
      init: (config: unknown) => void;
      on: (event: string, callback: () => void) => void;
      config: (config: unknown) => void;
      open: () => void;
    };
  }
}

export function BotpressChat() {
  useEffect(() => {
    if (document.getElementById("botpress-inject")) return;

    const inject = document.createElement("script");
    inject.id = "botpress-inject";
    inject.src = INJECT_URL;
    inject.async = false;

    inject.onload = async () => {
      try {
        // Fetch latest config from Botpress CDN (bypasses browser cache of the embed script)
        const response = await fetch(`${CONFIG_URL}?t=${Date.now()}`, {
          cache: "no-store",
        });
        const configScript = await response.text();
        new Function(configScript)();
      } catch (error) {
        console.error("Failed to load Botpress config:", error);
        // Fallback to static script tag
        const fallback = document.createElement("script");
        fallback.src = `${CONFIG_URL}?t=${Date.now()}`;
        document.body.appendChild(fallback);
      }
    };

    document.body.appendChild(inject);
  }, []);

  return null;
}
