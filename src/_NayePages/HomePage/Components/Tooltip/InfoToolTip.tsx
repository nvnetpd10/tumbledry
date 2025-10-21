import * as React from 'react';
import Tooltip, { tooltipClasses, TooltipProps } from '@mui/material/Tooltip';
import { Info, TextAlignCenter } from "@phosphor-icons/react";
import { styled } from '@mui/material/styles';

// Define the custom styled tooltip
const ThisTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: '#f5f5f9',
    color: 'rgba(235, 77, 77, 0.87)',
    maxWidth: "9.3rem",
    fontSize: theme.typography.pxToRem(12),
    border: '1px solid #dadde9',
    whiteSpace: 'pre-wrap', 
    textAlign: 'center'
    // Ensures multi-line content wraps correctly
  },
}));

// Main component
export default function BasicTooltip(props: {
  title: string;
  placement?: "top" | "bottom" | "left" | "right";
  size?: string;
}) {
  return (
    <ThisTooltip title={props.title} placement={props.placement}>
      <Info color="#000000" size={props.size || 24} />
    </ThisTooltip>
  );
}
