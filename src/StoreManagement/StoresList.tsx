import React, { FC, useState } from "react";
import { makeStyles } from "@material-ui/core";
import {
  Box,
  Checkbox,
  FormControl,
  MenuItem,
  Popper,
  Select,
  Typography,
  useTheme
} from "@mui/material";
import { Stack } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { useHistory } from "react-router";
// import { storeListTableRows } from "./storeManagementJson";
import SearchBarCreateOrder from "../CreateOrder/SearchBarCreateOrder";
import StoreListTable from "./components/StoreListTable";
import { StoreAction } from "./StoreActions";
import { useStoreList } from "./queries";
import { debounce } from "lodash";
import { useCallback } from "react";
import { useclientExport } from "./mutations";
import { Task } from "@saleor/containers/BackgroundTasks/types";
import useBackgroundTask from "@saleor/hooks/useBackgroundTask";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import { DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import { ExportScope, FileTypesEnum } from "@saleor/types/globalTypes";

export interface storeListType {
  store_code: string;
  store_name: string;
  fo_name: string;
  subscription: string;
  store_status: string;
  renews: string;
  billing_amc: number;
  City: string;
  customers: number;
  action: Array<{ name: string; enable: boolean; color: string }>;
}

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      },
      border: "2px solid rgba(220, 223, 228, 1)",
      color: "#000"
    },
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
    },
    selectedText: {
      color: theme.palette.primary.main,
      fontWeight: "bold"
    }
  }),
  { name: "StoreList" }
);

