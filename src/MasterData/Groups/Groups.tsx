import {
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  IconButton,
  Skeleton,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import useCheckout from "@saleor/hooks/useCheckout";
import useRouter from "use-react-router";
import {
  orderServices_serviceUnits_edges,
  orderServices_serviceUnits_edges_node_children_edges
} from "@saleor/containers/CheckoutState/types/orderServices";
import { makeStyles } from "@material-ui/core/styles";
import gql from "graphql-tag";
import { useLazyQuery, useMutation, useQuery } from "react-apollo";
import OrderCart from "../../components/OrderCart/OrderCart";
import { GET_GROUP_QUERY, GROUPS_QUERY } from "./queries";
import { fallbackImage } from "./Constants";
import { globalFonts } from "@saleor/theme.ts";
import { Plus, X } from "@phosphor-icons/react";
import {
  CREATE_GROUP_MUTATION,
  GROUP_ADD_PRODUCTS_MUTATION,
  GROUP_COLLECTION_DELETE,
  GROUP_REMOVE_PRODUCTS_MUTATION,
  GROUP_UPDATE_NAME
} from "./mutations";
import { ThemeContext } from "@emotion/react";
import ButtonMui from "../../components/ButtonMui/ButtonMui";
import SearchBarMui from "@saleor/components/SearchBarMui/SearchBarMui";
import GroupActions from "./GroupActions";
import NoGarment from "@saleor/_assets/svgIcons/NoGarment";
import { defaultButtonStyle } from "./Constants";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";

const useStyles = makeStyles(
  theme => ({
    selectedTap: {
      ...defaultButtonStyle,
      color: `${theme.palette.primary.main} !important`,
      border: `1px solid ${theme.palette.primary.main} !important`,
      backgroundColor: "rgba(231, 122, 80, 0.1) !important",
      "@media (max-width:600px)": {
        width: "130px !important",
        height: "40px !important"
      }
    },
    unselectedTap: {
      ...defaultButtonStyle,
      color: "black !important",
      backgroundColor: "rgba(247, 250, 255, 1) !important",
      border: "1px solid rgba(176, 176, 176, 1) !important",
      "@media (max-width:600px)": {
        width: "130px !important",
        height: "40px !important"
      }
    },

    containerGrid: {
      marginTop: `${theme.spacing(2)} !important`
    },

    categoryList: {
      [theme.breakpoints.down("sm")]: {
        order: 1
      }
    },
    productContainer: {
      [theme.breakpoints.down("sm")]: {
        order: 2 // Appear above OrderCart on smaller screens
      }
    },
    cardImage: {
      borderRadius: 8,
      width: 35,
      height: 35,
      [theme.breakpoints.down("sm")]: {
        width: 25,
        height: 25
      }
    },
    orderCart: {
      [theme.breakpoints.down("sm")]: {
        order: 3
      }
    },
    productName: {
      fontWeight: 700,
      fontSize: "14px !important",
      lineHeight: "21px !important",
      textAlign: "start",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px"
      }
    },
    productPrice: {
      color: "rgba(128, 125, 126, 1)",
      fontSize: "14px !important",
      margin: "4px 2px !important",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px",
        margin: "2px 1px"
      }
    },
    atcButton: {
      fontSize: "10px !important",
      padding: "4px 10px !important",
      cursor: "pointer",
      borderRadius: "8px",
      backgroundColor: "rgba(213, 255, 33, 1) !important",
      minWidth: "6rem !important",
      [theme.breakpoints.down("sm")]: {
        fontSize: "9px !important",
        width: "90px !important",
        height: "28px",
        padding: "0"
      }
    },
    orderSummary: {
      [theme.breakpoints.up("md")]: {
        marginTop: 0
      },
      marginTop: `${theme.spacing(2)} !important`
    },
    searchBar: {
      // width: '500px',
      // height: '40px',
      // borderRadius: '12px',
      border: "1px solid rgba(0,0,0,1)"
      // padding: '8px 16px',
      // display: 'flex',
      // alignItems: 'center',
      // justifyContent: 'space-between',
      // boxSizing: 'border-box',
      // gap: '10px',

      // '& input': {
      //   border: 'none',
      //   outline: 'none',
      //   flex: 1,
      //   fontSize: '14px',
      //   fontWeight: 400,
      //   background: 'transparent',
      //   height: '0.3rem',
      //   paddingLeft: '4px !important',
      //   color: 'rgba(99, 99, 99, 1)'
      // },

      // '& svg': {
      //   color: 'rgba(0, 0, 0, 1)'
      // }
    },
    servicesContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      marginTop: "20px",
      [theme.breakpoints.down("sm")]: {
        justifyContent: "center",
        gap: "8px"
      }
    },

    customScrollbar: {
      overflowX: "auto",
      "&::-webkit-scrollbar": {
        width: "8px",
        height: "8px"
      },
      "&::-webkit-scrollbar-track": {
        background: "#F1F1F1",
        borderRadius: "8px"
      },
      "&::-webkit-scrollbar-thumb": {
        background: "#888",
        borderRadius: "8px"
      },
      "&::-webkit-scrollbar-thumb:hover": {
        background: "#555"
      },
      scrollbarWidth: "thin",
      scrollbarColor: "#888 #F1F1F1",
      [theme.breakpoints.down("sm")]: {
        "&::-webkit-scrollbar-thumb": {
          background: "#888",
          borderRadius: "8px"
        },
        "&::-webkit-scrollbar-thumb:hover": {
          background: "#A4C31F"
        },
        scrollbarWidth: "thin",
        scrollbarColor: `${theme.palette.primary.main}  #F1F1F1`
      }
    }
  }),
  { name: "Groups" }
);

