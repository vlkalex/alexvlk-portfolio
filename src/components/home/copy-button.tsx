"use client";

import { useState } from "react";

interface CopyButtonProps {
  className: string;
  text: string;
}

export function CopyButton({ className, text }: Readonly<CopyButtonProps>) {
  const [label, setLabel] = useState("Copy the address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      setLabel("Select the address to copy it");
    }
  }

  return (
    <button type="button" className={className} onClick={copy}>
      {label}
    </button>
  );
}
