import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import DraggableComponent from "./DraggableComponent";
import DraggableComponentSkeleton from "./DraggableComponentSkeleton";
import SuperRobustDnDGridBoardFinal2 from "./DraggableComponent";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";

const ServiceSubserviceTopupContainer = ({
  type = "Services",
  data = [],
  loading = false
}) => {
  const [value, setValue] = React.useState<string>("0");
  return (
    <Box>
      {(type === "Services" || type === "Top-Up") && (
        <>
          <DraggableComponent
            initialContainers={[
              {
                id: "services",
                title: type || "",
                items: data?.map(item => ({
                  id: item.node.id,
                  label: item.node.name
                }))
              }
            ]}
            type={type}
            // data={data}
            loading={loading}
            {...(type === "Top-Up"
              ? {
                  renderItem: item => (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-start",
                        alignItems: "center",
                        borderRadius: "24px",
                        height: "100%"
                      }}
                    >
                      <Box
                        sx={{
                          px: 1.5,
                          py: 1,
                          width: { xs: "100px", sm: "150px", md: "150px" },
                          overflow: "hidden",
                          borderTopLeftRadius: "24px",
                          borderBottomLeftRadius: "24px",
                          height: "100%",
                          backgroundColor: "#FEF7ED",
                          fontSize: "15px",
                          textAlign: "start",
                          fontWeight: 500,
                          justifyContent: "center",
                          display: "flex",
                          flexDirection: "column"
                        }}
                      >
                        <span
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            display: "block", // or inline-block
                            width: "100%",
                            color: "black"
                          }}
                        >
                          {item.label}
                        </span>
                      </Box>
                      <Divider
                        orientation="vertical"
                        sx={{ height: "15px", ml: 0.5, mr: 1 }}
                      />
                      <InputTextMui
                        valueType="number-positive-no-decimal"
                        placeholder="0"
                        // value={value}
                        onWheel={() => {
                          return;
                        }}
                        // onChange={e => setValue(e.target.value)}
                        sx={{
                          marginLeft: 1,
                          "& input": {
                            borderRadius: "0px",
                            color: "#6C7280",
                            width: "90%"
                          },
                          "& .MuiInputBase-input": {
                            overflow: "auto",
                            p: 0.1
                          },
                          "&.MuiOutlinedInput-root": {
                            boxShadow: "none"
                          },
                          "& .MuiOutlinedInput-notchedOutline": {
                            border: "none"
                          },
                          "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: "none"
                          },
                          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: "none"
                          },
                          "& .MuiInputBase-input::placeholder": {
                            color: "#6C7280 !important",
                            fontSize: "15px !important",
                            fontWeight: 500
                          }
                        }}
                      />
                    </Box>
                  ),
                  itemStyles: {
                    p: 0
                  }
                }
              : {})}
            noResultBox={true}
            columnsDesktop={1}
            columnsMobile={1}
          />
        </>
      )}
      {type === "Sub-Services" && (
        <DraggableComponent
          initialContainers={
            data?.map(service => {
              return {
                id: service?.node?.id,
                title: `${service?.node?.name} Sub-services`,
                items:
                  service?.node?.subServices?.edges?.map(subService => ({
                    id: subService?.node?.id,
                    label: subService?.node?.name
                  })) || [] // fallback to empty array if edges is undefined
              };
            }) || []
          } // fallback to empty array if data is undefined
          loading={loading}
          type={type}
          columnsDesktop={1}
          columnsMobile={1}
          noResultBox
        />
      )}
    </Box>
  );
};

export default ServiceSubserviceTopupContainer;
