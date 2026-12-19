"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ShareCard({ url, name }: { url: string; name: string }) {
  const [showOptions, setShowOptions] = useState(false);
  const title = `Tarjeta de contacto de ${name}`;
  const encodedUrl = encodeURIComponent(url);

  async function share() {
    if (navigator.share && !showOptions) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    setShowOptions(!showOptions);
  }

  return (
    <>
      <Button
        id="vcard-share"
        type="button"
        className="w-full bg-blue-700 text-white hover:bg-blue-800"
        onClick={share}
        aria-expanded={showOptions}
      >
        <Share2 size={18} /> Compartir tarjeta
      </Button>
      {showOptions && (
        <div className="mt-3 flex flex-wrap justify-center gap-x-4 text-sm font-medium">
          <a
            id="vcard-share-whatsapp"
            href={`https://wa.me/?text=${encodeURIComponent(title)}%0A${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 hover:underline"
          >
            WhatsApp
          </a>
          <a
            id="vcard-share-email"
            href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodedUrl}`}
            className="py-3 hover:underline"
          >
            Correo
          </a>
          <a
            id="vcard-share-facebook"
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 hover:underline"
          >
            Facebook
          </a>
        </div>
      )}
    </>
  );
}
