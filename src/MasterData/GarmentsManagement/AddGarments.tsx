import { useTheme } from "@material-ui/core";
import {
  Box,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  Typography,
  Tooltip,
  IconButton,
  Checkbox
} from "@mui/material";
import { Dialog, DialogActions, DialogContent, Button } from "@mui/material";
import { UploadSimple, XCircle, Info } from "@phosphor-icons/react";
import { useMemo } from "react";
import Cropper from "react-easy-crop";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import MultiSelect from "@saleor/components/MultiSelect/MultiSelect";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import GarmentCreatedPopUp from "./GarmentCreatedPopUp";
import getCroppedImg from "./getCroppedimg";
import {
  ServiceTypeFilterEnum,
  ServiceOrderField,
  OrderDirection
} from "@saleor/types/globalTypes";
import React, { useState, useEffect, useCallback } from "react";
import { cloneDeep } from "lodash";
import { useIntl } from "react-intl";
import { useHistory, useParams } from "react-router";
import InActivePopUp from "./InActivePopUp";
import { useServiceUnits } from "../../packages/queries";
import { useAddNewGarment, useUpdateGarment } from "./mutation";
import {
  useBaseGarmentList,
  useGarmentCategoryList,
  useGarmentList,
  useServiceList
} from "./queries";

interface garmentFormTypes {
  garmentCategory: string;
  services: string[];
  name: string;
  shortCode: string;
  garmentType: string;
  measurementUnit: string;
  packagingType: string;
  referenceGarment?: string;
  referenceMultiplier?: string;
  multiplier?: string;
  icon: File | string | MediaSource;
  iconPreview?: string;
  price?: string;
  leftArticle?: string;
  leftArticlePrice?: string;
  rightArticle?: string;
  rightArticlePrice?: string;
}

interface OpenDialogProps {
  enable: boolean;
  title?: string | null;
  message?: string | null | ReactNode;
  dialog: string | null;
  submit?: () => void;
  closeDialog?: () => void;
  props?: Record<string, any>;
}