const Groups = () => {
  const classes = useStyles();
  const { history } = useRouter();
  const notify = useNotifier();
  const intl = useIntl();
  const [activeService, setActiveService] = useState(
    services?.[0]?.node?.id || null
  );
  const [activeCollection, setActiveCollection] = useState();

  const [activeCategory, setActiveCategory] = useState();
  const [selected, setSelected] = useState<any[]>([]);
  const [originalIds, setOriginalIds] = useState<any[]>([]);
  const [customGroups, setCustomGroups] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const [addedIds, setAddedIds] = useState<string[]>([]);
  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [groupName, setGroupName] = useState<string | null>();
  const { data, loading, error } = useQuery(GROUPS_QUERY, {
    variables: {
      first: 20,
      serviceType: ["PRIMARY"],
      clients: ["Q2xpZW50OjEx"],
      sortBy: {
        field: "order",
        direction: "ASC"
      }
    },
    fetchPolicy: "cache-and-network"
  });

  const [
    createGroup,
    {
      data: dataCreateGroup,
      loading: loadingCreateGroup,
      error: errorCreateGroup
    }
  ] = useMutation(CREATE_GROUP_MUTATION, {
    fetchPolicy: "no-cache"
  });

  const [
    deleteGroup,
    {
      data: dataDeleteGroup,
      loading: loadingDeleteGroup,
      error: errorDeleteGroup
    }
  ] = useMutation(GROUP_COLLECTION_DELETE, {
    fetchPolicy: "no-cache"
  });

  const [
    addproductGroup,
    {
      data: dataAddProductGroup,
      loading: loadingAddProductGroup,
      error: errorAddProductGroup
    }
  ] = useMutation(GROUP_ADD_PRODUCTS_MUTATION, {
    fetchPolicy: "no-cache"
  });

  const [
    deleteProductGroup,
    {
      data: dataDeleteProductGroup,
      loading: loadingDeleteProductGroup,
      error: errorDeleteProductGroup
    }
  ] = useMutation(GROUP_REMOVE_PRODUCTS_MUTATION, {
    fetchPolicy: "no-cache"
  });

  const [
    updateGroupName,
    {
      data: dataUpdateGroupName,
      loading: loadingUpdateGroupName,
      error: errorUpdateGroupName
    }
  ] = useMutation(GROUP_UPDATE_NAME, {
    fetchPolicy: "no-cache"
  });

  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "deleteGroup",
    submit: () => {},
    closeDialog: () => {},
    paperProps: {
      borderRadius: "20px",
      width: "539px",
      height: "353px",
      alignItems: "center"
    },
    props: {}
  });

  const [loader, setLoader] = useState<null | any>(null);
  const services = data?.serviceUnits?.edges || [];

  const handleAddGroup = async () => {
    await handleCancel();
    if (!customGroups) {
      const newGroup = {
        id: `custom-${Date.now()}`,
        name: `New Group`
      };
      setCustomGroups(newGroup);
      setActiveCollection(newGroup.id);
    }
  };

  const handleAddProducts = async () => {
    try {
      setLoader("add");
      if (!customGroups) {
        //Edit products
      } else {
        //Create  Group
        if (!customGroups.name.trim()) {
          alert("Group name is required");
          return;
        }
        const res = await createGroup({
          variables: {
            name: customGroups.name,
            isPublished: true,
            products: selected.map(item => item?.node?.id),
            service: activeService
          }
        });
        if (
          res?.data?.collectionCreate?.productErrors?.[0]?.message ===
          "Collection with this Name already exists."
        ) {
          notify({
            status: "error",
            text: intl.formatMessage({
              defaultMessage: "Collection with this Name already exists.",
              description: "Error message",
              id: "groupAddError"
            })
          });
        } else {
          getGroup();
          setSelected([]);
          setAddedIds([]);
          setRemovedIds([]);
          setOriginalIds([]);
          setCustomGroups(null);

          await setOpenDialog({
            ...openDialog,
            enable: true,
            dialog: "confirmation",
            submit: () => {
              // refetch();
              handleClose();
            },
            closeDialog: handleClose,
            props: {},
            paperProps: {
              borderRadius: "20px",
              width: "539px",
              height: "355px",
              alignItems: "center"
            }
          });
        }
      }
    } catch (error) {
      console.log("error  on Add product", error);
    } finally {
      setLoader(null);
    }
  };

  // Add cancel handler
  const handleCancel = () => {
    setGroupName(null);
    setAddedIds([]);
    setRemovedIds([]);
    setSelected([]);
    setOriginalIds([]);
    setCustomGroups(null);
    setActiveCollection(undefined);
  };

  const serviceGarments =
    services?.find(s => s?.node?.id === activeService)?.node?.category?.products
      ?.edges || [];
  const [
    getGroup,
    { data: groupData, loading: groupLoading, error: groupError }
  ] = useLazyQuery(GET_GROUP_QUERY, {
    variables: {
      first: 100,
      services: activeService
    },
    fetchPolicy: "cache-and-network"
  });

  const groupCollections = groupData?.collections?.edges || [];

  useEffect(() => {
    if (services?.length && !activeService) {
      setActiveService(services?.[0]?.node?.id);
      getGroup();
    }
  }, [activeService, services]);
  useEffect(() => {
    if (activeCollection && groupData) {
      const products =
        groupData?.collections?.edges?.find(
          c => c?.node?.id === activeCollection
        )?.node?.products?.edges || [];

      setSelected(prev => {
        const existingIds = new Set(prev.map(p => p?.node?.id));
        const newProducts = products.filter(p => !existingIds.has(p?.node?.id));
        return [...prev, ...newProducts];
      });

      setOriginalIds(prev => {
        const existingIds = new Set(prev);
        const newIds = products
          .map(p => p?.node?.id)
          .filter(id => id && !existingIds.has(id));
        return [...prev, ...newIds];
      });
    }
  }, [activeCollection, groupData]);

  const handleClose = () => {
    setOpenDialog({
      ...openDialog,
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      props: {}
    });

    setLoader(null);
  };

  const handleSelect = (item: any) => {
    const id = item?.node?.id;
    if (!id) return;
    if (customGroups) {
      setSelected(prev => {
        const exists = prev.some(s => s?.node?.id === item?.node?.id);
        if (exists) {
          return prev; // don’t add duplicates
        }
        return [...prev, item];
      });
      return;
    } else {
      setSelected(prev => {
        const exists = prev.some(s => s?.node?.id === id);

        if (exists) {
          // Removing
          if (originalIds.includes(id)) {
            // It was originally selected → track in removedIds
            setRemovedIds(r => (r.includes(id) ? r : [...r, id]));
          } else {
            // It was newly added → just remove it from addedIds
            setAddedIds(a => a.filter(aid => aid !== id));
          }

          return prev.filter(s => s?.node?.id !== id);
        } else {
          // Adding
          if (!originalIds.includes(id)) {
            // It was not originally present → track in addedIds
            setAddedIds(a => (a.includes(id) ? a : [...a, id]));
          } else {
            // It was removed before, undo that
            setRemovedIds(r => r.filter(rid => rid !== id));
          }

          return [...prev, item];
        }
      });
    }
  };

  const handleSave = async () => {
    try {
      setLoader("save");

      const res = await updateGroupName({
        variables: {
          collectionId: activeCollection,
          name: groupName
        }
      });
      if (
        res?.data?.collectionUpdate?.productErrors?.[0]?.message ===
        "Collection with this Name already exists."
      ) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Collection with this Name already exists.",
            description: "Error message",
            id: "groupAddError"
          })
        });
        return;
      }
      await addproductGroup({
        variables: {
          collectionId: activeCollection,
          products: addedIds
        }
      });

      await deleteProductGroup({
        variables: {
          collectionId: activeCollection,
          products: removedIds
        }
      });

      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Group Updated Successfully",
          description: "Success message",
          id: "GroupUpdateSuccess"
        })
      });
      await getGroup();
      await handleCancel();
    } catch (error) {
      console.log("error on handleSave", error);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Failed to update group",
          description: "Error message",
          id: "groupUpdateError"
        })
      });
    } finally {
      setLoader(null);
    }
  };

  const handleRemove = (id: string) => {
    setSelected(prevSelected => {
      // remove this id from selected
      const updated = prevSelected.filter(item => item?.node?.id !== id);

      setAddedIds(
        prev => prev.filter(addedId => addedId !== id) // if it was newly added, remove from addedIds
      );

      setRemovedIds(prev => {
        // if the id exists in originalIds → mark as removed
        if (originalIds.includes(id)) {
          return [...prev, id];
        }
        return prev; // else no change
      });

      return updated;
    });
  };

  const handleDeleteGroup = async (collectionId: String) => {
    setOpenDialog({
      ...openDialog,
      enable: true,
      dialog: "deleteGroup",
      submit: () => {
        // refetch();
        deleteGroupAction(collectionId);
        // handleClose();
      },
      closeDialog: handleClose,
      paperProps: {
        borderRadius: "20px",
        width: "539px",
        height: "320px",
        alignItems: "center"
      },
      props: { collectionId }
    });
  };

  const deleteGroupAction = async (collectionId: String) => {
    setLoader("delete");
    try {
      await deleteGroup({
        variables: {
          collectionId: collectionId
        }
      });
      handleCancel();
      setLoader(null);
      getGroup();
      handleClose(); // Close the modal after successful deletion
    } catch (error) {
      console.error("Error deleting group:", error);
    } finally {
      setLoader(null);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100vw",
          height: "100vh"
        }}
      >
        <CircularProgress size={100} sx={{ color: "#E87928" }} />
      </Box>
    );
  }
  return (
    <>
      <Container
        sx={{
          marginLeft: "0px",
          paddingLeft: "0px",
          paddingRight: "0px",
          "@media (min-width: 600px)": {
            paddingLeft: "0px !important",
            paddingRight: "0px !important"
          }
        }}
      >
        <Box className={classes.servicesContainer}>
          {services?.map(item => (
            <button
              onClick={async () => {
                await handleCancel();
                setActiveService(item?.node?.id);
                // handleServices(item);
              }}
              className={
                activeService === item?.node?.id
                  ? classes.selectedTap
                  : classes.unselectedTap
              }
            >
              {item?.node?.name}
            </button>
          ))}
        </Box>

        <Grid
          container
          spacing={3}
          sx={{ marginTop: "1rem" }}
          alignItems="flex-start"
        >
          {/* Sidebar */}
          <Grid
            item
            xs={12}
            sm={12}
            md={2.2}
            lg={2}
            spacing={2}
            sx={{
              paddingLeft: "0 !important"
            }}
          >
            <Box
              sx={{
                height: { xs: "auto", md: "555px" },
                boxShadow: "none",
                overflow: "hidden"
              }}
            >
              <Box
                sx={{
                  // p: 2,
                  height: "100%",
                  overflowX: "hidden",
                  overflowY: "auto",
                  backgroundClip: "padding-box",
                  "&::-webkit-scrollbar": { height: 8 },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#D9D9D9",
                    borderRadius: 8
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#E87928",
                    borderRadius: "12px",
                    paddingTop: "8px"
                  },
                  "&::-webkit-scrollbar": {
                    width: "10px"
                  }
                }}
              >
                <Stack spacing={2} alignItems={"center"}>
                  <Grid
                    container
                    spacing={2}
                    justifyContent="center"
                    sx={{ flexWrap: "wrap" }}
                  >
                    {groupCollections.map(col => (
                      <Grid item key={col?.node?.id}>
                        <Button
                          variant="outlined"
                          onClick={() => {
                            setAddedIds([]);
                            setRemovedIds([]);
                            setSelected([]);
                            setOriginalIds([]);
                            setCustomGroups(null);
                            setActiveCollection(col?.node?.id);

                            setGroupName(col?.node?.name);
                          }}
                          className={
                            activeCollection === col?.node?.id
                              ? classes.selectedTap
                              : classes.unselectedTap
                          }
                          disabled={!!customGroups}
                          sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexDirection: "row"
                          }}
                        >
                          <Typography
                            fontWeight={600}
                            fontFamily={"poppins"}
                            fontSize={"12px"}
                            color={"#000"}
                          >
                            {col?.node?.name.substring(0, 10)}
                            {col?.node?.name.length > 10 ? ".." : null}
                          </Typography>
                          <X
                            onClick={async e => {
                              e.stopPropagation();
                              setLoader(col?.node?.id);
                              await handleDeleteGroup(col?.node?.id);
                            }}
                            size={20}
                          />
                        </Button>
                      </Grid>
                    ))}

                    {customGroups && (
                      <Grid item>
                        <button
                          key={customGroups.id}
                          className={
                            activeCollection === customGroups.id
                              ? classes.selectedTap
                              : classes.unselectedTap
                          }
                          onClick={() => setActiveCollection(customGroups.id)}
                        >
                          {customGroups.name}
                        </button>
                      </Grid>
                    )}
                    <Grid item sx={{}}>
                      <ButtonMui
                        buttonType="primary"
                        onClick={handleAddGroup}
                        disabled={!!customGroups}
                        sx={{
                          width: "142px",
                          height: "40px",
                          color: customGroups
                            ? "#999 !important"
                            : "#fff !important",
                          backgroundColor: customGroups
                            ? "#E0E0E0 !important"
                            : "#E77A50 !important",
                          border: "none",
                          borderRadius: "12px",
                          fontSize: "12px",
                          fontWeight: "600",
                          fontFamily: "poppins",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "8px",
                          cursor: customGroups ? "not-allowed" : "pointer"
                        }}
                      >
                        <Plus size={15} weight="bold" />
                        Add Group
                      </ButtonMui>
                    </Grid>
                  </Grid>
                </Stack>
              </Box>
            </Box>
          </Grid>

          {/* Garments Grid */}

          <Grid item xs={12} md={5} sm={12} lg={6}>
            <Box
              sx={{
                border: "1px solid #ddd",
                borderRadius: "24px",

                height: "555px",
                boxShadow: "none",
                overflow: "hidden"
              }}
            >
              <Box
                sx={{
                  p: 2,
                  height: "100%",
                  overflowX: "hidden",
                  overflowY: "auto",
                  backgroundClip: "padding-box",
                  "&::-webkit-scrollbar": { height: 8 },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#D9D9D9",
                    borderRadius: 8
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#E87928",
                    borderRadius: "12px",
                    paddingTop: "8px"
                  },
                  "&::-webkit-scrollbar": {
                    width: "10px"
                  }
                }}
              >
                <Typography
                  variant="h6"
                  fontSize={"20px"}
                  fontWeight={"600"}
                  color={"#454545"}
                  fontFamily={"poppins"}
                  sx={{ marginBottom: "0.3rem" }}
                >
                  Choose Garments
                </Typography>

                <SearchBarMui
                  placeholder="Search by Garments"
                  //  onChange={e => {
                  //    debounceSearchHandler(e.target.value);
                  //  }}
                  className={classes.searchBar}
                  sx={{
                    width: "100%",
                    flexGrow: 1,
                    height: "40px !important",
                    "& .MuiOutlinedInput-root": {
                      height: "40px !important",

                      "& fieldset": {
                        borderWidth: "1px !important"
                      }
                    }
                  }}
                />

                <Grid container spacing={2} sx={{ marginTop: "0.3rem" }}>
                  {serviceGarments.map(item => (
                    <Grid item xs={6} sm={3} md={4} lg={3} key={item?.node?.id}>
                      <Box
                        onClick={() => {
                          if (groupName || customGroups) {
                            handleSelect(item);
                          } else {
                            notify({
                              status: "error",
                              text: intl.formatMessage({
                                defaultMessage:
                                  "Please create a group before adding garments.",
                                description: "Error message"
                              })
                            });
                          }
                        }}
                        sx={{
                          border: selected.find(
                            s => s?.node?.id === item?.node?.id
                          )
                            ? "2px solid #E77A50"
                            : // : "1px solid #ccc"
                              null,
                          borderRadius: "8px",
                          paddingTop: "4px",
                          paddingBottom: "4px",
                          textAlign: "center",
                          cursor: "pointer",
                          width: "106px",
                          height: "131px"
                        }}
                      >
                        <img
                          src={item?.node?.thumbnail?.url || fallbackImage}
                          alt={item?.node?.name}
                          style={{
                            width: "100px",
                            height: "86px",
                            borderRadius: "10px"
                          }}
                        />
                        <Typography
                          sx={{
                            fontFamily: `${globalFonts.poppins} !important`,
                            fontWeight: "600",
                            fontSize: "14px",
                            color: "#3C4242",
                            textAlign: "left",
                            padding: "4px"
                          }}
                        >
                          {item?.node?.name?.length > 9
                            ? item?.node?.name.slice(0, 9) + ".."
                            : item?.node?.name}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          </Grid>

          {/* Selected Group */}
          <Grid item xs={12} md={4.8} sm={12} lg={4}>
            <Box
              sx={{
                border: "1px solid #E7E7E7",
                borderRadius: "12px",
                // width: "373px",
                height: "555px",
                boxShadow: "none",
                overflow: "hidden",
                backgroundColor: "#F1F1F1",
                display: "flex",
                flexDirection: "column",
                alignSelf: "center"
              }}
            >
              <Box
                sx={{
                  p: 2,
                  height: "100%",
                  overflowX: "hidden",
                  overflowY: "auto",
                  backgroundClip: "padding-box",
                  "&::-webkit-scrollbar": { height: 8 },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#D9D9D9",
                    borderRadius: 8
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#E87928",
                    borderRadius: "12px",
                    paddingTop: "8px"
                  },
                  "&::-webkit-scrollbar": {
                    width: "10px"
                  },
                  display: "flex",
                  flexDirection: "column"
                }}
              >
                <Typography
                  variant="h6"
                  fontSize={"20px"}
                  fontWeight={"600"}
                  color={"#454545"}
                  fontFamily={"poppins"}
                >
                  {groupName ? "Edit Group" : "Add Group"}
                </Typography>
                <TextField
                  value={customGroups?.name || groupName || ""}
                  placeholder="Enter Group Name"
                  fullWidth
                  size="small"
                  InputProps={{
                    readOnly: !(activeCollection || customGroups) // same logic as your disabled
                  }}
                  sx={{
                    my: 2,
                    // width: "341px",
                    height: "56px",
                    backgroundColor: "#fff",
                    borderRadius: "12px",
                    "& .MuiOutlinedInput-root": {
                      height: "56px !important",
                      borderRadius: "12px !important",
                      fontFamily: "poppins !important",
                      fontSize: "16px !important",
                      fontWeight: "400 !important",
                      "& fieldset": {
                        border: "1px solid #D1D1D1 !important"
                      }
                    }
                  }}
                  onChange={e => {
                    const newName = e.target.value;
                    if (customGroups) {
                      setCustomGroups({
                        ...customGroups,
                        name: newName
                      });
                    } else {
                      setGroupName(newName);
                    }
                  }}
                />
                {selected.length > 0 ? (
                  <Grid container spacing={2}>
                    {selected.map(item => (
                      <Grid
                        item
                        xs={6}
                        sm={3}
                        md={4}
                        lg={4}
                        key={item?.node?.id}
                      >
                        <Box
                          sx={{
                            borderRadius: "8px",
                            paddingTop: "4px",
                            paddingBottom: "4px",
                            textAlign: "center",
                            backgroundColor: "#fff",
                            width: "100px",
                            height: "131px"
                          }}
                        >
                          <img
                            src={item?.node?.thumbnail?.url || fallbackImage}
                            alt={item?.node?.name}
                            style={{
                              width: "95px",
                              height: "86px",
                              borderRadius: "10px"
                            }}
                          />
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              px: "5px"
                            }}
                          >
                            <Typography
                              sx={{
                                fontFamily: `${globalFonts.poppins} !important`,
                                fontWeight: "600",
                                fontSize: "14px",
                                color: "#3C4242",
                                textAlign: "left",
                                padding: "4px"
                              }}
                            >
                              {item?.node?.name?.length > 7
                                ? item?.node?.name.slice(0, 7) + ".."
                                : item?.node?.name}
                            </Typography>
                            <Box
                              onClick={() => handleRemove(item?.node?.id)}
                              sx={{
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                              }}
                            >
                              <X size={15} color="#666666" weight="bold" />
                            </Box>
                          </Box>
                        </Box>
                      </Grid>
                    ))}
                    {/* </Stack> */}
                  </Grid>
                ) : (
                  <Box
                    sx={{
                      // width: "327px",
                      height: "417px",
                      backgroundColor: "#fff",
                      borderRadius: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flex: 1,
                      // margin: "auto",
                      flexDirection: "column"
                    }}
                  >
                    <NoGarment size={30} />
                    <Typography
                      fontSize={"20px"}
                      fontWeight={"600"}
                      color={"#000"}
                      fontFamily={"poppins"}
                    >
                      No Garments Added
                    </Typography>
                    <Typography
                      fontSize={"14px"}
                      fontWeight={"400"}
                      color={"#454545"}
                      fontFamily={"poppins"}
                      // width={"250px"}
                      sx={{ paddingLeft: "1rem", paddingRight: "1rem" }}
                      textAlign={"center"}
                      justifyContent={"center"}
                    >
                      Kindly Add Garments Through Add Garment Button
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
            {activeCollection || customGroups ? (
              addedIds.length > 0 || removedIds.length > 0 || groupName ? (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ mt: 3 }}
                  justifyContent={"flex-end"}
                >
                  <ButtonMui
                    buttonType="primary"
                    size="small"
                    onClick={handleCancel}
                    sx={{
                      width: "99px",
                      height: "45px",
                      color: "#000 !important",
                      backgroundColor: "#fff !important",
                      border: "1px solid #000",
                      fontSize: "14px",
                      fontWeight: "700",
                      fontFamily: "poppins"
                    }}
                  >
                    Cancel
                  </ButtonMui>

                  <ButtonMui
                    buttonType="primary"
                    size="small"
                    onClick={handleSave}
                    disabled={selected.length > 0 ? false : true}
                    sx={{
                      ":disabled": {
                        color: "#999 !important",
                        backgroundColor: "#E0E0E0 !important"
                      },
                      width: "99px",
                      height: "45px",
                      color: "#fff !important",
                      backgroundColor: "#E77A50 !important",
                      border: "none",
                      fontSize: "14px",
                      fontWeight: "700",
                      fontFamily: "poppins"
                    }}
                  >
                    {loader === "save" ? (
                      <CircularProgress size={15} sx={{ color: "#fff" }} />
                    ) : (
                      <>Save</>
                    )}
                  </ButtonMui>
                </Stack>
              ) : (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ mt: 3 }}
                  justifyContent={"flex-end"}
                >
                  <ButtonMui
                    buttonType="primary"
                    size="small"
                    onClick={handleCancel}
                    sx={{
                      width: "99px",
                      height: "45px",
                      color: "#000 !important",
                      backgroundColor: "#fff !important",
                      border: "1px solid #000",
                      fontSize: "14px",
                      fontWeight: "700",
                      fontFamily: "poppins"
                    }}
                  >
                    Cancel
                  </ButtonMui>

                  <ButtonMui
                    buttonType="primary"
                    size="small"
                    onClick={handleAddProducts}
                    disabled={selected.length > 0 ? false : true}
                    sx={{
                      ":disabled": {
                        color: "#999 !important",
                        backgroundColor: "#E0E0E0 !important"
                      },
                      width: "99px",
                      height: "45px",
                      color: "#fff !important",
                      backgroundColor: "#E77A50 !important",
                      border: "none",
                      fontSize: "14px",
                      fontWeight: "700",
                      fontFamily: "poppins"
                    }}
                  >
                    {loader === "add" ? (
                      <CircularProgress size={15} sx={{ color: "#fff" }} />
                    ) : (
                      <>Add</>
                    )}
                  </ButtonMui>
                </Stack>
              )
            ) : null}
          </Grid>
        </Grid>

        <GroupActions
          openDialog={openDialog}
          setOpenDialog={setOpenDialog}
          handleClose={handleClose}
          deleteGroupAction={deleteGroupAction}
          // refetch={refetch}
          loading={loader === "delete"} // Pass the delete loading state
        />
      </Container>
    </>
  );
};

export default Groups;
