export type IThemeColors = Record<
  "primary" | "secondary" | "error" | "paperBorder" | "autofill" | "grayMenu",
  string
> & {
  background: Record<
    | "default"
    | "paper"
    | "gray"
    | "grayCard"
    | "lightBlue"
    | "lightPink"
    | "lightGreen"
    | "lightOrange",
    string
  >;
} & {
  checkbox: Record<"default", string>;
} & {
  divider: string;
} & {
  font: Record<
    | "white"
    | "default"
    | "gray"
    | "white"
    | "button"
    | "textButton"
    | "textDisabled"
    | "outlineButton"
    | "textColor",
    string
  >;
} & {
  gray: Record<"default" | "disabled" | "dark", string>;
} & {
  input: Record<
    | "default"
    | "border"
    | "disabled"
    | "disabledBackground"
    | "disabledText"
    | "error"
    | "text"
    | "textHover",
    string
  >;
} & {
  theme: "dark" | "light";
} & {
  pieChart: Record<"slice1" | "slice2", string>;
};

export const dark: IThemeColors = {
  autofill: "#5D5881",
  background: {
    default: "#1D1E1F",
    paper: "#2E2F31",
    gray: "#F4F4F4",
    grayCard: "#F5F5F5",
    lightGreen: "#EFFDF4",
    lightOrange: "#FEF7ED",
    lightBlue: "#EFF8FF",
    lightPink: "#FEF0ED"
  },
  checkbox: {
    default: "#FFFFFF"
  },
  divider: "#252728",
  error: "#C22D74",
  font: {
    white: '#ffffff',
    button: "#ffffff",
    default: "#FCFCFC",
    gray: "#9E9D9D",
    outlineButton: "#EFF5F8",
    textButton: "#FFFFFF",
    textDisabled: "#FCFCFC",
    textColor: "#FCBC0C"
  },
  gray: {
    default: "#ffffff",
    disabled: "rgba(32, 33, 36, 0.6)",
    dark: "#DEDEDE"
  },
  input: {
    border: "#9d9d9d",
    default: "#25262A",
    disabled: "#393939",
    disabledBackground: "#292A2D",
    disabledText: "#9D9D9D",
    error: "#8C2054",
    text: "#FCFCFC",
    textHover: "#616161"
  },
  paperBorder: "#252728",
  primary: "#E77A50",
  secondary: "#1D1E1F",
  grayMenu: "#DEDEDE",
  theme: "dark",
  pieChart: {
    slice1: "#298B93",
    slice2: "#D0A62E"
  }
};

export const light: IThemeColors = {
  autofill: "#f4f6c5",
  background: {
    default: "#252525", // "#f1f1f1"
    paper: "#ffffff",
    gray: "#F4F4F4",
    grayCard: "#F5F5F5",
    lightGreen: "#EFFDF4",
    lightOrange: "#FEF7ED",
    lightBlue: "#EFF8FF",
    lightPink: "#FEF0ED"
  },
  checkbox: {
    default: "#616161"
  },
  divider: "#EAEAEA",
  error: "#FF0000",
  font: {
    white: "#ffffff",
    button: "#FFFFFF",
    default: "#212636",
    gray: "#616161",
    outlineButton: "#1D1E1F",
    textButton: "#06847B",
    textDisabled: "#616161",
    textColor: "#FCBC0C"
  },
  gray: {
    default: "rgba(255, 255, 255, 1)",
    disabled: "rgba(216, 216, 216, 0.3)",
    dark: "#DEDEDE"
  },
  input: {
    border: "#E5E5E5",
    default: "#FFFFFF",
    disabled: "#EAEAEA",
    disabledBackground: "#F4F4F4",
    disabledText: "#9D9D9D",
    error: "#FF0000",
    text: "#212636",
    textHover: "#616161"
  },
  paperBorder: "#EAEAEA",
  primary: "#E77A50",
  secondary: "#FCBC0C66",
  grayMenu: "#DEDEDE",
  theme: "light",
  pieChart: {
    slice1: "#298B93",
    slice2: "#D0A62E"
  }
};
