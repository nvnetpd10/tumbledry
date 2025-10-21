import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography
} from "@mui/material";
import PackageInfoModal from "../PackageInfoModal"
import Tooltip from "@mui/material/Tooltip";
import React, { useCallback, useState } from "react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { makeStyles } from "@material-ui/core";
import useNavigator from "@saleor/hooks/useNavigator";
import { Info, Plus, SlidersHorizontal } from "@phosphor-icons/react";
import { globalFonts } from "@saleor/theme";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import { usePackagesListing, useServiceUnits } from "../../queries";
import DataTable from "@saleor/components/DataTable/DataTable";
import CustomPagination from "../CustomPagination";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import useUser from "@saleor/hooks/useUser.ts";
import TableSkeleton from "@saleor/components/TableSkeleton";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import { isUserAdmin } from "@saleor/misc";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import { useTheme } from "@material-ui/core";
import { packagesUrl } from "@saleor/packages/urls";
import { useParams } from "react-router";
import { availablePackageRows, customerPackageRows } from "../../data";
import { useCustomersListingQuery } from "@saleor/customer/views/queries.ts";
import { useCustomerSearchQuery } from "../../../customer/views/queries";
import { debounce } from "lodash";
import ViewAndAssignPopUp from "./ViewAndAssignPopUp";
import PackageListingFilterModal from "./PackageListingFilterModal";
import { packageFilterInitialState } from "../../constants";
import { getAllServiceIds } from "../../utils";

interface viewPackageListingTypes {
  name: string;
  description: string;
  popular: string;
  status: string;
  totCustomersOnPackage: string;
  packageValidity: string;
  services: string;
  customerWalletAmount: string;
  packageDiscount: string;
  activeOnStore: string;
  amount: string;
  voucher: string;
  isActive: boolean;
  isPopular: boolean;
  walletBalance: any;
}

const useStyles = makeStyles(
  theme => ({
    container: {
      backgroundColor: `${theme.palette.background.paper} !important`,
      height: "100% !important"
    },
    searchBarWrapper: {
      maxWidth: "300px !important",
      marginRight: `${theme.spacing(2)} !important`
    },
    searchBar: {
      maxWidth: "500px !important",
      // marginBottom: "10px !important",
      marginLeft: "0 !important",
      "& input": {
        height: "0.3rem !important"
      }
    },
    button: {
      // padding: "4px 12px !important",
      fontSize: "14px !important",
      display: "flex !important",
      gap: "0.5rem !important",
      fontFamily: `${globalFonts.poppins} !important`,
      fontWeight: 600,
      color: "#E77A50 !important",
      backgroundColor: "#E77A501F !important",
      borderRadius: "0.8rem !important"
    }
  }),
  {
    name: "Main"
  }
);

const getActiveFilters = (filter: any) => {
  const result: any = {};

  Object.entries(filter).forEach(([key, value]) => {
    if (typeof value === "string" && value.trim() !== "") {
      result[key] = value;
    } else if (typeof value === "boolean") {
      result[key] = value;
    } else if (Array.isArray(value) && value.length > 0) {
      result[key] = value;
    } else if (typeof value === "object" && value !== null) {
      const nested: any = {};
      Object.entries(value).forEach(([subKey, subValue]) => {
        if (typeof subValue === "string" && subValue.trim() !== "") {
          nested[subKey] = subValue;
        } else if (typeof subValue === "number" && subValue !== 0) {
          nested[subKey] = subValue;
        } else if (typeof subValue === "boolean") {
          nested[subKey] = subValue;
        }
      });
      if (Object.keys(nested).length > 0) {
        result[key] = nested;
      }
    } else if (typeof value === "number" && value !== 0) {
      result[key] = value;
    }
  });

  return result;
};

