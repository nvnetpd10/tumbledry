import React from "react";
import { useEffect, useRef } from "react";

type ShadowRootProps = {
  html: string;
};

const ShadowWrapper = ({ html }: ShadowRootProps) => {
    const hostRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
    if (!hostRef.current || !html) return;

    // Avoid attaching shadow root more than once
    if (!hostRef.current.shadowRoot) {
      const shadowRoot = hostRef.current.attachShadow({ mode: "open" });
      shadowRoot.innerHTML = html;
    }
  }, [html]);

  return <div ref={hostRef} />;
};

export default ShadowWrapper;