const StoresList: FC = () => {
  const classes = useStyles();
  const theme = useTheme();
  const navigate = useHistory();
  const notify = useNotifier();
  const intl = useIntl();

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isReversing, setIsReversing] = useState<boolean>(false);
  const [currentCursor, setCurrentCursor] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [exportId, setExportId] = useState<string | null>("");
  const [filters, setFilters] = useState({});

  const filter = {
    created: {
      gte: dateRange?.startDate
        ? moment(dateRange.startDate).format("YYYY-MM-DD")
        : undefined,
      lte: dateRange?.endDate
        ? moment(dateRange.endDate).format("YYYY-MM-DD")
        : undefined
    },
    search: searchTerm,
    ...filters
  };

  const { data, loading, refetch, error } = useStoreList({
    displayLoader: true,
    variables: {
      after: !isReversing ? currentCursor : null,
      before: isReversing ? currentCursor : null,
      filter,
      first: !isReversing ? rowsPerPage : null,
      last: isReversing ? rowsPerPage : null,
      sortBy: {
        direction: "ASC",
        field: "NAME"
      }
    }
  });

  const handleConfirm = async () => {
    try {
      const response = await exportToExcel({
        variables: {
          input: {
            fileType: FileTypesEnum.CSV,
            scope: ExportScope.ALL,
            // filter: {...filter}
          }
        }
      });
    } catch (error) {
      console.log(error);
    }
  };

  const [exportToExcel, { loading: exportToExcelLoading }] = useclientExport({
    onCompleted: exportToExcelData => {
      if (exportToExcelData?.clientExport?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: exportToExcelData?.clientExport?.exportErrors[0]?.message
        });
      } else {
        setExportId(exportToExcelData?.clientExport?.exportFile?.id);
        notify({
          text: intl.formatMessage({
            id: "exported",
            defaultMessage: "Export request sent successfully. Please wait ..."
          })
        });
      }
    },
    onError: error => {
      console.log("Mutation Error:", error);
    }
  });

  // const {
  //   data: exportedData,
  //   loading: dataLoading,
  //   error: exportError
  // } = useExportFile({
  //   displayLoader: true,
  //   variables: {
  //     skip: !exportId,
  //     id: exportId
  //   },
  //   onCompleted: data => {
  //     if (data?.exportFile?.url) {
  //       window.open(data.exportFile.url, "_blank");
  //     }
  //   }
  // });

  const storeList = data?.clients?.edges || [];
  const pageInfo = data?.clients?.pageInfo || {};

  const debouncedSearch = useCallback(
    debounce((searchValue: string) => {
      setSearchTerm(searchValue);
    }, 500),
    []
  );

  const columns = React.useMemo(
    () => [
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="0px !important"
            >
              {row?.node?.clientCode}
            </Typography>
          </Stack>
        ),
        name: "Store Code",
        width: "90px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingTop: "16px !important",
          paddingBottom: "16px !important",
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.clientName}
            </Typography>
          </Stack>
        ),
        name: "Store Name",
        width: "90px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          backgroundColor: "rgba(220, 223, 228, 0.2) !important",
          fontSize: "14px !important",
          fontWeight: "600 !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.storeOwner}
            </Typography>
          </Stack>
        ),
        name: "FO Name",
        width: "102px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          backgroundColor: "rgba(220, 223, 228, 0.2) !important",
          fontSize: "14px !important",
          fontWeight: "600 !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.subscription?.name}
            </Typography>
          </Stack>
        ),
        name: "Subscription Name",
        width: "120px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.status}
            </Typography>
          </Stack>
        ),
        name: "Store Status",
        width: "100px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.subscription?.subscriptionType}
            </Typography>
          </Stack>
        ),
        name: "Renews",
        width: "100px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.subscription?.priceAmount}
            </Typography>
          </Stack>
        ),
        name: "Billing Amount",
        width: "120px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.storeAddress?.city}
            </Typography>
          </Stack>
        ),
        name: "City",
        width: "100px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "14px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.node?.totalCustomers}
            </Typography>
          </Stack>
        ),
        name: "Customers",
        width: "100px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
      {
        formatter: (row: storeListType): React.ReactNode => (
          <StoreAction
            row={{
              action: row?.node?.actionableStatus?.map(status => {
                let color = ["trial", "live", "revive", "resell"].includes(
                  status
                )
                  ? "green"
                  : "red";

                return {
                  enable: true,
                  name: status,
                  color,
                  clientName: row?.node?.clientName,
                  id: row?.node?.id
                };
              })
            }}
            refetch={refetch}
          />
        ),
        name: "Action",
        width: "230px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "14px !important",
          fontWeight: "600 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      }
    ],
    []
  );

  return (
    <Box>
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
      >
        <Typography
          sx={{
            fontSize: 32,
            fontWeight: 700,
            textAlign: "start",
            marginBottom: 0.4,
            fontFamily: "inter"
          }}
          variant="h2"
        >
          Store Management
        </Typography>
        <ButtonMui
          sx={{
            fontSize: "15.5px",
            marginRight: 1,
            fontFamily: "inter",
            [theme.breakpoints.down("sm")]: { maxWidth: "150px" }
          }}
          buttonType="primary"
          onClick={() => navigate.push("/store-management/add-new-store")}
        >
          Add New Store
        </ButtonMui>
      </Stack>
      <SearchBarCreateOrder
        handleOnChange={e => debouncedSearch(e.target.value)}
        placeholder="Search by store code/name or subscription name"
        className={classes.searchBar}
      />
      {error && !data?.clients?.edges ? (
        <Typography>There is some error in Api Call.</Typography>
      ) : (
        <StoreListTable
          rows={storeList}
          columns={columns}
          pageInfo={pageInfo}
          refetch={refetch}
          setRowsPerPage={setRowsPerPage}
          setIsReversing={setIsReversing}
          setCurrentCursor={setCurrentCursor}
          rowsPerPage={rowsPerPage}
          totalCount={data?.clients?.totalCount}
          loading={loading}
          handleConfirm={handleConfirm}
          setFilters={setFilters}
          setDateRange={setDateRange}
          dateRange={dateRange}
          exportToExcelLoading={exportToExcelLoading}
          exportId={exportId}
        />
      )}
    </Box>
  );
};

export default StoresList;
