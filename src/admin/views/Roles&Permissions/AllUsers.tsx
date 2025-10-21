import React, { useState } from "react";
import SearchBarMui from "@saleor/components/SearchBarMui";
import {
  Box,
  Stack,
  TablePagination,
  Typography,
  useTheme
} from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { Plus } from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core";
import DataTable from "@saleor/components/DataTable/DataTable";
import { rolesData } from "../../adminJson";
import { RoleAction } from "./RolesAction";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import useRouter from "use-react-router";

const useStyles = makeStyles(
  () => ({
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginRight: "1rem",
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      }
    },
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    }
  }),
  { name: "AllUser" }
);

interface allUserRolesType {
  role: string;
  user_name: string;
  created_date: string;
  action: string;
}

const columns = [
  {
    formatter: (row: allUserRolesType): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px", fontWeight: 700, border: "none" }}
          marginLeft="5px"
        >
          {row?.role}
        </Typography>
      </Stack>
    ),
    name: "Role",
    width: "auto",
    border: "unset",
    stylesHead: {
      background: "rgb(246, 247, 249)",
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)"
    }
  },
  {
    formatter: (row: allUserRolesType): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.user_name}
        </Typography>
      </Stack>
    ),
    name: "User Name",
    width: "auto",
    border: "unset",
    stylesHead: {
      background: "rgb(246, 247, 249)",
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)"
    }
  },
  {
    formatter: (row: allUserRolesType): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.created_date}
        </Typography>
      </Stack>
    ),
    name: "Created Date",
    width: "auto",
    border: "unset",
    stylesHead: {
      background: "rgb(246, 247, 249)",
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)"
    }
  },
  {
    formatter: (row: allUserRolesType): React.ReactNode => {
      return <RoleAction row={row} />;
    },
    name: "Action",
    width: "100px",
    border: "unset",
    stylesHead: {
      background: "rgb(246, 247, 249)",
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)"
    }
  }
];

const AllUsers = () => {
  const classes = useStyles();
  const theme = useTheme();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const { history } = useRouter();

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const visibleRows = React.useMemo(
    () =>
      [...rolesData].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage]
  );

  return (
    <Box>
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        Roles & Permissions Management
      </Typography>
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
        marginBottom={"0.8rem"}
      >
        <Stack
          width={"100%"}
          direction={"row"}
          justifyContent={"start"}
          alignItems={"center"}
          sx={{
            [theme.breakpoints.down("sm")]: {
              flexDirection: "column",
              alignItems: "start"
            }
          }}
        >
          <SearchBarMui
            onChange={() => {}}
            className={classes.searchBar}
            placeholder="Search user by role"
          />
          <FilterSelectButton
            filterKey={"user_role"}
            label={"User Role"}
            menuItems={[
              "All",
              "Sub Admin A",
              "Sub Admin B",
              "Franchise Owner",
              "RSM",
              "TSM",
              "Store Manager",
              "Finance Dept"
            ]}
            setFilterObject={() => {}}
            handleApply={() => {}}
          />
        </Stack>
        {/* <ButtonMui
          buttonType="primary"
          sx={{ fontSize: "15.5px", height: "2.8rem" }}
          onClick={() => {
            history.push("/admin/roles-permissions/permissions");
          }}
        >
          <Plus size={18} weight="bold" style={{ marginRight: "5px" }} /> Add
          Role
        </ButtonMui> */}
      </Stack>
      {/* <Stack
        justifyContent={"end"}
        sx={{
          marginBottom: "1rem",
          marginTop: "0.3rem",
          width: "fit-content",
          justifySelf: "end"
        }}
      >
        <FilterSelectButton
          filterKey={"user_role"}
          label={"User Role"}
          menuItems={[
            "All",
            "Sub Admin A",
            "Sub Admin B",
            "Franchise Owner",
            "RSM",
            "TSM",
            "Store Manager",
            "Finance Dept"
          ]}
          setFilterObject={() => {}}
          handleApply={() => {}}
        />
      </Stack> */}
      <Box
        sx={{
          borderLeft: "1px solid rgba(220,223,228,1)",
          borderRight: "1px solid rgba(220,223,228,1)",
          borderBottom: "1px solid rgba(220,223,228,1)",
          borderRadius: "0 0 8px 8px"
        }}
      >
        <DataTable
          columns={columns}
          rows={visibleRows}
          sx={{ borderRadius: "0" }}
        />
        <TablePagination
          rowsPerPageOptions={[5, 10, 20, 50]}
          component="div"
          className={classes.tablePagination}
          count={rolesData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Box>
  );
};

export default AllUsers;