const AddGarments = () => {
  const theme = useTheme();
  const notify = useNotifier();
  const intl = useIntl();
  const history = useHistory();
  const [inactivePopupOpen, setInactivePopupOpen] = useState(false);

  const [openDialog, setOpenDialog] = useState<OpenDialogProps>({
    enable: false,
    title: null,
    message: null,
    dialog: null,
    submit: undefined,
    closeDialog: undefined,
    props: {}
  });
  const serviceListQueryObject = useServiceList({
    displayLoader: true,
    variables: {
      first: 50
    }
  });
  // const { data: serviceList } = serviceListQueryObject;

  const [openCrop, setOpenCrop] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const { data: serviceList, loading: serviceUnitsLoading } = useServiceUnits({
    displayLoader: true,
    variables: {
      first: 50,
      filter: {
        serviceType: [ServiceTypeFilterEnum.PRIMARY]
      },
      sortBy: {
        field: ServiceOrderField.ORDER,
        direction: OrderDirection.ASC
      }
    }
  });

  const { id: garmentId } = useParams();

  const defaultValue = {
    services: [],
    garmentCategory: "",
    name: "",
    shortCode: "",
    garmentType: "Base",
    measurementUnit: "PerPiece",
    packagingType: "Fold",
    referenceGarment: "",
    referenceMultiplier: "",
    multiplier: "",
    leftArticle: "",
    leftArticlePrice: "",
    price: "",
    rightArticle: "",
    rightArticlePrice: "",
    icon: "",
    iconPreview: ""
    // ...defaultData
  };

  const [garmentFormData, setGarmentFormData] = useState<garmentFormTypes>(
    defaultValue
  );
  const [selectedGarment, setSelectedGarment] = React.useState(null);

  const {
    data: garmentListData,
    error: garmentListError,
    loading: garmentListLoading,
    refetch: garmentListRefetch,
    loadMore: garmentListLoadMore
  } = useGarmentList({
    displayLoader: true,
    variables: {
      first: 1,
      filter: {
        id: garmentId
      }
    },
    skip: !garmentId,
    onCompleted: data => {
      const garmentData = garmentListData?.garments?.edges;
      if (garmentId) {
        setSelectedGarment(garmentData[0]);
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: garmentListError.message,
          description: "garment list error",
          id: "garment_list_error"
        })
      });
    }
  });

  const type = garmentId ? "edit" : "add";

  // const services: string[] =
  //   serviceList?.serviceUnits?.edges?.map(item => ({
  //     key: item?.node?.name,
  //     value: item?.node?.id
  //   })) || [];

  const serviceListOptions = useMemo(() => {
    return (
      serviceList?.serviceUnits?.edges?.map(({ node }) => ({
        key: node?.name,
        value: node?.id,
        children:
          node?.subServices?.edges?.map(({ node: subNode }) => ({
            key: subNode?.name,
            value: subNode?.id,
            isSubService: true
          })) || []
      })) || []
    );
  }, [serviceList]);

  const garmentCategoryListQueryObject = useGarmentCategoryList({
    displayLoader: true,
    variables: {
      first: 50
    }
  });

  const CustomRadio = props => (
    <Radio
      disableRipple
      checkedIcon={
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            border: "1px solid rgba(217, 217, 217, 1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#E77A50"
            }}
          />
        </span>
      }
      icon={
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            border: "1px solid rgba(217, 217, 217, 1)"
          }}
        />
      }
      {...props}
    />
  );

  const { data: garmentCategoryList } = garmentCategoryListQueryObject;

  const garmentTypes: string[] =
    garmentCategoryList?.garmentCategories?.edges?.map(item => ({
      key: item?.node?.name,
      value: item?.node?.id
    })) || [];

  const baseGarmentListQueryObject = useBaseGarmentList({
    displayLoader: true,
    variables: {
      first: 50,
      filter: {
        garmentType: "Reference"
      }
    }
  });
  const { data: baseGarmentList } = baseGarmentListQueryObject;
  const referenceGarment =
    baseGarmentList?.garments?.edges?.map(item => ({
      key: item?.node?.name,
      value: item?.node?.id
    })) || [];

  const isCategoryShoe = Boolean(
    garmentTypes
      ?.find(garment => garment.value === garmentFormData.garmentCategory)
      ?.key.toLowerCase()
      .includes("shoes")
  );

  const [enableReference, setEnableReference] = useState(
    garmentFormData?.garmentType === "Reference" ? true : false
  );

  React.useEffect(() => {
    console.log("garment object:", selectedGarment);

    if (selectedGarment && selectedGarment.node) {
      const tempFormData = cloneDeep(garmentFormData);
      tempFormData.garmentCategory = selectedGarment.node.category?.id;
      tempFormData.name = selectedGarment.node.name;
      tempFormData.shortCode = selectedGarment.node.shortCode;
      tempFormData.services = selectedGarment.node.services?.edges?.map(
        (item: any) => ({ key: item.node.name, value: item.node.id })
      );
      tempFormData.packagingType = selectedGarment.node.packagingType;

      let measurementUnit = selectedGarment.node.measurementUnit;
      if (measurementUnit === "PER_PIECE") measurementUnit = "PerPiece";
      else if (measurementUnit === "PER_PANEL") measurementUnit = "PerPanel";
      else if (measurementUnit === "PER_WEIGHT") measurementUnit = "PerWeight";
      else if (measurementUnit === "LENGTH_BREADTH")
        measurementUnit = "LengthxBreadth";
      tempFormData.measurementUnit = measurementUnit;

      let packagingType = selectedGarment.node.packagingType;
      if (packagingType === "FOLD") packagingType = "Fold";
      else if (packagingType === "HANGER") packagingType = "Hanger";
      tempFormData.packagingType = packagingType;

      let garmentType = selectedGarment.node.garmentType;
      if (garmentType === "BASE") garmentType = "Base";
      else if (garmentType === "REFERENCE") garmentType = "Reference";
      tempFormData.garmentType = garmentType;

      tempFormData.iconPreview = selectedGarment.node.icon?.url;
      tempFormData.icon = selectedGarment.node.icon?.url;

      console.log("Garment Type:", garmentType);

      if (garmentType === "Reference") {
        tempFormData.referenceGarment =
          selectedGarment.node.referenceGarment?.id || "";
        tempFormData.referenceMultiplier =
          selectedGarment.node.referenceMultiplier ||
          selectedGarment.node.multiplier;

        console.log(
          "Reference Multiplier:",
          selectedGarment.node.referenceMultiplier
        );

        console.log("Reference Multiplier:", tempFormData.referenceMultiplier);

        setEnableReference(true);
      }

      if (selectedGarment.node.category?.name === "Shoes") {
        tempFormData.leftArticle = selectedGarment.node.leftArticle;
        tempFormData.leftArticlePrice = selectedGarment.node.leftArticlePrice;
        tempFormData.rightArticle = selectedGarment.node.rightArticle;
        tempFormData.rightArticlePrice = selectedGarment.node.rightArticlePrice;
      } else {
        tempFormData.price = selectedGarment.node.price;
      }

      setGarmentFormData(tempFormData);
    }
  }, [selectedGarment]);

  const { errors, validate } = useFormValidate(garmentFormData, [
    {
      key: "garmentCategory",
      title: "Garment Category"
    },
    {
      key: "services",
      title: "Garment Service"
    },
    { key: "name", title: "Garment Name" },
    { key: "garmentType", title: "Garment Type" },
    { key: "shortCode", title: "Garment Short Code" },
    {
      key: "measurementUnit",
      title: "Measurement Unit"
    },
    ...(isCategoryShoe
      ? [
          { key: "leftArticle", title: "Left Article" },
          { key: "leftArticlePrice", title: "Left Article Price" },
          { key: "rightArticle", title: "Right Article" },
          { key: "rightArticlePrice", title: "Right Article Price" }
        ]
      : garmentFormData?.garmentType === "Base"
      ? [
          {
            key: "packagingType",
            title: "Packaging type"
          },
          { key: "price", title: "Price" }
        ]
      : // For Reference type, only validate packagingType
        [
          {
            key: "packagingType",
            title: "Packaging type"
          }
        ]),
    // ADD THIS: Conditional validation for Reference type
    ...(garmentFormData?.garmentType === "Reference"
      ? [
          { key: "referenceGarment", title: "Base Garment" },
          { key: "referenceMultiplier", title: "Base Garment Multiplier" }
        ]
      : []),
    {
      key: "icon",
      title: "Icon",
      validation: {
        required: true
      }
    }
  ]);

  const handleImageUpload = async event => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/png"];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a PNG file only.");
      event.target.value = "";
      return;
    }

    const maxSize = 1 * 1024 * 1024; // 1MB
    if (file.size > maxSize) {
      alert("File size must be less than 1 MB.");
      event.target.value = "";
      return;
    }

    // Open crop dialog with preview
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result);
      setOpenCrop(true);
    };
    reader.readAsDataURL(file);
  };

  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSaveCrop = async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
      setGarmentFormData(prev => ({
        ...prev,
        icon: croppedImage,
        iconPreview: croppedImage
      }));
      setOpenCrop(false);
      setImageSrc(null);
    } catch (e) {
      console.error(e);
    }
  };

  const handleGarmentType = event => {
    const value = event.target.value;
    setGarmentFormData(prevData => ({
      ...prevData,
      // referenceGarment: "",
      // referenceMultiplier: "",
      garmentType: value
    }));
    if (value === "Reference") {
      setEnableReference(true);
    } else {
      setEnableReference(false);
    }
  };

  const [addNewGarment, { loading: addGarmentLoading }] = useAddNewGarment({
    onCompleted: (data: any) => {
      if (data?.garmentCreate?.garmentsErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: data?.garmentCreate?.garmentsErrors[0].message,
            description: "add garment error",
            id: "add_garment_error"
          })
        });
      } else {
        setOpenDialog({
          enable: true,
          dialog: "paymentSuccess",
          title: null,
          message: null
        });
      }
    }
  });

  const handleDialogClose = () => {
    setOpenDialog({
      enable: false,
      dialog: null,
      title: null,
      message: null
    });
    // Redirect after closing dialog
    history.push("/master-data/garments-management");
  };
  const standardTextStyle = {
    fontFamily: "Poppins, sans-serif",
    fontSize: "16px",
    fontWeight: 400,
    color: "rgba(0, 0, 0, 1)"
  };

  const [updateGarment, { loading: updateGarmentLoading }] = useUpdateGarment({
    onCompleted: (data: any) => {
      if (data?.garmentUpdate?.garmentsErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: data?.garmentCreate?.garmentsErrors[0].message,
            description: "update garment error",
            id: "update_garment_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Garment Updated Successfully",
            description: "garment updated",
            id: "garment_success"
          })
        });
        history.push("/master-data/garments-management");
      }
    }
  });

  const handleGarment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let totalPrice = 0;
    if (isCategoryShoe) {
      const leftPrice = Number(garmentFormData.leftArticlePrice) || 0;
      const rightPrice = Number(garmentFormData.rightArticlePrice) || 0;
      totalPrice = leftPrice + rightPrice;
    } else {
      totalPrice = Number(garmentFormData.price) || 0;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      const trimmedGarmentFormData = Object.entries(garmentFormData).reduce(
        (acc, [key, value]) => {
          if (value !== null && value !== "" && value !== undefined) {
            acc[key] = typeof value === "string" ? value.trim() : value;
          }
          return acc;
        },
        {} as typeof garmentFormData
      );

      // CHANGE THIS: Don't destructure referenceGarment and referenceMultiplier out
      const { iconPreview, icon, ...NewGarmentData } = trimmedGarmentFormData;

      if (type === "edit") {
        if (trimmedGarmentFormData?.garmentType === "Base") {
          updateGarment({
            variables: {
              garmentUpdateId: garmentId,
              updateGarmentInput: {
                ...NewGarmentData,
                ...(icon instanceof File ? { icon } : {}),
                services: NewGarmentData.services.map(service => service.value),
                price: totalPrice
              }
            }
          });
        } else {
          // Reference type
          updateGarment({
            variables: {
              garmentUpdateId: garmentId,
              updateGarmentInput: {
                ...NewGarmentData,
                ...(icon instanceof File ? { icon } : {}),
                services: NewGarmentData.services.map(service => service.value),
                price: totalPrice
              }
            }
          });
        }
      } else {
        // Add mode
        if (trimmedGarmentFormData?.garmentType === "Base") {
          addNewGarment({
            variables: {
              createGarmentInput: {
                ...NewGarmentData,
                icon,
                services: NewGarmentData.services.map(service => service.value),
                price: totalPrice
              }
            }
          });
        } else {
          // Reference type
          console.log("data", {
            ...NewGarmentData,
            icon,
            services: NewGarmentData.services.map(service => service.value),
            price: totalPrice
          });
          addNewGarment({
            variables: {
              createGarmentInput: {
                ...NewGarmentData,
                icon,
                services: NewGarmentData.services.map(service => service.value),
                price: totalPrice
              }
            }
          });
        }
      }
    } else {
      // Log validation errors for debugging
      console.log("Validation errors:", validationErrors);
    }
  };

  return (
    <form style={{ padding: "0 0rem 1rem", border: "none", paddingLeft: 0 }}>
      <Typography
        variant="body1"
        sx={{
          fontSize: "20px !important",
          fontWeight: 600,
          marginBottom: "0.6rem",
          fontFamily: "Poppins",
          color: "rgba(0, 0, 0, 1)"
        }}
      >
        {garmentId ? "Edit Garment" : "Add New Garment"}
      </Typography>
      <Box sx={{ padding: "0.5rem 0" }}>
        <Typography
          variant="body1"
          sx={{
            marginBottom: "0.4rem",
            fontSize: "14px !important",
            fontWeight: 600,
            fontFamily: "Poppins",
            color: "rgba(0, 0, 0, 1)"
          }}
        >
          Garment Type <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
        </Typography>
        <RadioGroup
          value={garmentFormData?.garmentType}
          row
          aria-labelledby="demo-row-radio-buttons-group-label"
          name="row-radio-buttons-group"
          sx={{ display: "flex", justifyContent: "start", gap: 3 }}
          onChange={handleGarmentType}
        >
          <FormControlLabel
            value="Base"
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: "14px !important",
                fontWeight: 500,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)"
              },
              "& .Mui-checked": {
                color: "#E77A50 !important"
              }
            }}
            control={<CustomRadio />}
            label="Base"
          />
          <FormControlLabel
            value="Reference"
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: "14px !important",
                fontWeight: 500,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)"
              },
              "& .Mui-checked": {
                color: "#E77A50 !important"
              }
            }}
            control={<CustomRadio />}
            label="Reference"
          />
        </RadioGroup>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem !important",
                fontWeight: 400,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)",
                marginBottom: "0.4rem"
              }}
            >
              Enter Garment/Item Name{" "}
              <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
            </Typography>

            <InputTextMui
              onChange={e => {
                errors.name = null;
                setGarmentFormData(prevData => ({
                  ...prevData,
                  name: e.target.value
                }));
              }}
              placeholder="Enter Garment/Item name"
              variant="outlined"
              fullWidth
              value={garmentFormData?.name}
              sx={{
                width: "100%",
                marginRight: 0,
                borderRadius: "0.75rem !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  "::placeholder": {
                    color: "rgba(102, 102, 102, 1) !important"
                  }
                }
              }}
            />

            {errors?.name ? (
              <Typography color="error">{errors?.name}</Typography>
            ) : (
              <></>
            )}
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem !important",
                fontWeight: 400,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)",
                marginBottom: "0.4rem"
              }}
            >
              Enter Garment/Item Short Code{" "}
              <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
            </Typography>

            <InputTextMui
              onChange={e => {
                errors.shortCode = null;
                setGarmentFormData(prevData => ({
                  ...prevData,
                  shortCode: e.target.value
                }));
              }}
              placeholder="Enter Garment/Item short code here"
              variant="outlined"
              fullWidth
              value={garmentFormData?.shortCode}
              sx={{
                width: "100%",
                marginRight: 0,
                borderRadius: "0.75rem !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  "::placeholder": {
                    color: "rgba(102, 102, 102, 1) !important"
                  }
                }
              }}
            />

            {errors?.shortCode ? (
              <Typography color="error">{errors?.shortCode}</Typography>
            ) : (
              <></>
            )}
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ padding: "0.9rem 0 0.5rem 0" }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: "1rem !important",
            fontWeight: 400,
            fontFamily: "Poppins",
            color: "rgba(0, 0, 0, 1)",
            marginBottom: "0.4rem"
          }}
        >
          Garment/Item Service (Multiple Selection Allowed){" "}
          <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
        </Typography>
        <CustomSelectNew
          placeholder="Select Garment/Item Service"
          options={serviceListOptions}
          value={garmentFormData?.services.map(service => service.value)}
          sx={{
            width: "100%",
            marginRight: 0,
            "& .MuiInputBase-input": {
              fontFamily: "Poppins, sans-serif",
              fontSize: "16px",
              fontWeight: 400,
              color: "rgba(102, 102, 102, 1) !important"
            }
          }}
          isCheckbox
          multiSelect
          handleChange={event => {
            errors.services = null;
            const selectedValues = event.target.value;
            const previousValues =
              garmentFormData?.services.map(s => s.value) || [];

            // Helper: recursively collect all subservice values
            const collectAllChildren = service => {
              let all = [];
              if (service.children && service.children.length > 0) {
                for (const child of service.children) {
                  all.push(child.value);
                  all = all.concat(collectAllChildren(child));
                }
              }
              return all;
            };

            // Helper: find a service recursively by value
            const findServiceRecursively = (options, serviceVal) => {
              for (const opt of options) {
                if (opt.value === serviceVal) return opt;
                if (opt.children && opt.children.length > 0) {
                  const found = findServiceRecursively(
                    opt.children,
                    serviceVal
                  );
                  if (found) return found;
                }
              }
              return null;
            };

            let finalSelected = new Set(selectedValues);

            // Find what changed (added or removed)
            const added = selectedValues.filter(
              v => !previousValues.includes(v)
            );
            const removed = previousValues.filter(
              v => !selectedValues.includes(v)
            );

            // RULE 1: If parent was added → select all its children
            for (const val of added) {
              const svc = findServiceRecursively(serviceListOptions, val);
              if (svc && svc.children && svc.children.length > 0) {
                const allChildren = collectAllChildren(svc);
                allChildren.forEach(v => finalSelected.add(v));
              }
            }

            // NEW RULE: If parent was removed → remove all its children
            for (const val of removed) {
              const svc = findServiceRecursively(serviceListOptions, val);
              if (svc && svc.children && svc.children.length > 0) {
                const allChildren = collectAllChildren(svc);
                allChildren.forEach(v => finalSelected.delete(v));
                finalSelected.delete(val); // also remove parent
              }
            }

            // RULE 2: If child was removed → remove parent
            for (const val of removed) {
              const svc = findServiceRecursively(serviceListOptions, val);
              if (svc && svc.isSubService) {
                // Find and remove parent
                const parent = serviceListOptions.find(parent =>
                  parent.children?.some(child => child.value === val)
                );
                if (parent) {
                  finalSelected.delete(parent.value);
                }
              }
            }

            // RULE 3: Sync parent-child relationships
            const syncParentChildRelationship = service => {
              if (service.children && service.children.length > 0) {
                // Recursively process children first
                service.children.forEach(child =>
                  syncParentChildRelationship(child)
                );

                // Check if all children are selected
                const allChildrenSelected = service.children.every(child =>
                  finalSelected.has(child.value)
                );

                if (allChildrenSelected) {
                  // All children selected → select parent
                  finalSelected.add(service.value);
                } else if (finalSelected.has(service.value)) {
                  // Some children missing but parent selected → deselect parent
                  finalSelected.delete(service.value);
                }
              }
            };

            // Apply sync logic to all top-level services
            serviceListOptions.forEach(opt => syncParentChildRelationship(opt));

            // Map to objects
            const selectedServiceObjects = Array.from(finalSelected).map(
              val => {
                const matchedService = findServiceRecursively(
                  serviceListOptions,
                  val
                );
                return {
                  key: matchedService?.key || "",
                  value: val
                };
              }
            );

            setGarmentFormData(prevData => ({
              ...prevData,
              services: selectedServiceObjects
            }));
          }}
          fullWidth
        />
        {errors?.services ? (
          <Typography color="error">{errors?.services}</Typography>
        ) : (
          <></>
        )}
      </Box>
      <Box sx={{ padding: "0.5rem 0" }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: "1rem !important",
            fontWeight: 400,
            fontFamily: "Poppins",
            color: "rgba(0, 0, 0, 1)",
            marginBottom: "0.4rem"
          }}
        >
          Garment/Item Category{" "}
          <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
        </Typography>
        <CustomSelectNew
          fullWidth
          // inputLabel='Select Garment Category'
          placeholder="Select Garment Category"
          queryObject={garmentCategoryListQueryObject}
          options={garmentTypes}
          value={garmentFormData?.garmentCategory}
          sx={{
            width: "100%",
            marginRight: 0,
            "& .MuiInputBase-input": {
              fontFamily: "Poppins, sans-serif",
              fontSize: "16px",
              fontWeight: 400,
              color: "rgba(102, 102, 102, 1) !important"

              // '::placeholder': {
              //   color: 'rgba(102, 102, 102, 1) !important'
              // }
            }
          }}
          infiniteScroll
          isRadio
          handleChange={e => {
            errors.garmentCategory = null;
            setGarmentFormData(prevData => ({
              ...prevData,
              garmentCategory: e.target.value
            }));
          }}
        />
        {errors?.garmentCategory ? (
          <Typography color="error">{errors?.garmentCategory}</Typography>
        ) : (
          <></>
        )}
      </Box>

      {isCategoryShoe ? (
        <Grid container spacing={2} sx={{ paddingTop: "0.5rem" }}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem !important",
                fontWeight: 400,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)",
                marginBottom: "0.4rem"
              }}
            >
              Left Article{" "}
              <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
            </Typography>

            <InputTextMui
              onChange={e => {
                errors.leftArticle = null;
                setGarmentFormData(prevData => ({
                  ...prevData,
                  leftArticle: e.target.value
                }));
              }}
              placeholder="Enter garment price"
              variant="outlined"
              fullWidth
              value={garmentFormData?.leftArticle}
              sx={{
                width: "100%",
                marginRight: 0,
                borderRadius: "0.75rem !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  "::placeholder": {
                    color: "rgba(102, 102, 102, 1) !important"
                  }
                }
              }}
            />
            {errors?.leftArticle ? (
              <Typography color="error">{errors?.leftArticle}</Typography>
            ) : (
              <></>
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem !important",
                fontWeight: 400,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)",
                marginBottom: "0.4rem"
              }}
            >
              Left Article Price{" "}
              <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
            </Typography>

            <InputTextMui
              onChange={e => {
                errors.leftArticlePrice = null;
                setGarmentFormData(prevData => ({
                  ...prevData,
                  leftArticlePrice: e.target.value
                }));
              }}
              placeholder="Enter garment price"
              variant="outlined"
              fullWidth
              value={garmentFormData?.leftArticlePrice}
              sx={{
                width: "100%",
                marginRight: 0,
                borderRadius: "0.75rem !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  "::placeholder": {
                    color: "rgba(102, 102, 102, 1) !important"
                  }
                }
              }}
            />
            {errors?.leftArticlePrice ? (
              <Typography color="error">{errors?.leftArticlePrice}</Typography>
            ) : (
              <></>
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem !important",
                fontWeight: 400,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)",
                marginBottom: "0.4rem"
              }}
            >
              Right Article{" "}
              <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
            </Typography>

            <InputTextMui
              value={garmentFormData?.rightArticle}
              onChange={e => {
                errors.rightArticle = null;
                setGarmentFormData(prevData => ({
                  ...prevData,
                  rightArticle: e.target.value
                }));
              }}
              placeholder="Enter garment price"
              variant="outlined"
              fullWidth
              sx={{
                width: "100%",
                marginRight: 0,
                borderRadius: "0.75rem !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  "::placeholder": {
                    color: "rgba(102, 102, 102, 1) !important"
                  }
                }
              }}
            />
            {errors?.rightArticle ? (
              <Typography color="error">{errors?.rightArticle}</Typography>
            ) : (
              <></>
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem !important",
                fontWeight: 400,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)",
                marginBottom: "0.4rem"
              }}
            >
              Right Article Price{" "}
              <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
            </Typography>

            <InputTextMui
              onChange={e => {
                errors.rightArticlePrice = null;
                setGarmentFormData(prevData => ({
                  ...prevData,
                  rightArticlePrice: e.target.value
                }));
              }}
              placeholder="Enter garment price"
              variant="outlined"
              fullWidth
              value={garmentFormData?.rightArticlePrice}
              sx={{
                width: "100%",
                marginRight: 0,
                borderRadius: "0.75rem !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  "::placeholder": {
                    color: "rgba(102, 102, 102, 1) !important"
                  }
                }
              }}
            />
            {errors?.rightArticlePrice ? (
              <Typography color="error">{errors?.rightArticlePrice}</Typography>
            ) : (
              <></>
            )}
          </Grid>
        </Grid>
      ) : (
        garmentFormData?.garmentType === "Base" && (
          <Box sx={{ padding: "0.6rem 0 0 0" }}>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem !important",
                fontWeight: 400,
                fontFamily: "Poppins",
                color: "rgba(0, 0, 0, 1)",
                marginBottom: "0.4rem"
              }}
            >
              Garment Price
            </Typography>

            <InputTextMui
              onChange={e => {
                errors.price = null;
                setGarmentFormData(prevData => ({
                  ...prevData,
                  price: e.target.value
                }));
              }}
              placeholder="Enter garment price"
              variant="outlined"
              fullWidth
              value={garmentFormData?.price}
              sx={{
                width: "100%",
                marginRight: 0,
                borderRadius: "0.75rem !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  "::placeholder": {
                    color: "rgba(102, 102, 102, 1) !important"
                  }
                }
              }}
            />

            {errors?.price ? (
              <Typography color="error">{errors?.price}</Typography>
            ) : (
              <></>
            )}
          </Box>
        )
      )}

      {enableReference ? (
        <Grid container spacing={2} sx={{ paddingTop: "1rem" }}>
          <Grid item xs={12} md={6}>
            <Box sx={{ width: "100%" }}>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "1rem !important",
                  fontWeight: 400,
                  fontFamily: "Poppins",
                  color: "rgba(0, 0, 0, 1)",
                  marginBottom: "0.4rem"
                }}
              >
                Base Garment
              </Typography>
              <CustomSelectNew
                fullWidth
                placeholder="Select Base Garment"
                options={referenceGarment}
                value={garmentFormData?.referenceGarment}
                sx={{
                  width: "100%",
                  marginRight: 0,
                  "& .MuiInputBase-input": {
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "rgba(102, 102, 102, 1) !important"

                    // '::placeholder': {
                    //   color: 'rgba(102, 102, 102, 1) !important'
                    // }
                  }
                }}
                queryObject={baseGarmentListQueryObject}
                infiniteScroll
                isRadio
                handleChange={e =>
                  setGarmentFormData(prevData => ({
                    ...prevData,
                    referenceGarment: e.target.value
                  }))
                }
              />
              {errors?.referenceGarment ? (
                <Typography color="error">
                  {errors?.referenceGarment}
                </Typography>
              ) : (
                <></>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ width: "100%" }}>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "1rem !important",
                  fontWeight: 400,
                  fontFamily: "Poppins",
                  color: "rgba(0, 0, 0, 1)",
                  marginBottom: "0.4rem"
                }}
              >
                Base Garment Multiplier (in %)
              </Typography>
              <InputTextMui
                value={garmentFormData?.referenceMultiplier}
                type="text"
                fullWidth
                placeholder="Enter referenceMultiplier (120%)"
                onChange={event => {
                  errors.referenceMultiplier = "";
                  const newValue = event.target.value;
                  if (/^\d*$/.test(newValue)) {
                    errors.serviceRate = "";
                    setGarmentFormData(prevData => ({
                      ...prevData,
                      referenceMultiplier: newValue
                    }));
                  }
                }}
                sx={{
                  width: "100%",
                  marginRight: 0,
                  borderRadius: "0.75rem !important",
                  "& .MuiInputBase-input": {
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    "::placeholder": {
                      color: "rgba(102, 102, 102, 1) !important"
                    }
                  }
                }}
              />
              <Typography
                variant="body1"
                sx={{
                  fontSize: "12px",
                  textAlign: "start",
                  fontWeight: 500,
                  marginTop: "0.5rem",
                  fontFamily: "Poppins"
                }}
              >
                Eg: Price of shirt is rs 100 then price of sweatshirt is rs 120
              </Typography>
              {errors?.referenceMultiplier ? (
                <Typography color="error">
                  {errors?.referenceMultiplier}
                </Typography>
              ) : (
                <></>
              )}
            </Box>
          </Grid>
        </Grid>
      ) : (
        <></>
      )}
      {/* {garmentFormData?.garmentType === 'Reference' && (
        <Box sx={{ padding: '0.5rem 0' }}>
          <Typography
            variant='body1'
            sx={{
              fontSize: '1rem !important',
              fontWeight: 500,
              marginBottom: '0.4rem'
            }}
          >
            Measurement Unit *
          </Typography>
          <RadioGroup
            row
            value={garmentFormData?.measurementUnit}
            aria-labelledby='demo-row-radio-buttons-group-label'
            name='row-radio-buttons-group'
            sx={{ display: 'flex', justifyContent: 'start', gap: 3 }}
            onChange={event => {
              errors.measurementUnit = null

              setGarmentFormData(prevData => ({
                ...prevData,
                measurementUnit: event.target.value
              }))
            }}
          >
            <FormControlLabel
              value='PerPiece'
              sx={{
                '& .MuiFormControlLabel-label': { fontSize: '0.9rem' },
                '& .Mui-checked': {
                  color: theme.palette.primary.light
                }
              }}
              control={<Radio />}
              label='Fold'
            />
            <FormControlLabel
              value='PerWeight'
              sx={{
                '& .MuiFormControlLabel-label': { fontSize: '0.9rem' },
                '& .Mui-checked': {
                  color: theme.palette.primary.light
                }
              }}
              control={<Radio />}
              label='Hanger'
            />
          </RadioGroup>
          {errors?.measurementUnit ? (
            <Typography color='error'>{errors?.measurementUnit}</Typography>
          ) : (
            <></>
          )}
        </Box>
      )} */}
      <Box sx={{ padding: "0.5rem 0" }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: "14px !important",
            fontWeight: 600,
            marginBottom: "0.4rem",
            fontFamily: "Poppins",
            color: "rgba(0, 0, 0, 1)"
          }}
        >
          Default Packaging Type
        </Typography>
        <RadioGroup
          row
          value={garmentFormData?.packagingType || "Fold"}
          name="row-radio-buttons-group"
          sx={{ display: "flex", justifyContent: "start", gap: 3 }}
          onChange={event => {
            errors.packagingType = null;
            setGarmentFormData(prevData => ({
              ...prevData,
              packagingType: event.target.value
            }));
          }}
        >
          <FormControlLabel
            value="Fold"
            control={<CustomRadio />}
            label="Fold"
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: "14px",
                fontWeight: 500,
                color: "rgba(0, 0, 0, 1)",
                fontFamily: "Poppins, sans-serif"
              }
            }}
          />{" "}
          <FormControlLabel
            value="Hanger"
            control={<CustomRadio />}
            label="Hanger"
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: "14px",
                fontWeight: 500,
                color: "rgba(0, 0, 0, 1)",
                fontFamily: "Poppins, sans-serif"
              }
            }}
          />
        </RadioGroup>

        {errors?.packagingType ? (
          <Typography color="error">{errors?.packagingType}</Typography>
        ) : (
          <></>
        )}
      </Box>

      <Box sx={{ padding: "0.2rem 0 0.5rem 0" }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: "1rem !important",
            fontWeight: 400,
            fontFamily: "Poppins",
            color: "rgba(0, 0, 0, 1)",
            display: "flex",
            marginBottom: "0.4rem",
            alignItems: "center", // ensure icon aligns vertically
            gap: "4px" // optional spacing between text and icon
          }}
        >
          Upload Icon <span style={{ color: "rgba(255, 0, 0, 1)" }}>*</span>
          <Tooltip
            title={
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    marginBottom: "4px",
                    fontSize: "14px",
                    fontFamily: "Poppins"
                  }}
                >
                  INSTRUCTIONS:
                </div>
                <div>1. image should be in 200*200</div>
                <div>2. max size 1Mb</div>
                <div>3. Should be in .png format only</div>
              </div>
            }
            arrow
            placement="right"
            slotProps={{
              tooltip: {
                sx: {
                  backgroundColor: "rgba(255, 191, 166, 1) !important",
                  color: "rgba(0, 0, 0, 1) !important",
                  fontSize: "14px !important",
                  fontWeight: "400 !important",
                  fontFamily: "Poppins, sans-serif !important",
                  width: "auto !important",
                  maxWidth: "none !important",
                  minHeight: "80px !important",
                  padding: "12px 16px !important",
                  display: "flex",
                  alignItems: "flex-start",
                  whiteSpace: "nowrap",
                  "& .MuiTooltip-arrow": {
                    color: "#FFBFA6 !important"
                  }
                }
              }
            }}
          >
            <IconButton sx={{ padding: 0, mb: 0.5 }}>
              <Info size={22} color="#343330" />
            </IconButton>
          </Tooltip>
        </Typography>

        {!garmentFormData?.icon ? (
          <Box
            component="label"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              height: 50,
              border: "1px solid rgba(209, 209, 209, 1)",
              borderRadius: 2,
              backgroundColor: "#FFF",
              color: "#000",
              cursor: "pointer",
              mt: 1,
              padding: "0 1rem"
            }}
          >
            <input
              type="file"
              accept="image/png, image/jpeg"
              style={{ display: "none" }}
              onChange={event => {
                errors.icon = null;
                handleImageUpload(event);
              }}
            />
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "16px",
                fontWeight: 400,
                color: "rgba(102, 102, 102, 1)"
              }}
            >
              Upload
            </Typography>
            <UploadSimple size={24} weight="bold" />
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              mt: 2
            }}
          >
            <img
              src={garmentFormData?.iconPreview}
              alt="Uploaded Preview"
              style={{ maxWidth: 200, maxHeight: 200, borderRadius: 4 }}
            />
            <Box
              sx={{
                position: "relative",
                cursor: "pointer",
                marginTop: "0.5rem"
              }}
              onClick={() => {
                setGarmentFormData(prevData => ({
                  ...prevData,
                  icon: ""
                }));
              }}
            >
              <XCircle size={22} />
            </Box>
          </Box>
        )}

        {errors?.icon && <Typography color="error">{errors?.icon}</Typography>}
      </Box>

      <Box sx={{ mt: 0, width: "100%" }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={garmentFormData?.isActive ?? true}
              onChange={event => {
                if (!event.target.checked) {
                  // user trying to deactivate → open confirmation popup
                  setInactivePopupOpen(true);
                } else {
                  // directly activate
                  setGarmentFormData(prev => ({ ...prev, isActive: true }));
                }
              }}
              sx={{
                color: "#B0B0B0",
                "&.Mui-checked": {
                  color: "rgba(231,122,80,1)" // orange tick color
                }
              }}
            />
          }
          label={
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                color: "rgba(0, 0, 0, 1)"
              }}
            >
              Active
            </Typography>
          }
        />
      </Box>

      <Stack
        direction={"row"}
        spacing={1}
        sx={{
          margin: "1.5rem 0 2rem 0",
          [theme.breakpoints.up("sm")]: { justifyContent: "flex-end" }
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row-reverse",
            mt: 2,
            mb: 2,
            gap: 2,
            width: "100%"
          }}
        >
          <ButtonMui
            type="submit"
            fullWidth
            buttonType="primary"
            onClick={handleGarment}
            disabled={
              type === "edit" ? updateGarmentLoading : addGarmentLoading
            }
            sx={{
              width: "5.25rem",
              fontFamily: "Poppins, sans-serif",
              fontSize: "14px",
              fontWeight: 700
            }}
          >
            {type === "edit" ? <>Update</> : <>Add</>}
          </ButtonMui>
          <ButtonMui
            onClick={() => {
              // close();
              history.push("/master-data/garments-management");
            }}
            sx={{
              width: "5.25rem",
              fontFamily: "Poppins, sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "rgba(0, 0, 0, 1)",
              backgroundColor: "#fff !important",
              border: "1px solid rgba(0, 0, 0, 1)"
            }}
            fullWidth
            buttonType="secondary"
            disabled={
              type === "edit" ? updateGarmentLoading : addGarmentLoading
            }
          >
            Cancel
          </ButtonMui>
        </Box>
      </Stack>
      <InActivePopUp
        open={inactivePopupOpen}
        onClose={() => setInactivePopupOpen(false)}
        onConfirm={() => {
          setGarmentFormData(prev => ({ ...prev, isActive: false })); // deactivate confirmed
          setInactivePopupOpen(false);
        }}
      />
      <GarmentCreatedPopUp
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleDialogClose}
      />
      <Dialog
        open={openCrop}
        onClose={() => setOpenCrop(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogContent
          sx={{
            position: "relative",
            height: 400,
            background: "#333",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          {imageSrc && (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          )}
        </DialogContent>
        <DialogActions
          sx={{ justifyContent: "space-between", padding: "1rem" }}
        >
          <ButtonMui
            sx={{
              px: 4,
              backgroundColor: "white",
              "&:hover": { backgroundColor: "white" },
              fontSize: "14px !important",
              lineHeight: 1.3,
              fontWeight: 600,
              border: "1px solid rgba(0,0,0,1)",
              minWidth: "80px",
              minHeight: "45px",
              borderRadius: "10px",
              fontFamily: "Poppins",
              color: "rgba(0,0,0,1)"
            }}
            onClick={() => setOpenCrop(false)}
          >
            Go Back
          </ButtonMui>

          <ButtonMui
            buttonType="primary"
            sx={{
              backgroundColor: "rgba(231, 122, 80, 1)",
              "&:hover": { backgroundColor: "rgba(231, 122, 80, 1)" },
              px: 4,
              fontSize: "14px !important",
              lineHeight: 1.3,
              fontWeight: 600,
              minWidth: "140px",
              minHeight: "45px",
              borderRadius: "10px",
              fontFamily: "Poppins",
              padding: "0.5rem 0.4rem !important"
            }}
            onClick={handleSaveCrop}
          >
            Save
          </ButtonMui>
        </DialogActions>
      </Dialog>
    </form>
  );
};

export default AddGarments;
