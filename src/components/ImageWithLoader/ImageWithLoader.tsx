import { Box, CircularProgress, IconButton } from "@mui/material";
import React, { useState } from "react";
import { XCircle } from "@phosphor-icons/react";
import CustomLoader from "../CustomLoader/CustomLoader";

type Props = {
  src: string;
  alt?: string;
  onClose?: () => void;
  height?: number;
  width?: number;
};

const ImageWithLoader: React.FC<Props> = ({
  src,
  alt = "",
  onClose,
  height = 50,
  width = 50,
  ...props
}) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  return (
    <Box
      position="relative"
      width={width}
      height={height}
      borderRadius={2}
      overflow="hidden"
      bgcolor="transparent"
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
    >
      {loading && (
        <Box
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          display="flex"
          alignItems="center"
          justifyContent="center"
          bgcolor="rgba(255,255,255,0.7)"
          zIndex={1}
        >
          <CustomLoader size={12} />
        </Box>
      )}

      {!error && (
        <Box
          component="img"
          src={src}
          alt={alt}
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
          sx={{
            width: "calc(100% - 15px)",
            height: "calc(100% - 15px)",
            objectFit: "cover",
            opacity: loading ? 0 : 1,
            transition: "opacity 0.4s ease-in-out",
            display: "block"
          }}
          {...props}
        />
      )}

      {error && (
        <Box
          position="absolute"
          width="100%"
          height="100%"
          display="flex"
          alignItems="center"
          justifyContent="center"
          color="error.main"
        >
          Failed to load image
        </Box>
      )}

      {/* {!loading && !error && onClose && ( */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          right: 0,
          //   backgroundColor: "rgba(0,0,0,0.4)",
          color: "white",
          //   "&:hover": {
          //     backgroundColor: "rgba(0,0,0,0.6)"
          //   },
          zIndex: 2
        }}
      >
        <XCircle
          size={16}
          color="red"
          style={{ cursor: "pointer" }}
          onClick={onClose}
        />
      </Box>
      {/* )} */}
    </Box>
  );
};

export default ImageWithLoader;
