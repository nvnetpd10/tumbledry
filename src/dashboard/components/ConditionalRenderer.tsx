import React, { ReactNode } from "react";

// ConditionalRenderer.jsx
type ConditionalRendererProps = {
  condition: boolean;
  componentIfTrue: ReactNode;
  componentIfFalse?: ReactNode;
};

const ConditionalRenderer: React.FC<ConditionalRendererProps> = ({
  condition,
  componentIfTrue,
  componentIfFalse = null
}) => {
  return <>{condition ? componentIfTrue : componentIfFalse}</>;
};

export default ConditionalRenderer;
