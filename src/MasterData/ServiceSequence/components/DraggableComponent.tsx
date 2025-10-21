// SuperRobustDnDGridBoardFinal2.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import DraggableComponentSkeleton from "./DraggableComponentSkeleton";
import NoResultFoundBox from "@saleor/components/NoResultsFoundBox";
import ButtonMui from "@saleor/components/ButtonMui";

/**
 * SuperRobustDnDGridBoardFinal2
 *
 * Props:
 * - initialContainers: [{ id, title?, items: [{ id, label, ... }] }]
 * - columnsDesktop: number (default 4)
 * - columnsMobile: number (default 2)
 * - capacity: number | null (optional, per-container capacity; null = unlimited)
 * - createOverflowContainer: boolean (default false) - if true, create new container for overflow
 * - onChange: (containers) => void
 * - renderItem: (item) => ReactNode
 * - minItemHeight: px (default 56)
 * - gap: px (default 12)
 */
const deepClone = v => JSON.parse(JSON.stringify(v));

/** find item by id across containers (robust) */
const findItemLocation = (containers, draggableId) => {
  for (let ci = 0; ci < containers.length; ci++) {
    const idx = containers[ci].items.findIndex(it => it.id === draggableId);
    if (idx !== -1) return { containerIndex: ci, itemIndex: idx };
  }
  return null;
};

/** droppable slot id format: `${containerId}::slot::${slotIndex}` */
const makeSlotId = (containerId, slotIndex) =>
  `${containerId}::slot::${slotIndex}`;
const parseSlotId = droppableId => {
  const parts = String(droppableId).split("::");
  return {
    containerId: parts[0] ?? "",
    slotIndex: Number.isFinite(Number(parts[2])) ? Number(parts[2]) : 0
  };
};

/** Insert immutably */
const insertAt = (arr, idx, item) => {
  const a = arr.slice();
  a.splice(idx, 0, item);
  return a;
};

/**
 * distributeOverflow:
 * When a container's items exceed capacity, attempt to push the overflow tail
 * into later containers that have space. If none and createOverflowContainer true,
 * create a new container and append overflow there. If none and createOverflowContainer false,
 * append overflow back to original container (preserve action).
 */
const distributeOverflow = (
  containers,
  startContainerIndex,
  capacity,
  createOverflowContainer
) => {
  if (capacity == null) return containers;
  const next = deepClone(containers);

  for (let i = startContainerIndex; i < next.length; i++) {
    const cur = next[i];
    if (cur.items.length <= capacity) continue;

    // Items beyond capacity (preserve order)
    let overflow = cur.items.slice(capacity);
    cur.items = cur.items.slice(0, capacity);

    // Try to distribute into later containers
    for (let j = i + 1; j < next.length && overflow.length > 0; j++) {
      const space = capacity - next[j].items.length;
      if (space > 0) {
        const take = overflow.splice(0, space);
        next[j].items.push(...take);
      }
    }

    if (overflow.length > 0) {
      if (createOverflowContainer) {
        // create a single new container with overflow
        const newId = `auto-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}`;
        next.push({ id: newId, title: "More", items: overflow });
        overflow = [];
      } else {
        // no place to put overflow & not allowed to create => put back to current container
        // (preserve user action rather than silently reject)
        cur.items.push(...overflow);
        overflow = [];
      }
    }
  }

  return next;
};

const normalizeInitial = (initialContainers = []) =>
  (initialContainers || []).map((c, i) => ({
    id: String(c.id ?? `c-${i}`),
    title: c.title ?? "",
    items: (c.items || []).map((it, j) => ({
      id: String(it.id ?? `${i}-${j}`),
      label: it.label ?? it.name ?? "Untitled",
      ...it
    }))
  }));

