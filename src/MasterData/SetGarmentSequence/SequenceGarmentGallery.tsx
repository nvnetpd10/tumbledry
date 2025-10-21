import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import {
  Box,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { SmileyXEyes } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import DialogMui from "@saleor/components/DialogMui/DialogMui";

const useStyles = makeStyles(
  theme => ({
    title: {
      fontSize: "1rem !important",
      padding: "18px 0 14px 10px"
    },
    box: {
      border: "1px solid rgba(220, 223, 228, 1)",
      borderRadius: 8,
      paddingLeft: "0.8rem !important",
      paddingRight: "0.8rem !important"
    },
    gridContainer: {
      //   borderTop: "1px solid rgba(220, 223, 228, 1)"
      //   rowGap: 10
    },
    caretEnabled: {
      color: "rgba(102, 112, 133, 1)",
      cursor: "pointer"
    },
    caretDisabled: {
      color: "rgba(0,0,0,0.26)"
    },
    cardContent: {
      textAlign: "center",
      padding: "0.8rem 0",
      display: "flex",
      paddingLeft: "0 !important",
      paddingRight: "0 !important",
      cursor: "pointer",
      borderStyle: "dotted"
    },
    cardSelected: {
      border: `1px solid ${theme.palette.primary.main}`
    },
    cardImage: {
      borderRadius: 12,
      width: 65,
      height: 65
    },
    productName: {
      fontWeight: 700,
      fontSize: "0.8rem !important",
      lineHeight: "21px !important",
      [theme.breakpoints.down("xs")]: {
        textAlign: "start"
      }
    },
    productPrice: {
      color: "rgba(128, 125, 126, 1)",
      fontSize: "11px !important",
      margin: "4px 2px !important"
    }
  }),
  { name: "sequenceGarmentGallery" }
);
const SequenceGarmentGallery = ({ products }) => {
  const classes = useStyles();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [openDialog, setDialog] = useState(false);

  // const [selectedProduct, setSelectedProduct] = useState(products[0].id);
  // const rowLength = window.innerWidth <= 600 ? 2 : 5;

  const rowLength = isMobile ? 2 : 5;
  const initialTopGarments = {};
  products.slice(0, 10).forEach((product, index) => {
    const key = `topGarments-${Math.floor(index / rowLength)}`;
    if (!initialTopGarments[key]) {
      initialTopGarments[key] = [];
    }
    initialTopGarments[key].push(product);
  });

  const initialBottomGarments = {};
  products.slice(10).forEach((product, index) => {
    const key = `bottomGarments-${Math.floor(index / rowLength)}`;
    if (!initialBottomGarments[key]) {
      initialBottomGarments[key] = [];
    }
    initialBottomGarments[key].push(product);
  });

  const [topGarments, setTopGarments] = useState(initialTopGarments);
  const [bottomGarments, setBottomGarments] = useState(initialBottomGarments);

  const handleDragEnd = (result: any) => {
    if (!result.destination) {
      return;
    }

    const { source, destination } = result;

    if (source.droppableId === destination.droppableId) {
      // Drag within the same list (Reordering)
      const sourceList = source.droppableId.includes("topGarments")
        ? topGarments[source.droppableId]
        : bottomGarments[source.droppableId];
      const reorderedList = reorderList(
        sourceList,
        source.index,
        destination.index
      );
      if (source.droppableId.includes("topGarments")) {
        setTopGarments({
          ...topGarments,
          [source.droppableId]: reorderedList
        });
      } else {
        setBottomGarments({
          ...bottomGarments,
          [source.droppableId]: reorderedList
        });
      }
    } else {
      // Drag between lists
      const sameGarmentRows = // check if drag happens in the same garment row
        (source.droppableId.includes("topGarments") &&
          destination.droppableId.includes("topGarments")) ||
        (source.droppableId.includes("topGarments") &&
          destination.droppableId.includes("topGarments"));

      const sourceList = source.droppableId.includes("topGarments")
        ? [...topGarments[`${source.droppableId}`]]
        : [...bottomGarments[`${source.droppableId}`]];

      const destinationList = destination.droppableId.includes("topGarments")
        ? [...topGarments[`${destination.droppableId}`]]
        : [...bottomGarments[`${destination.droppableId}`]];

      const [movedItem] = sourceList.splice(source.index, 1);

      if (destination.droppableId.includes("topGarments")) {
        let destinationIndex = destination.index;
        if (destination.index === rowLength) {
          // handle if box move in the last position
          destinationIndex = destinationIndex - 1;
        }
        const shiftedItem = destinationList[destinationIndex];

        // Remove the moved item from the destination list
        destinationList.splice(destinationIndex, 1);

        // Insert movedItem at the correct position
        destinationList.splice(destinationIndex, 0, movedItem);

        // Push the displaced item to the source list
        if (shiftedItem !== movedItem) {
          sourceList.push(shiftedItem);
        }
      } else {
        return; // Prevent dragging from top if it would drop below 10 items
      }

      if (sameGarmentRows) {
        if (source.droppableId.includes("topGarments")) {
          setTopGarments({
            ...topGarments,
            [source.droppableId]: sourceList,
            [destination.droppableId]: destinationList
          });
        } else {
          setBottomGarments({
            ...bottomGarments,
            [source.droppableId]: sourceList,
            [destination.droppableId]: destinationList
          });
        }
      } else {
        setTopGarments({
          ...topGarments,
          [destination.droppableId]: destinationList
        });
        setBottomGarments({
          ...bottomGarments,
          [source.droppableId]: sourceList
        });
      }
    }
  };

  const reorderList = (
    list: string[],
    startIndex: number,
    endIndex: number
  ) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  const RenderGarmentsList = ({
    items,
    droppableId
  }: {
    items: string[];
    droppableId: string;
  }) => (
    <Droppable
      // ignoreContainerClipping
      type="CARD"
      droppableId={droppableId}
      direction="horizontal"
      isCombineEnabled={false}
    >
      {provided => (
        <Grid
          {...provided.droppableProps}
          ref={provided.innerRef}
          className={classes.gridContainer}
          container
          sx={{
            margin: "1rem 0",
            overflow: "hidden",
            maxWidth: "100%"
          }}
        >
          {items.map((item: any, index) => (
            <Draggable key={item?.id} draggableId={item?.id} index={index}>
              {provided => (
                <Grid
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  item
                  xs={6}
                  sm={2.4}
                  md={2.4}
                  key={index}
                  sx={{ paddingRight: "0.8rem" }}
                >
                  <Container
                    maxWidth="xl"
                    className={`${classes.cardContent}`}
                    // onClick={() => {
                    //   setSelectedProduct(item.id);
                    // }}
                  >
                    <Stack direction="column" alignItems={"center"} spacing={2}>
                      <img
                        className={classes.cardImage}
                        src={item?.image}
                        alt={item?.name}
                      />
                      <CardContent
                        sx={{
                          alignItems: "start",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          marginLeft: "4px !important",
                          padding: "0 !important"
                        }}
                      >
                        <Typography
                          className={classes.productName}
                          variant="h6"
                          component="div"
                        >
                          {item?.name}
                        </Typography>
                      </CardContent>
                    </Stack>
                  </Container>
                </Grid>
              )}
            </Draggable>
          ))}
          <div style={{ height: 0 }}>{provided.placeholder}</div>
        </Grid>
      )}
    </Droppable>
  );

  const sortTopGarments = () => {
    // Combine all top garments into a single array
    const allGarments = Object.values(topGarments).flat();

    // Sort the combined array
    const sortedGarments = allGarments.sort((a, b) =>
      a.name.toLowerCase().localeCompare(b.name.toLowerCase())
    );

    // Divide the sorted array back into rows
    const newTopGarments = {};
    sortedGarments.forEach((product, index) => {
      const key = `topGarments-${Math.floor(index / rowLength)}`;
      if (!newTopGarments[key]) {
        newTopGarments[key] = [];
      }
      newTopGarments[key].push(product);
    });

    setTopGarments(newTopGarments);
  };

  return (
    <>
      <DialogMui openDialog={openDialog} onClose={()=>{setDialog(false)}}>
        <Box sx={{ padding: "0.5rem 1rem 1.5rem 1rem" }}>
          <Typography
            variant="h2"
            sx={{
              color: "#FCBC0C",
              fontSize: "22px",
              fontWeight: 700,
              width: "90%",
              textAlign: "center"
            }}
          >
            Are you sure you want to save these changes?
          </Typography>
          <Stack
            direction={"row"}
            spacing={2}
            justifyContent={"center"}
            alignItems={"center"}
            sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
          >
            <ButtonMui
              onClick={() => {
                setDialog(false);
              }}
              fullWidth
              buttonType={"primary"}
              sx={{ color: "#fff" }}
            >
              Yes
            </ButtonMui>
            <ButtonMui
              onClick={() => {
                setDialog(false);
              }}
              fullWidth
              buttonType={"secondary"}
            >
              Cancel
            </ButtonMui>
          </Stack>
        </Box>
      </DialogMui>
      <Container maxWidth="md" className={classes.box}>
        <Typography
          variant="h5"
          className={classes.title}
          sx={{
            marginBottom: "20px",
            textAlign: "start",
            paddingLeft: "0 !important",
            marginLeft: "0.6rem"
          }}
        >
          Drag and drop to the appropriate category and maintain the sequence of
          garments to appear in the order generation screen.
        </Typography>
        <DragDropContext onDragEnd={handleDragEnd}>
          <div>
            <Box
              sx={{
                border: "1px solid black",
                padding: "1rem 0.8rem 0.8rem 1.6rem"
              }}
            >
              <Stack
                direction={"row"}
                justifyContent={"flex-start"}
                spacing={2}
              >
                <Typography
                  sx={{ fontSize: "1rem", fontWeight: 700 }}
                  variant="body1"
                >
                  Set Top Garments{" "}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    padding: "0.2rem 0.5rem",
                    border: "1px solid black",
                    fontWeight: 700,
                    fontSize: "0.7rem"
                  }}
                >
                  10
                </Typography>
              </Stack>
              {Object.entries(topGarments).map(([key, value]) => (
                <RenderGarmentsList items={value} droppableId={key} />
              ))}
            </Box>
            <Stack
              direction={"column"}
              alignItems={"end"}
              sx={{ padding: "0.5rem 0.8rem 0.8rem 1.6rem" }}
            >
              <ButtonMui
                onClick={sortTopGarments}
                sx={{
                  marginBottom: "10px",
                  fontSize: "0.8rem",
                  margin: "0.5rem 0 0"
                }}
                buttonType={"primary"}
              >
                Sort sequence by alphabetical order
              </ButtonMui>
              {Object.entries(bottomGarments).map(([key, value]) => (
                <RenderGarmentsList items={value} droppableId={key} />
              ))}
            </Stack>
          </div>

          {/* <h3>Bottom Garments</h3>
          {Array.from({ length: Math.ceil(bottomGarments.length / 5) }).map(
            (_, index) => (
              <React.Fragment key={index}>
                {renderGarmentsList(
                  bottomGarments.slice(index * 5, index * 5 + 5),
                  `bottomGarments-${index}`
                )}
              </React.Fragment>
            )
          )} */}
        </DragDropContext>
        <Stack
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <ButtonMui
            buttonType={"primary"}
            onClick={() => {
              setDialog(true);
            }}
            sx={{
              fontSize: "1.1rem",
              color: "#fff",
              fontWeight: 600,
              margin: "0.5rem auto 1.5rem"
            }}
          >
            Update Garment Sequence
          </ButtonMui>
        </Stack>
      </Container>
    </>
  );
};

export default SequenceGarmentGallery;
