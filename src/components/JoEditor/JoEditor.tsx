import JoditEditor from "jodit-react";
import React, { useMemo, useRef, useState } from "react";

const JoEditor = ({ placeholder, height, ...props }) => {
  const editor = useRef(null);
  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "Start typings...",
      height
    }),
    [placeholder]
  );

  return (
    <JoditEditor
      ref={editor}
      {...props}
      config={config}
      tabIndex={1} // tabIndex of textarea
    />
  );
};

export default JoEditor;