const DraggableComponent = ({
  initialContainers = [],
  columnsDesktop = 4,
  columnsMobile = 2,
  capacity = null,
  createOverflowContainer = false,
  onChange,
  renderItem,
  loading = false,
  noResultBox = false,
  maxSlotsLimit = 200,
  type,
  itemStyles = {}
}) => {
  const normalized = useMemo(() => normalizeInitial(initialContainers), [
    initialContainers
  ]);
  const [containers, setContainers] = useState(normalized);

  useEffect(() => setContainers(normalized), [normalized]);

  /** compute number of slots to render for a container:
   * - ensure all items are shown: at least items.length slots
   * - provide one extra slot for append -> items.length + 1
   * - if capacity defined, ensure capacity slots are visible (so user sees empties)
   * - always cap to maxSlotsLimit for safety
   */
  const getSlotCount = container => {
    const itemsCount = container.items.length;
    let slots = Math.max(itemsCount + 1, columnsDesktop); // at least one extra & look reasonable
    if (capacity != null) slots = Math.max(slots, capacity);
    // safety limit to avoid huge DOM
    slots = Math.min(slots, maxSlotsLimit);
    return slots;
  };

  const handleDragEnd = result => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    const srcSlotParsed = parseSlotId(source.droppableId);
    const dstSlotParsed = parseSlotId(destination.droppableId);

    // Work on clone
    const next = deepClone(containers);

    // Find exact source location by draggableId (robust)
    const srcLoc = findItemLocation(next, draggableId);
    if (!srcLoc) {
      // nothing to do (defensive)
      return;
    }
    const {
      containerIndex: srcContainerIndex,
      itemIndex: srcItemIndex
    } = srcLoc;

    // find destination container index
    const dstContainerIndex = next.findIndex(
      c => c.id === dstSlotParsed.containerId
    );
    if (dstContainerIndex === -1) return;

    // Convert slotIndex into a global array insertion index for destination container:
    // since each slot corresponds to the array position with the same index, simply:
    let destIndex = dstSlotParsed.slotIndex;
    // Bound destIndex to [0 .. items.length] (append allowed)
    destIndex = Math.min(
      Math.max(0, destIndex),
      next[dstContainerIndex].items.length
    );

    if (srcContainerIndex === dstContainerIndex) {
      // same container -> removal shifts indices. Adjust if necessary.
      let adjustedDest = destIndex;
      if (srcItemIndex < destIndex) adjustedDest = Math.max(0, destIndex);

      // remove and insert
      const [moved] = next[srcContainerIndex].items.splice(srcItemIndex, 1);
      next[srcContainerIndex].items.splice(adjustedDest, 0, moved);

      // capacity enforcement (if any)
      const after = distributeOverflow(
        next,
        srcContainerIndex,
        capacity,
        createOverflowContainer
      );
      setContainers(after);
      onChange?.(after);
      return;
    }

    // moving across containers
    const [movedItem] = next[srcContainerIndex].items.splice(srcItemIndex, 1);

    // Insert into destination at destIndex
    next[dstContainerIndex].items.splice(destIndex, 0, movedItem);

    // capacity enforcement starting from dstContainerIndex
    const after = distributeOverflow(
      next,
      dstContainerIndex,
      capacity,
      createOverflowContainer
    );
    setContainers(after);
    onChange?.(after);
  };

  // Styling: grid template columns responsive
  const gridTemplate = {
    xs: `repeat(${columnsMobile}, minmax(0, 1fr))`,
    md: `repeat(${columnsDesktop}, minmax(0, 1fr))`
  };

  return (
    <>
      {loading ? (
        <DraggableComponentSkeleton />
      ) : containers?.length > 0 ? (
        <>
          <DragDropContext onDragEnd={handleDragEnd}>
            <Stack sx={{ overflow: "hidden" }}>
              {containers.map(container => {
                const slotCount = getSlotCount(container);
                const slots = Array.from({ length: slotCount }, (_, i) => i);
                if (container.items.length > 0) {
                  return (
                    <Paper
                      key={container.id}
                      variant="outlined"
                      sx={{
                        px: "16px",
                        py: "12px",
                        backgroundColor: "#F1F1F1",
                        border: "1px solid #0000001A",
                        borderRadius: "16px"
                      }}
                    >
                      {container.title ? (
                        <Typography
                          fontSize={"16px"}
                          fontWeight={700}
                          sx={{
                            mb: 1,
                            color: "#000000",
                            fontFamily: "Poppins"
                          }}
                        >
                          {container.title}
                        </Typography>
                      ) : null}

                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: gridTemplate,
                          columnGap: 1,
                          rowGap: "16px",
                          alignItems: "start"
                        }}
                      >
                        {slots.map(slotIndex => {
                          const slotId = makeSlotId(container.id, slotIndex);
                          const item = container.items[slotIndex]; // may be undefined

                          return (
                            <Droppable
                              key={slotId}
                              droppableId={slotId}
                              direction="vertical"
                            >
                              {(dropProvided, dropSnapshot) => {
                                const isOccupied = Boolean(item);
                                const highlight = dropSnapshot.isDraggingOver;

                                return (
                                  <Box
                                    ref={dropProvided.innerRef}
                                    {...dropProvided.droppableProps}
                                    sx={{
                                      // minHeight: minItemHeight,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "start",
                                      borderRadius: "24px",
                                      border: highlight
                                        ? "1px dashed #9E9E9E"
                                        : "1px dashed transparent",
                                      backgroundColor: highlight
                                        ? "#EAEAEA"
                                        : "transparent",
                                      transition:
                                        "border-color 120ms ease, background-color 120ms ease",
                                      boxSizing: "border-box"
                                      // px: 0.5,
                                      // py: 0.5
                                    }}
                                  >
                                    {isOccupied ? (
                                      <Draggable
                                        key={item.id}
                                        draggableId={item.id}
                                        index={0}
                                      >
                                        {(dragProvided, dragSnapshot) => (
                                          <Box
                                            ref={dragProvided.innerRef}
                                            {...dragProvided.draggableProps}
                                            {...dragProvided.dragHandleProps}
                                            sx={{
                                              width: "100%",
                                              px: 3,
                                              py: 1,
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: "center",
                                              textAlign: "center",
                                              border:
                                                type === "Services" ||
                                                type === "Sub-Services"
                                                  ? `1.34px solid ${
                                                      dragSnapshot.isDragging
                                                        ? "#E67A51"
                                                        : "#0000001A"
                                                    }`
                                                  : type === "Top-Up"
                                                  ? `1.6px solid var(--Neutral-200, ${
                                                      dragSnapshot.isDragging
                                                        ? "#E67A51"
                                                        : "#D1D1D1"
                                                    })`
                                                  : "none",
                                              borderRadius: "24px",
                                              backgroundColor: dragSnapshot.isDragging
                                                ? "#FCF1ED"
                                                : "#FFFFFF",
                                              cursor: "grab",
                                              userSelect: "none",
                                              touchAction: "none", // helps mobile dragging
                                              WebkitUserDrag: "none",
                                              boxShadow: dragSnapshot.isDragging
                                                ? 3
                                                : "none",
                                              ...itemStyles,
                                              height: "48px"
                                              // overflow: "hidden",
                                            }}
                                            title={item.label}
                                          >
                                            <Typography
                                              sx={{
                                                overflow: "hidden",
                                                width: "100%",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                                height: "100%",
                                                fontSize: "18px",
                                                textAlign: "center",
                                                fontWeight: "400 !important",
                                                display: "flex",
                                                alignItems: "center",
                                                color: "black",
                                                justifyContent:
                                                  type === "Top-Up"
                                                    ? "start"
                                                    : "center",
                                                fontFamily:
                                                  "Poppins, system-ui, -apple-system, Segoe UI, Roboto"
                                              }}
                                            >
                                              {renderItem
                                                ? renderItem(item)
                                                : item.label}
                                            </Typography>
                                          </Box>
                                        )}
                                      </Draggable>
                                    ) : (
                                      <Box
                                        sx={{
                                          width: "100%",
                                          borderRadius: 1.5,
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                          color: "text.secondary",
                                          fontSize: 13,
                                          px: 1
                                        }}
                                      >
                                        {highlight ? "Drop here" : null}
                                      </Box>
                                    )}

                                    {/* must include placeholder for DnD internal spacing */}
                                    {dropProvided.placeholder}
                                  </Box>
                                );
                              }}
                            </Droppable>
                          );
                        })}
                      </Box>

                      {typeof capacity === "number" && (
                        <Typography
                          variant="caption"
                          sx={{ mt: 0.5, color: "text.secondary" }}
                        >
                          {container.items.length}/{capacity} items
                        </Typography>
                      )}
                    </Paper>
                  );
                }
              })}
            </Stack>
          </DragDropContext>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "flex-end",
              my: 2,
              gap: 2
            }}
          >
            <ButtonMui
              buttonType="tertiary"
              sx={{ borderRadius: "12px", fontWeight: "700 !important" }}
            >
              Cancel
            </ButtonMui>

            <ButtonMui
              sx={{ borderRadius: "12px", fontWeight: "700 !important" }}
            >
              Update
            </ButtonMui>
          </Box>
        </>
      ) : noResultBox ? (
        <NoResultFoundBox message={`No ${type} Found`} noSubtitle />
      ) : (
        <></>
      )}
    </>
  );
};

export default DraggableComponent;