export const ViewAndAssignPackage = () => {
  const classes = useStyles();
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  const { user: currentUser, store } = useUser();
  const isAdmin = isUserAdmin(currentUser) || false;
  const theme = useTheme();
  const { id: customerId } = useParams();

  const handleNavigateAddPackage = () => {
    navigate("/packages/add-new-package");
  };

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [rowsPerPage2, setRowsPerPage2] = useState(10);
  const [searchValue, setSearchValue] = useState("");
  const [debouncedValue, setDebouncedValue] = React.useState("");
  const [openDialog, setOpenDialog] = useState<OpenDialogProps>({
    enable: false,
    title: null,
    message: null,
    dialog: null,
    submit: () => {},
    closeDialog: () => setOpenDialog(prev => ({ ...prev, enable: false })),
    props: {}
  });

  const [filtersApplied, setFiltersApplied] = useState(false);
  const [filter, setFilter] = useState(packageFilterInitialState);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [packageInfoModal, setPackageModalInfo] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState();

  const {
    data: serviceList,
    loading: serviceListLoading,
    error: serviceListError
  } = useServiceUnits({
    displayLoader: true,
    variables: {
      first: 50,
      filter: {
        serviceType: "PRIMARY"
      }
    }
  });

  const {
    data: customerList,
    loading: searchLoading,
    refetch: searchRefetch
  } = useCustomerSearchQuery({
    displayLoader: true,
    skip: !debouncedValue,
    variables: {
      first: 100,
      filter: {
        ...(debouncedValue.length > 0 ? { search: debouncedValue } : {}),
        ...(store?.id ? { store: [store?.id] } : {})
      }
    }
  });

  const {
    data: customerData,
    loading: customersListLoading,
    error: customersListError,
    loadMore: customersListLoadMoreData,
    refetch: customerRefetch
  } = useCustomersListingQuery({
    displayLoader: true,
    skip: !customerId,
    variables: {
      first: 1,
      filter: {
        customerId: [decodeURIComponent(customerId)],
        ...(store?.id ? { store: [store?.id] } : {})
      },
      packageFirst: 10
    }
  });

  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      setDebouncedValue(searchValue);
    }, 500),
    []
  );

  const handleBuyClick = (packageData: any) => {
    setOpenDialog({
      enable: true,
      title: "Assign Package",
      message: null,
      dialog: "payment",
      submit: () => {},
      closeDialog: () => setOpenDialog(prev => ({ ...prev, enable: false })),
      props: {
        packageData: packageData
      }
    });
  };

  const handleStatementClick = (packageData: any) => {
    setOpenDialog({
      enable: true,
      title: "Customer Statement",
      message: null,
      dialog: "statement",
      submit: () => {},
      closeDialog: () => setOpenDialog(prev => ({ ...prev, enable: false })),
      props: {
        packageData: packageData
      }
    });
  };

  const handleSavingClick = (packageData: any) => {
    setOpenDialog({
      enable: true,
      title: "Customer Saving",
      message: null,
      dialog: "saving",
      submit: () => {},
      closeDialog: () => setOpenDialog(prev => ({ ...prev, enable: false })),
      props: {
        packageData: packageData
      }
    });
  };

  const handleCloseDialog = () => {
    setOpenDialog(prev => ({ ...prev, enable: false }));
  };

  const handleSearch = (inputValue: string) => {
    if (inputValue.length > 0) {
      debouncedFetch(inputValue);
    }
  };

  const customerDetail = customerData?.customers?.edges[0].node;
  const customerAddress = `${customerDetail?.defaultShippingAddress
    ?.streetAddress1 || ""} ${customerDetail?.defaultShippingAddress
    ?.streetAddress2 || ""} ${customerDetail?.defaultShippingAddress?.city ||
    ""} ${customerDetail?.defaultShippingAddress?.countryArea || ""}`.trim();

  const storeDetail = customerData?.customers?.edges[0].node.client;
  const storeName = `${storeDetail?.clientCode ||
    ""}-${storeDetail?.clientName || ""}`;
  const storeAddress = `${storeDetail?.storeAddress?.streetAddress1 ||
    ""} ${storeDetail?.storeAddress?.streetAddress2 || ""} ${storeDetail
    ?.storeAddress?.city || ""} ${storeDetail?.storeAddress?.countryArea ||
    ""}`;

  React.useEffect(() => {
    if (customersListLoading) {
      return;
    }
    if (customersListError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Customer Fetch Error",
          description: customersListError,
          id: "customers_list_fetch_fail"
        })
      });
      return;
    }
  }, [customersListLoading]);

  const customerListData =
    customerList?.customers.edges.map(item => item.node) || [];

  const {
    data: packageListingData,
    loading: packageLoading,
    refetch,
    loadMore,
    error
  } = usePackagesListing({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      sortBy: {
        direction: "DESC",
        field: "CREATED"
      },
      filter: {
        ...(currentUser.staffType === "SUPER_ADMIN" ? {} : { store: [store?.id] }),
        ...(filtersApplied
          ? getActiveFilters({
              ...filter,
              validService: filter?.validService?.includes("All Services")
                ? getAllServiceIds(serviceList)
                : filter.validService
            })
          : {})
      }
    },
    onCompleted: () => {},
    onError: err => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Package Fetch Error",
          description: err,
          id: "package_fetch_error"
        })
      });
    }
  });

  function LoaderComponent() {
    const theme = useTheme();
    return (
      <Box sx={{ display: "flex" }}>
        <CircularProgress
          size={25}
          sx={{
            color: theme.palette.primary.main,
            "& svg": { margin: "0 !important" }
          }}
        />
      </Box>
    );
  }

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage;
    const totalRows = currentPage * rowsPerPage;
    const pageInfo = packageListingData?.packages?.pageInfo;

    if (
      totalRows >= packageListingData?.packages?.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      loadMore(
        (previousResults: any, fetchMoreResult: any) => {
          return {
            packages: {
              ...fetchMoreResult?.packages,
              edges: [
                ...previousResults?.packages?.edges,
                ...fetchMoreResult?.packages?.edges
              ]
            }
          };
        },
        {
          first: rowsPerPage,
          after: pageInfo?.endCursor
        }
      );
    }
    setPage(newPage);
  };

  const handleChangePage2 = (event: unknown, newPage: number) => {
    const currentPage = newPage;
    const totalRows = currentPage * rowsPerPage2;
    const pageInfo = packageListingData?.packages?.pageInfo;

    if (
      totalRows >= packageListingData?.packages?.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      loadMore(
        (previousResults: any, fetchMoreResult: any) => {
          return {
            packages: {
              ...fetchMoreResult?.packages,
              edges: [
                ...previousResults?.packages?.edges,
                ...fetchMoreResult?.packages?.edges
              ]
            }
          };
        },
        {
          first: rowsPerPage2,
          after: pageInfo?.endCursor
        }
      );
    }
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };

  const handleChangeRowsPerPage2 = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);
    setRowsPerPage2(rowsPerPageNew);
    setPage(0);
  };

  const packagesListing = packageListingData?.packages?.edges?.map(
    item => item.node
  );

  const visibleRows = React.useMemo(
    () =>
      (Array.isArray(packagesListing) ? [...packagesListing] : [])?.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, packagesListing]
  );

  const totalPages = packageListingData?.packages?.totalCount;

  const customerPackageColumn = [
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`,
              fontWeight: 600
            }}
            marginLeft="5px"
          >
            {row?.packageName || "--"}
          </Typography>
        </Stack>
      ),
      name: "Package Name",
      width: "190px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.orders || "--"}
          </Typography>
        </Stack>
      ),
      name: "Orders",
      width: "100px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.packageAmount || "--"}
          </Typography>
        </Stack>
      ),
      name: "Package Amount (in ₹)",
      width: "120px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.availableCredit || "--"}
          </Typography>
        </Stack>
      ),
      name: "Available credit (in ₹)",
      width: "150px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.validity || "--"}
          </Typography>
        </Stack>
      ),
      name: "Validity",
      width: "100px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.lastRecharge || "--"}
          </Typography>
        </Stack>
      ),
      name: "Last recharge",
      key: "LASTRECHARGE",
      width: "160px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.status || "--"}
          </Typography>
        </Stack>
      ),
      name: "Status",
      width: "100px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", paddingRight: "1rem" }}
        >
          {/* Example static buttons */}
          <ButtonMui
            variant="outlined"
            size="small"
            sx={{
              borderRadius: "0.5rem",
              backgroundColor: "#FDF2ED",
              border: "1px solid #0000001A",
              textTransform: "none",
              fontSize: "12px",
              fontFamily: `${globalFonts.poppins} !important`,
              color: "#E77A50",
              "&:hover": {
                backgroundColor: "#fde3d4"
              }
            }}
          >
            Recharge
          </ButtonMui>

          <ButtonMui
            variant="outlined"
            size="small"
            onClick={() => handleStatementClick(row)}
            sx={{
              borderRadius: "0.5rem",
              backgroundColor: "#FDF2ED",
              border: "1px solid #0000001A",
              textTransform: "none",
              fontSize: "12px",
              fontFamily: `${globalFonts.poppins} !important`,
              color: "#E77A50",
              "&:hover": {
                backgroundColor: "#fde3d4"
              }
            }}
          >
            Statement
          </ButtonMui>

          <ButtonMui
            variant="outlined"
            size="small"
            onClick={() => handleSavingClick(row)}
            sx={{
              borderRadius: "0.5rem",
              backgroundColor: "#FDF2ED",
              border: "1px solid #0000001A",
              textTransform: "none",
              fontSize: "12px",
              fontFamily: `${globalFonts.poppins} !important`,
              color: "#E77A50",
              "&:hover": {
                backgroundColor: "#fde3d4"
              }
            }}
          >
            Saving
          </ButtonMui>
        </Stack>
      ),
      name: (
        <Stack direction="row" spacing={1} alignItems="center">
          Action
          <Tooltip
            title={
              <Stack>
                <Typography
                  sx={{
                    fontFamily: `${globalFonts.poppins}`,
                    fontSize: "14px",
                    color: "#000000"
                  }}
                >
                  if the recharge button is{" "}
                  <span style={{ fontWeight: "bold" }}>disabled</span> that
                  means the package is inactive at{" "}
                  <span style={{ fontWeight: "bold" }}>store</span>
                </Typography>
              </Stack>
            }
            componentsProps={{
              tooltip: {
                sx: {
                  backgroundColor: "#ffffff",
                  boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
                  "& .MuiTooltip-arrow": {
                    color: "#0b0b0bff !important"
                  }
                }
              }
            }}
            placement="top"
            arrow
          >
            <Info size={20} color="#6B7280" style={{ marginLeft: "4px" }} />
          </Tooltip>
        </Stack>
      ),
      width: "200px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        fontWeight: 500,
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    }
  ];

  const availablePackageColumn = [
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              textDecoration: "Underline",
              fontWeight: 600,
              fontFamily: `${globalFonts.poppins} !important`,
              cursor: "pointer"
            }}
            marginLeft="5px"
          >
            {row?.packageName || "--"}
          </Typography>
        </Stack>
      ),
      name: "Package Name",
      width: "190px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.packageDescription || "--"}
          </Typography>
        </Stack>
      ),
      name: "Package Discription/ Benefits",
      width: "330px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.packageAmount || "--"}
          </Typography>
        </Stack>
      ),
      name: "Package Amount (in ₹)",
      width: "130px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        paddingLeft: 2,
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.packageDiscount || "--"}
          </Typography>
        </Stack>
      ),
      name: "Package Discount (in%)",
      width: "140px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 4,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        paddingLeft: 4,
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.customerWalletAmount || "--"}
          </Typography>
        </Stack>
      ),
      name: "Customer wallet Amount (in ₹)",
      width: "180px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 4,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        paddingLeft: 4,
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", paddingRight: "1rem" }}
        >
          <ButtonMui
            variant="outlined"
            size="small"
            onClick={() => handleBuyClick(row)} // Add this onClick handler
            sx={{
              border: "1px solid #0000001A",
              padding: "5px 20px",
              borderRadius: "0.5rem",
              backgroundColor: "#FDF2ED",
              textTransform: "none",
              fontSize: "14px",
              fontWeight: 400,
              fontFamily: `${globalFonts.poppins} !important`,
              color: "#E77A50",
              cursor: "pointer",
              "&:hover": {
                backgroundColor: "#fde3d4",
                border: "1px solid #E77A50"
              }
            }}
          >
            Buy
          </ButtonMui>
        </Stack>
      ),
      name: "Action",
      width: "160px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.voucher.map(item => item).join(", ") || "--"}
          </Typography>
        </Stack>
      ),
      name: "Voucher",
      width: "100px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", paddingRight: "1rem" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row.garments || "--"}
          </Typography>
        </Stack>
      ),
      name: "Garments",
      width: "100px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row?.services.map(item => item).join(", ") || "--"}
          </Typography>
        </Stack>
      ),
      name: "Services",
      width: "100px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row.packageValidity}
          </Typography>
        </Stack>
      ),
      name: "Package Validity",
      width: "160px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", paddingRight: "1rem" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row.voucherValidity}
          </Typography>
        </Stack>
      ),
      name: "Voucher Validity",
      width: "160px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    },
    {
      formatter: (row: viewPackageListingTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", paddingRight: "1rem" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontFamily: `${globalFonts.poppins} !important`
            }}
            marginLeft="5px"
          >
            {row.totCustOnPackage}
          </Typography>
        </Stack>
      ),
      name: "Total Customer on Package",
      width: "160px",
      stylesHead: {
        textAlign: "left",
        backgroundColor: "#F6F6F6",
        paddingLeft: 2,
        fontFamily: `${globalFonts.poppins} !important`,
        fontSize: "14px",
        color: "#000000 !important"
      },
      stylesBody: {
        fontSize: "14px",
        color: "#000000 !important"
      }
    }
  ];

  const handlePackageNameClick = (row) => {
    setSelectedRow(row);
    setPackageModalInfo(true);
  };

  const getColumns = (isAdmin: boolean) => {
    const columns = [
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              onClick={() => { handlePackageNameClick(row) }}
              variant="body2"
              sx={{
                fontSize: "14px",
                textDecoration: "underline",
                fontWeight: 700,
                fontFamily: `${globalFonts.poppins} !important`,
                cursor: "pointer"
              }}
              marginLeft="5px"
            >
              {row?.name || "--"}
            </Typography>
          </Stack>
        ),
        name: "Package Name",
        width: "190px",
        stylesHead: {
          textAlign: "left",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          fontSize: "14px",
          color: "#000000 !important"
        },
        stylesBody: {
          fontSize: "14px",
          border: "none",
          color: "#000000 !important"
        }
      },
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              onClick={() => { handlePackageNameClick(row) }}
              sx={{
                fontSize: "14px",
                textDecoration: row?.description ? "underline" : "none",
                fontWeight: 700,
                fontFamily: `${globalFonts.poppins} !important`,
                cursor: "pointer"
              }}
              marginLeft="5px"
            >
              {row?.description || "--"}
            </Typography>
          </Stack>
        ),
        name: "Package Discription/ Benefits",
        width: "290px",
        stylesHead: {
          textAlign: "left",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          fontSize: "14px",
          color: "#000000 !important"
        },
        stylesBody: {
          fontSize: "14px",
          border: "none",
          color: "#000000 !important"
        }
      },
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="5px"
            >
              {row?.amount || "0"}
            </Typography>
          </Stack>
        ),
        name: "Package Amount (in ₹)",
        width: "120px",
        stylesHead: {
          textAlign: "left",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          fontSize: "14px",
          color: "#000000 !important"
        },
        stylesBody: {
          fontSize: "14px",
          border: "none",
          color: "#000000 !important"
        }
      },
      ...(isAdmin
        ? [
            {
              formatter: (row: viewPackageListingTypes): React.JSX.Element => (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 600,
                      fontFamily: `${globalFonts.poppins} !important`,
                      textDecoration: row?.availableFor?.totalCount
                        ? "underline"
                        : "none"
                    }}
                    marginLeft="5px"
                  >
                    {row?.availableFor?.totalCount || "--"}
                  </Typography>
                </Stack>
              ),
              name: "Active On Stores",
              width: "120px",
              stylesHead: {
                textAlign: "left",
                backgroundColor: "#F6F6F6",
                paddingLeft: 2,
                fontFamily: `${globalFonts.poppins} !important`,
                fontWeight: 500,
                fontSize: "14px",
                color: "#000000 !important"
              },
              stylesBody: {
                fontSize: "14px",
                border: "none",
                color: "#000000 !important"
              }
            }
          ]
        : []),
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="5px"
            >
              {row?.discountPercent || "0"}
            </Typography>
          </Stack>
        ),
        name: "Package Discount (in %)",
        width: "140px",
        stylesHead: {
          textAlign: "left",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          fontSize: "14px",
          color: "#000000 !important"
        },
        stylesBody: {
          fontSize: "14px",
          border: "none",
          color: "#000000 !important"
        }
      },
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="5px"
            >
              {row?.walletBalance}
            </Typography>
          </Stack>
        ),
        name: "Customer Wallet Amount (in ₹)",
        width: "160px",
        stylesHead: {
          textAlign: "left",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          fontSize: "14px",
          color: "#000000 !important"
        },
        stylesBody: {
          border: "none",
          color: "#000000 !important"
        }
      },
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="5px"
            >
              {row?.packageService?.edges
                .map(item => item.node.service.name)
                .join(", ") || "--"}
            </Typography>
          </Stack>
        ),
        name: "Services",
        width: "170px",
        stylesHead: {
          textAlign: "left",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          fontSize: "14px",
          color: "#000000 !important"
        },
        stylesBody: {
          fontSize: "14px",
          border: "none",
          color: "#000000 !important"
        }
      },
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.jkarta} !important`
              }}
              marginLeft="5px"
            >
              {row?.validity || "Unlimited"}
            </Typography>
          </Stack>
        ),
        name: "Package Validity",
        width: "120px",
        stylesHead: {
          textAlign: "left",
          fontSize: "14px",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          color: "#000000 !important"
        },
        stylesBody: {
          border: "none",
          color: "#000000 !important"
        }
      },
      {
        formatter: (row: viewPackageListingTypes): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.jkarta} !important`
              }}
              marginLeft="5px"
            >
              {row?.activeCustomers || "--"}
            </Typography>
          </Stack>
        ),
        name: "Total Customers on Package",
        width: "170px",
        stylesHead: {
          textAlign: "left",
          backgroundColor: "#F6F6F6",
          paddingLeft: 2,
          fontFamily: `${globalFonts.poppins} !important`,
          fontWeight: 500,
          fontSize: "14px",
          color: "#000000 !important"
        },
        stylesBody: {
          border: "none",
          color: "#000000 !important"
        }
      },
      ...(isAdmin
        ? [
            {
              formatter: (row: viewPackageListingTypes): React.JSX.Element => (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 400,
                      fontFamily: `${globalFonts.jkarta} !important`
                    }}
                    marginLeft="5px"
                  >
                    {row?.isActive ? "Active" : "Inactive"}
                  </Typography>
                </Stack>
              ),
              name: "Status",
              width: "170px",
              stylesHead: {
                textAlign: "left",
                backgroundColor: "#F6F6F6",
                paddingLeft: 2,
                fontFamily: `${globalFonts.poppins} !important`,
                fontWeight: 500,
                fontSize: "14px",
                color: "#000000 !important"
              },
              stylesBody: {
                border: "none",
                color: "#000000 !important"
              }
            },
            {
              formatter: (row: viewPackageListingTypes): React.JSX.Element => (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 400,
                      fontFamily: `${globalFonts.jkarta} !important`
                    }}
                    marginLeft="5px"
                  >
                    {row?.isPopular ? "Yes" : "No"}
                  </Typography>
                </Stack>
              ),
              name: "Popular",
              width: "170px",
              stylesHead: {
                textAlign: "left",
                backgroundColor: "#F6F6F6",
                paddingLeft: 2,
                fontFamily: `${globalFonts.poppins} !important`,
                fontWeight: 500,
                fontSize: "14px",
                color: "#000000 !important"
              },
              stylesBody: {
                border: "none"
              }
            }
          ]
        : [])
    ];

    return columns;
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          flexDirection: {
            xs: "column", // Stacked layout for mobile
            sm: "row" // Inline layout for larger screens
          },
          gap: 2
        }}
      >
        {/* Search Bar */}
        <Box
          sx={{
            width: { xs: "100%", md: "75%" }
          }}
        >
          <AutoCompleteSearchBar
            options={customerListData || []}
            iconPosition="end"
            iconSize="24px"
            getOptionLabel={option => {
              return `${option?.firstName || ""} ${option?.lastName || ""} ${
                option?.phone
              } ${option?.client?.clientCode || ""} ${option
                ?.defaultShippingAddress?.streetAddress1 || ""} ${option
                ?.defaultShippingAddress?.streetAddress2 || ""} ${option
                ?.defaultShippingAddress?.city || ""} ${option
                ?.defaultShippingAddress?.cityArea || ""} ${option
                ?.defaultShippingAddress?.postalCode || ""} ${option
                ?.defaultShippingAddress?.countryArea || ""}`.trim();
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                paddingY: "3px !important",
                borderRadius: "0.8rem !important",
                paddingX: "0.5rem !important"
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "black !important"
              },
              "& .MuiAutocomplete-input": {
                fontSize: "14px",
                fontFamily: `${globalFonts.poppins}`
              }
            }}
            inputValue={searchValue || ""}
            noOptionsText={
              searchValue?.length > 0 && !searchLoading ? (
                "No results found"
              ) : (
                <LoaderComponent />
              )
            }
            // onFocus={() => {
            //   setAddressSearchInputValue("");
            //   setAddressSearchValue("");
            // }}
            handleOnChange={(_, newValue, reason) => {
              if (reason === "clear") {
                setSearchValue("");
                // handleStoreChange(null);
              }
              // else {
              //   handleSearch(newValue);
              //   // setSearchValue(
              //   //   `${newValue.clientCode || ""}`.trim()
              //   // );
              // }
            }}
            // icon={<HouseLine size={26} />}

            componentsProps={{
              paper: {
                sx: {
                  display: searchValue?.length > 0 ? "block" : "none",
                  overflowY: "auto",
                  borderRadius: "0px",
                  "& .MuiAutocomplete-listbox": {
                    paddingBottom: "0px"
                  },
                  // Scrollbar styles for WebKit browsers (Chrome, Edge, Safari)
                  "&::-webkit-scrollbar": {
                    width: "4px !important"
                  },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#f1f1f1",
                    borderRadius: "4px"
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#E77A50",
                    borderRadius: "4px"
                  },
                  "&::-webkit-scrollbar-thumb:hover": {
                    backgroundColor: "#d9663d"
                  },
                  // Firefox scrollbar support (optional)
                  scrollbarColor: "#E77A50 #f1f1f1",
                  scrollbarWidth: "thin"
                }
              }, // Directly control Paper elevation
              popupIndicator: { style: { display: "none" } },
              clearIndicator: {
                style: {
                  display: searchValue?.length > 0 ? "block" : "none"
                }
              }
            }}
            onInputChange={(_, newValue) => {
              setSearchValue(newValue);
              handleSearch(newValue);
            }}
            label="Search Customer By Name, Mobile No or Address"
            renderOption={(props, option) => {
              const addressParts = [
                option?.defaultShippingAddress?.streetAddress1,
                option?.defaultShippingAddress?.streetAddress2,
                option?.defaultShippingAddress?.cityArea,
                // option?.storeAddress?.postalCode,
                option?.defaultShippingAddress?.city
                // option?.storeAddress?.country
              ]
                .filter(Boolean)
                .join(", ");

              const id = option?.id;

              return (
                <li
                  {...props}
                  key={option.id}
                  className="hover-item"
                  style={{
                    listStyle: "none",
                    borderRadius: "0px",
                    transition: "all 0.3s",
                    borderBottom: "0.5px solid #D7D7D7"
                  }}
                  onClick={() => {
                    navigate(packagesUrl(id));
                    setSearchValue("");
                    setDebouncedValue("");
                  }}
                >
                  <Box sx={{ width: "100%", p: 1.5, cursor: "pointer" }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: "Poppins",
                        mb: 0.5
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontFamily: "Poppins",
                          fontSize: "16px"
                        }}
                      >
                        {option?.firstName || ""} {option?.lastName || ""}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: "14px",
                          fontFamily: "Poppins"
                        }}
                      >
                        {option?.phone &&
                          `${option?.phone
                            .slice(3, 9)
                            .replace(/\d/g, "X")}${option?.phone.slice(-4)}`}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: "14px",
                        fontFamily: "Poppins"
                      }}
                    >
                      {addressParts || "No Address Available"}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: "Poppins",
                        mb: 0.5
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: "14px",
                          fontFamily: "Poppins"
                        }}
                      >
                        {option?.defaultShippingAddress?.countryArea || ""}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: "14px",
                          fontFamily: "Poppins"
                        }}
                      >
                        {option?.client?.clientCode || ""}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Add this once, globally or near your component */}
                  <style>
                    {`
                .hover-item:hover {
                  background-color: #E77A50;
                  color: white;
                }

                .hover-item:hover * {
                  color: white !important;
                }
              `}
                  </style>
                </li>
              );
            }}
          />
        </Box>

        {/* Filters Section */}
        <Stack
          direction="row"
          justifyContent="flex-end"
          flexWrap="wrap"
          sx={{
            alignItems: "center",
            width: "100%",
            gap: 2
          }}
        >
          {/* <FilterSelectButton
            filterKey="service_type"
            label="Filter"
            menuItems={["All", "RSM", "FSM", "Stores"]}
            setFilterObject={() => {}}
            handleApply={() => {}}
            sx={{
              width: { xs: "100%", sm: "auto" }
            }}
          /> */}
          {!customerId && (
            <>
              <Button
                sx={{
                  border: "1px solid #000000",
                  padding: "6px 10px",
                  borderRadius: "12px",
                  alignItems: "center",
                  display: "flex",
                  color: "#444444",
                  gap: "3px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontFamily: "poppins",
                  textTransform: "none"
                }}
                onClick={() => setFilterDialogOpen(true)}
              >
                <Typography fontSize={12} fontFamily="poppins" fontWeight={600}>
                  Filters
                </Typography>
                <SlidersHorizontal size={24} />
              </Button>
              <ButtonMui
                className={classes.button}
                onClick={handleNavigateAddPackage}
                buttonType="primary"
                sx={{}}
              >
                <Plus weight="bold" />
                <Typography
                  sx={{
                    fontFamily: `${globalFonts.poppins} !important`,
                    fontSize: "14px",
                    fontWeight: 600
                  }}
                >
                  Add Package
                </Typography>
              </ButtonMui>
              <ExportButton
                exportId={""}
                buttonLabel="Export to Excel"
                // handleFunction={handleCustomerCountExport}
                isIcon={false}
                className={classes.button}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontSize: "14px",
                  fontWeight: 600
                }}
                // sx={{
                //   fontSize: "15.5px",
                //   height: "40px",
                //   width: "160px",
                //   background: "#fff",
                //   border: "2px solid #8A8A8A",
                //   borderRadius: "0.7rem",
                //   color: "#8A8A8A",
                //   "&:hover": {
                //     backgroundColor: "#f0f0f0",
                //     border: "1px solid #8A8A8A"
                //   }
                // }}
              />
            </>
          )}
          {/* <DateRangeSelector
          // label={"Created Date"}
          // dateRange={dateRange}
          // handleDateChange={handleDateChange}
          sx={{
            width: { xs: "100%", sm: "auto" },
            "& .MuiTypography-root": {
              fontSize: "0.750rem"
            }
          }}
        /> */}
        </Stack>
      </Stack>
      {!customerId ? (
        <>
          {packageLoading ? (
            <TableSkeleton />
          ) : visibleRows.length === 0 ? (
            <NoResultsFoundBox onRetry={refetch}></NoResultsFoundBox>
          ) : (
            <>
              <Box
                sx={{
                  border: "1px solid #E7E7E7",
                  borderRadius: "1.2rem",
                  overflow: "hidden"
                }}
              >
                <DataTable
                  rows={visibleRows}
                  columns={getColumns(isAdmin)}
                  newTable={true}
                  loading={packageLoading}
                />
              </Box>
              <CustomPagination
                count={totalPages}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </>
          )}
        </>
      ) : (
        <>
          {/* {packageLoading ? (
            <TableSkeleton rows={rowsPerPage} columns={columns.length} />
          ) : visibleRows.length === 0 ? (
            <NoResultsFoundBox onRetry={refetch}></NoResultsFoundBox>
          ) : ( */}
          <Stack spacing={5}>
            <Box display="flex" flexDirection="column" gap="1rem">
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  maxWidth: "40%"
                }}
              >
                {customersListLoading ? (
                  <LoaderComponent />
                ) : (
                  <>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontFamily: `${globalFonts.poppins}`
                      }}
                    >
                      Package Sold to{" "}
                      <span style={{ fontWeight: 600 }}>
                        {customerDetail?.firstName} {customerDetail?.lastName}
                      </span>
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontFamily: `${globalFonts.poppins}`
                      }}
                    >
                      {customerDetail?.phone}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontFamily: `${globalFonts.poppins}`
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>Address : </span>
                      {customerAddress}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontFamily: `${globalFonts.poppins}`
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{storeName} </span>
                      {storeAddress}
                    </Typography>
                  </>
                )}
              </Box>
              <Box
                sx={{
                  border: "1px solid #E7E7E7",
                  borderRadius: "1.2rem",
                  overflow: "hidden"
                }}
              >
                <DataTable
                  rows={customerPackageRows}
                  columns={customerPackageColumn}
                  newTable={true}
                  sorted={true}
                  // loading={packageLoading}
                />
              </Box>
              <CustomPagination
                count={totalPages}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Box>
            <Box display="flex" flexDirection="column" gap="1rem">
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  fontFamily: `${globalFonts.poppins}`
                }}
              >
                Available Packages for {customerDetail?.firstName}{" "}
                {customerDetail?.lastName}
              </Typography>
              <Box
                sx={{
                  border: "1px solid #E7E7E7",
                  borderRadius: "1.2rem",
                  overflow: "hidden"
                }}
              >
                <DataTable
                  rows={availablePackageRows}
                  columns={availablePackageColumn}
                  newTable={true}
                  sorted={true}
                  // loading={packageLoading}
                />
              </Box>
              <CustomPagination
                count={totalPages}
                page={page}
                onPageChange={handleChangePage2}
                rowsPerPage={rowsPerPage2}
                onRowsPerPageChange={handleChangeRowsPerPage2}
              />
              <ViewAndAssignPopUp
                openDialog={openDialog}
                setOpenDialog={setOpenDialog}
                handleClose={handleCloseDialog}
              />
            </Box>
          </Stack>
        </>
      )}
      <PackageListingFilterModal
        open={filterDialogOpen}
        handleClose={() => setFilterDialogOpen(false)}
        serviceList={serviceList}
        setFilter={setFilter}
        setFiltersApplied={setFiltersApplied}
      />
      <PackageInfoModal
      open={packageInfoModal}
      handleClose={() => setPackageModalInfo(false)}
      selectedRow={selectedRow}
      />
    </Stack>
  );
};
