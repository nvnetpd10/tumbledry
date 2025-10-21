import React, { useState, useEffect } from "react";
import IconButton from "@mui/material/IconButton";
import { CaretLeft, CaretRight, Info } from "@phosphor-icons/react";
import Box from "@mui/material/Box";
import { Card, Tooltip, Typography } from "@mui/material";
import { useCarouselBanners } from "../../queries";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import { globalFonts } from "@saleor/theme";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(() => ({
  tooltipStyling: {
    backgroundColor: "#FFBFA6 !important",
    color: "black !important",
    fontSize: "12px !important",
    width: "auto !important",
    maxWidth: "none !important",
    height: "30px !important",
    display: "flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    "& .MuiTooltip-arrow": {
      color: "#FFBFA6 !important"
    }
  }
}));

const Carousel = () => {
  const classes = useStyles();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(2.5);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  const notify = useNotifier();
  const intl = useIntl();

  useEffect(() => {
    const updateItemsToShow = () => {
      const width = window.innerWidth;
      if (width < 600) {
        setItemsToShow(1);
      } else if (width < 900) {
        setItemsToShow(1.5);
      } else {
        setItemsToShow(2.5);
      }
    };
    window.addEventListener("resize", updateItemsToShow);
    updateItemsToShow();
    return () => window.removeEventListener("resize", updateItemsToShow);
  }, []);

  const { data: imagesData } = useCarouselBanners({
    displayLoader: true,
    variables: { first: 10, filter: { type: "MARKETING" } },
    onError: () => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error fetching carousel banners",
          description: "Error message",
          id: "carouselBannersError"
        })
      });
    }
  });

  const images =
    imagesData?.banners?.edges?.map(item => item.node?.imageUrl) || [];

  // Duplicate slides for infinite loop
  const extendedImages = [
    ...images.slice(-Math.ceil(itemsToShow)), // last few at the beginning
    ...images,
    ...images.slice(0, Math.ceil(itemsToShow)) // first few at the end
  ];

  const totalSlides = extendedImages.length;
  const startIndex = Math.ceil(itemsToShow); // true first slide index

  // Reset index when at clones
  const handleTransitionEnd = () => {
    if (currentIndex >= images.length + startIndex) {
      setTransitionEnabled(false);
      setCurrentIndex(startIndex); // reset to first real slide
    } else if (currentIndex < startIndex) {
      setTransitionEnabled(false);
      setCurrentIndex(images.length + startIndex - 1); // reset to last real slide
    }
  };

  useEffect(() => {
    if (!transitionEnabled) {
      // re-enable transition after resetting
      requestAnimationFrame(() => setTransitionEnabled(true));
    }
  }, [transitionEnabled]);

  const handlePrev = () => {
    setCurrentIndex(prev => prev - 1);
  };

  const handleNext = () => {
    setCurrentIndex(prev => prev + 1);
  };

  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: "12px",
        width: "100%",
        position: "relative",
        marginY: "1rem",
        boxShadow: "none !important"
      }}
    >
      <Box sx={{ overflow: "hidden", width: "100%", borderRadius: "1rem" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.5rem"
            }}
          >
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Marketplace
            </Typography>
            <Tooltip
              title="Lorem Epsum"
              placement="right"
              arrow
              classes={{ tooltip: classes.tooltipStyling }}
            >
              <IconButton sx={{ padding: 0 }}>
                <Info size={24} color="#343330" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box sx={{ paddingLeft: "6rem", position: "relative" }}>
            <IconButton
              onClick={handlePrev}
              sx={{
                position: "absolute",
                top: "50%",
                left: "5px",
                transform: "translateY(-50%)"
              }}
            >
              <CaretLeft size={26} color="#4B5157" />
            </IconButton>
            <IconButton
              onClick={handleNext}
              sx={{
                position: "absolute",
                top: "50%",
                right: "5px",
                transform: "translateY(-50%)"
              }}
            >
              <CaretRight size={26} color="#4B5157" />
            </IconButton>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            padding: "0.5rem",
            paddingTop: "0",
            transition: transitionEnabled
              ? "transform 0.3s ease-in-out"
              : "none",
            transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)`,
            gap: "1rem"
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedImages.map((image, index) => (
            <Box
              key={index}
              sx={{
                flex: `0 0 calc(${100 / itemsToShow}%)`,
                overflow: "hidden"
              }}
            >
              <img
                src={image}
                alt={`carousel-${index}`}
                style={{ width: "100%", borderRadius: "1rem" }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Card>
  );
};

export default Carousel;
