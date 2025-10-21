import {
  Box,
  Button,
  ClickAwayListener,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import React, { useEffect, useState } from "react";
import { useHistory } from "react-router";
import DataTable from "@saleor/components/DataTable/DataTable";
import { makeStyles } from "@material-ui/core";
import { Copy, Eye, Info, NotePencil, Phone } from "@phosphor-icons/react";
import { singleCustomer, useSingleCustomerQuery } from "../queries";
import { useLazyQuery } from "react-apollo";
import { first } from "lodash";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import moment from "moment";
import { globalFonts } from "@saleor/theme.ts";
import { customerSort } from "../../constants";

export interface CustomerPrototype {
  firstName: string;
  lastName: string;
  id: number;
  code: string;
  address: string;
  landmark: string;
  phone: string;
  email: string;
}

const useStyles = makeStyles(
  theme => ({
    tooltipLine: {
      display: "flex",
      gap: "0.5rem",
      paddingBottom: "0.3rem",
      cursor: "pointer"
    }
  }),
  { name: "CustomerTableContainer" }
);

const CustomerTable = ({
  rows,
  sortOrder,
  sortOrderBy,
  handleListSortChange,
  loading,
  ...props
}) => {
  const classes = useStyles();
  const [customerId, setCustomerId] = useState("");
  const notify = useNotifier();
  const intl = useIntl();
  const [pendingAction, setPendingAction] = useState<"call" | "copy" | null>();
  const [openTooltipId, setOpenTooltipId] = React.useState<string | null>(null);

  const handleTooltipToggle = (id: string) => {
    setOpenTooltipId(prev => (prev === id ? null : id));
  };

  // const [customerId, setCustomerId] = useState("");
  // const {
  //   data: customerData,
  //   loading: customerLoading,
  //   error: customerError,
  //   refetch
  // } = useSingleCustomerQuery({
  //   displayLoader: true,
  //   variables: {
  //     skip: !customerId,
  //     first: 1,
  //     filter: {
  //       customerId: customerId
  //     }
  //   }
  // });

  const [
    getCustomerPhone,
    { data: customerData, loading: customerLoading, error: customerError }
  ] = useLazyQuery(singleCustomer, { fetchPolicy: "network-only" });

  useEffect(() => {
    if (!customerData) return;

    const realPhone = customerData?.customers?.edges?.[0]?.node?.unmaskedPhone;

    if (realPhone) {
      if (pendingAction === "call") {
        window.location.href = `tel:${realPhone}`;
      } else if (pendingAction === "copy") {
        navigator.clipboard.writeText(realPhone);
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Copied to Clipboard",
            description: "Success Message",
            id: "numberCopiedSuccess"
          })
        });
      }
      setPendingAction(null);
    }
  }, [customerData]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenTooltipId(null);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  const columns = [
    {
      formatter: (row: CustomerPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: `${globalFonts.poppins} !important`, fontWeight: 500 }}
          >
            {row?.node.customerCode || "---"}
          </Typography>
        </Stack>
      ),
      name: "Customer ID",
      width: "140px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },
    {
      formatter: (row: CustomerPrototype): React.ReactElement => {
        function toTitleCase(str) {
          return str
            .toLowerCase()
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
        }
        let gender;
        const keysToMap = ["gender"];
        row?.node.extraData.forEach(({ key, value }) => {
          if (keysToMap.includes(key)) {
            gender = value;
          }
        });
        return (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontFamily: `${globalFonts.poppins} !important` }}
            >
              {`${gender === "MALE" ? "Mr." : "Ms."} ${toTitleCase(
                row?.node.firstName
              )} ${toTitleCase(row?.node.lastName)}`.trim()}
            </Typography>
          </Stack>
        );
      },
      name: "Name",
      key: "FIRST_NAME",
      width: "135px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },

    {
      formatter: (row: CustomerPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: `${globalFonts.poppins} !important` }}
          >
            {(() => {
              const address = row?.node?.defaultShippingAddress;
              if (!address) {
                return "NA";
              }

              const addressParts = [
                address.streetAddress1,
                address.streetAddress2,
                address.companyName
              ]
                .filter(Boolean)
                .join(", ");

              return addressParts || "---";
            })()}
          </Typography>
        </Stack>
      ),
      name: "Address",
      width: "180px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },
    {
      formatter: (row: CustomerPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: `${globalFonts.poppins} !important` }}
          >
            {(() => {
              const address = row?.node?.defaultShippingAddress;
              if (!address) {
                return "NA";
              }

              const addressParts = [
                address.cityArea,
                address.postalCode,
                address.city
              ]
                .filter(Boolean)
                .join(", ");

              return addressParts || "---";
            })()}
          </Typography>
        </Stack>
      ),
      name: "Area/Locality",
      width: "150px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },
      {
      formatter: (row: CustomerPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: `${globalFonts.poppins} !important` }}
          >
            {row?.node?.defaultShippingAddress?.companyName || "---"}
          </Typography>
        </Stack>
      ),
      name: "Landmark",
      width: "150px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },
    {
      formatter: (row: CustomerPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: `${globalFonts.poppins} !important` }}
          >
            {(() => {
              const address = row?.node?.defaultShippingAddress;
              if (!address) {
                return "NA";
              }
              return address.countryArea || "---";
            })()}
          </Typography>
        </Stack>
      ),
      name: "State",
      width: "140px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },
    {
      formatter: (row: CustomerPrototype): React.ReactElement => {
        const handleAction = async (
          action: "call" | "copy",
          customerId: string
        ) => {
          setPendingAction(action);
          await getCustomerPhone({
            variables: { first: 1, filter: { customerId } }
          });
        };

        return (
          <ClickAwayListener onClickAway={() => setOpenTooltipId(null)}>
            <Box display="inline-block">
              <Tooltip
                open={openTooltipId === row?.node?.id}
                disableFocusListener
                disableHoverListener
                disableTouchListener
                onClose={() => setOpenTooltipId(null)}
                title={
                  <Stack>
                    <Box
                      className={classes.tooltipLine}
                      onClick={() => {
                        handleAction("call", row?.node?.id);
                        setOpenTooltipId(null);
                      }}
                    >
                      <Phone size={22} color="#E77A50" />
                      <Typography variant="body1" color="#585858">
                        Call
                      </Typography>
                    </Box>
                    <Box
                      className={classes.tooltipLine}
                      onClick={() => {
                        handleAction("copy", row?.node?.id);
                        setOpenTooltipId(null);
                      }}
                    >
                      <Copy size={22} color="#E77A50" />
                      <Typography variant="body1" color="#585858">
                        Copy to Clipboard
                      </Typography>
                    </Box>
                  </Stack>
                }
                arrow
                placement="top"
                componentsProps={{
                  tooltip: {
                    sx: {
                      backgroundColor: "#ffffff",
                      border: "1px solid #C2C2C2",
                      boxShadow: "0px 4px 4px 0px #0000001F",
                      padding: "0.5rem 1rem 0.5rem 1rem",
                      "& .MuiTooltip-arrow": {
                        color: "#0b0b0bff"
                      }
                    }
                  }
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ textDecoration: "underline", cursor: "pointer" }}
                  onClick={e => {
                    e.stopPropagation(); // ✅ prevent ClickAwayListener from firing immediately
                    handleTooltipToggle(row?.node?.id);
                  }}
                >
                  {row?.node.maskedPhone}
                </Typography>
              </Tooltip>
            </Box>
          </ClickAwayListener>
        );
      },
      name: "Mobile",
      width: "140px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },
    {
      formatter: (row: CustomerPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontFamily: `${globalFonts.poppins} !important`,
            }}
          >
            {row?.node?.orders?.edges[0]?.node?.created
              ? moment(row?.node?.orders?.edges[0]?.node?.created).format("DD/MM/YY")
              : "---"}
          </Typography>
        </Stack>
      ),
      name: "Last Order",
      // key: customerSort.CREATED_ON,
      width: "110px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },

    // {
    //   formatter: (row: CustomerPrototype): React.ReactElement => (
    //     <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
    //       <Typography variant="body2">
    //         {row?.node.tags[0]?.name || "---"}
    //       </Typography>
    //     </Stack>
    //   ),
    //   name: "Registration Source",
    //   width: "200px"
    // },
    // {
    //   formatter: (row: CustomerPrototype): React.ReactElement => {
    //     let marketingSource;
    //     const keysToMap = ["marketing_source"];
    //     row?.node.extraData.forEach(({ key, value }) => {
    //       if (keysToMap.includes(key)) {
    //         marketingSource = value;
    //       }
    //     });
    //     return (
    //       <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
    //         <Typography variant="body2">{marketingSource || "---"}</Typography>
    //       </Stack>
    //     );
    //   },
    //   name: "Marketing Source",
    //   width: "150px"
    // },
    // {
    //   formatter: (row: CustomerPrototype): React.ReactElement => {
    //     let customerGSTIN;
    //     const keysToMap = ["customer_GSTIN"];
    //     row?.node.extraData.forEach(({ key, value }) => {
    //       if (keysToMap.includes(key)) {
    //         customerGSTIN = value;
    //       }
    //     });
    //     return (
    //       <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
    //         <Typography variant="body2">{customerGSTIN || "---"}</Typography>
    //       </Stack>
    //     );
    //   },
    //   name: "Customer GSTIN",
    //   width: "150px"
    // },
    // {
    //   formatter: (row: CustomerPrototype): React.ReactElement => {
    //     let remarks;
    //     const keysToMap = ["remarks"];
    //     row?.node.extraData.forEach(({ key, value }) => {
    //       if (keysToMap.includes(key)) {
    //         remarks = value;
    //       }
    //     });
    //     return (
    //       <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
    //         <Typography variant="body2">{remarks || "---"}</Typography>
    //       </Stack>
    //     );
    //   },
    //   name: "Remarks",
    //   width: "150px"
    // },
    // {
    //   formatter: (row: CustomerPrototype): React.ReactElement => {
    //     let barcode;
    //     const keysToMap = ["barcode"];
    //     row?.node.extraData.forEach(({ key, value }) => {
    //       if (keysToMap.includes(key)) {
    //         barcode = value;
    //       }
    //     });
    //     return (
    //       <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
    //         <Typography variant="body2">{barcode || "---"}</Typography>
    //       </Stack>
    //     );
    //   },
    //   name: "Barcode",
    //   width: "150px"
    // },
    // {
    //   formatter: (row: CustomerPrototype): React.ReactElement => {
    //     let defaultDiscount;
    //     const keysToMap = ["defaultDiscount"];
    //     row?.node.extraData.forEach(({ key, value }) => {
    //       if (keysToMap.includes(key)) {
    //         defaultDiscount = value;
    //       }
    //     });
    //     return (
    //       <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
    //         <Typography variant="body2">{defaultDiscount || "---"}</Typography>
    //       </Stack>
    //     );
    //   },
    //   name: "Default Discount",
    //   width: "150px"
    // },
    {
      formatter: (row: CustomerPrototype): React.ReactElement => (
        <Stack direction="row" spacing={1}>
          <Button
            sx={{
              fontWeight: "bold", // Apply a border-radius here
              color: "red",
              padding: "0px",
              minWidth: "0px !important"
            }}
            onClick={() => handleAction("edit", row.node.id)}
          >
            <NotePencil size={20} color="#737373" />
          </Button>
          <Button
            sx={{
              fontWeight: "bold", // Apply a border-radius here
              padding: "0px",
              minWidth: "0px !important"
            }}
            onClick={() => handleAction("view", row.node.id)}
          >
            <Eye size={20} color="#737373" />
          </Button>
        </Stack>
      ),
      name: (
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Action
          </Typography>
          <Tooltip
            title={
              <Stack>
                <Box className={classes.tooltipLine}>
                  <NotePencil size={22} color="#E77A50" />
                  <Typography variant="body1" color={"#585858"}>
                    Edit Customer
                  </Typography>
                </Box>
                <Box className={classes.tooltipLine}>
                  <Eye size={22} color="#E77A50" />
                  <Typography variant="body1" color={"#585858"}>
                    View Customer
                  </Typography>
                </Box>
              </Stack>
            }
            arrow
            placement="right"
            componentsProps={{
              tooltip: {
                sx: {
                  backgroundColor: "#ffffff",
                  border: "1px solid #C2C2C2",
                  boxShadow: "0px 4px 4px 0px #0000001F",
                  padding: "0.5rem 1rem 0.5rem 1rem",
                  "& .MuiTooltip-arrow": {
                    color: "#0b0b0bff"
                    // border: "1px solid #c2bebeff"
                  }
                }
              }
            }}
          >
            <Info size={20} color="#6B7280" />
          </Tooltip>
        </Stack>
      ),
      width: "100px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    },
    {
      formatter: (row: CustomerPrototype): React.ReactElement => {
        const maskEmail = (email: string | undefined): string => {
          if (!email) {
            return "";
          }
          const [localPart, domain] = email.split("@");
          const maskLength = Math.ceil(localPart.length / 2);
          const maskedLocalPart = localPart
            .slice(0, localPart.length - maskLength)
            .padEnd(localPart.length, "*");
          return `${maskedLocalPart}@${domain}`;
        };

        return (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontFamily: `${globalFonts.poppins} !important` }}
            >
              {row?.node.email}
            </Typography>
          </Stack>
        );
      },
      name: "Email ID",
      width: "140px",
      stylesHead: {
        backgroundColor: "#F6F6F6",
        paddingY: "1rem",
        fontFamily: "poppins",
        color: "#1D2433",
        fontSize: "14px"
      }
    }
  ];
  const navigate = useHistory();
  const handleAction = (action, id) => {
    if (action === "edit") {
      navigate.push(`/customers/edit/${id}`);
    } else {
      navigate.push(`/customers/profile/${id}`);
    }
  };
  return (
    <DataTable
      loading={loading}
      rows={rows}
      columns={columns}
      newTable
      sorted={true}
      sortOrder={sortOrder}
      sortOrderBy={sortOrderBy}
      handleSortChange={handleListSortChange}
      sx={{
         "&::-webkit-scrollbar": {
          height: 8
        },
      }}
    />
  );
};

export default CustomerTable;
