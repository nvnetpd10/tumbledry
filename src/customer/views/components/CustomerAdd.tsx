import CakeIcon from "@assets/images/cake.svg";
import GlassIcon from "@assets/images/drink.svg";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import SearchIconSvg from "@saleor/_assets/svgIcons/SearchIconSvg";
import {
  Grid,
  InputAdornment,
  InputLabel,
  Stack,
  ToggleButton,
  ToggleButtonGroup
} from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { useRestQuery } from "@saleor/hooks/useRestQuery";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser.ts";
import { parse as parseQs } from "qs";
import NotFound from "@saleor/NotFound";
import { CustomerSource as source } from "@saleor/types/globalTypes";
import { City, Country, State } from "country-state-city";
import { cloneDeep, debounce } from "lodash";
import moment from "moment-timezone";
import { useState } from "react";
import * as React from "react";
import { useIntl } from "react-intl";
import { useHistory, useLocation, useParams } from "react-router";
import Flag from "react-world-flags";

import {
  useAttachStore,
  useCustomerCreate,
  useCustomerRegister
} from "../mutations";
import {
  useCustomersListingQuery,
  usePhoneOrEmailExistsQuery
} from "../queries";
import FormSkeleton from "./FormSkeleton";
import CustomerPromotionModal from "./CustomerPromotionModal";
import { customerPath } from "@saleor/customers/urls";
import {
  CalendarBlank,
  FileX,
  Percent,
  StackSimple
} from "@phosphor-icons/react";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import { useCustomerSearchQuery } from "../queries";
import MigrateCustomerModal from "./MigrateCustomerModal";
import CustomerTransferModal from "./CustomerTransferModal";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
interface FormData {
  prefix: string;
  email: string | null;
  name: string | null;
  phone: string | null;
  phone_prefix: string | null;
  streetAddress1: null | string;
  streetAddress2: null | string;
  city: null | string;
  state: null | string;
  countryCode: string | null;
  landmark: string | null;
  barcode: string | null;
  pinCode: string | null;
  cityArea: string | null;
  registration_source: string | null;
  marketing_source: string | null;
  secondary_phone: string | null;
  customer_GSTIN: string | null;
  birthday: string | null;
  anniversary: string | null;
  remarks: string | null;
  discount: string | null;
  discountType: string | null;
  coordinates: string | null;
  extra1: string | null;
  extra2: string | null;
  extra4: string | null;
  extra3: string | null;
}

const useStyles = makeStyles(
  theme => ({
    InputText: {
      boxShadow: "none !important",
      padding: "0.1rem 0",
      borderRadius: "0.75rem !important",
      "& fieldset": {
        borderWidth: "2px"
      }
    },
    customDatePicker: {
      "& fieldset": {
        borderWidth: "2px !important"
      }
    }
  }),
  { name: "customerAdd" }
);

const AddCustomer = props => {
  const navigate = useHistory();
  const location = useLocation();
  const params = parseQs(location.search.substr(1));
  const customerDetail = (params?.customer_detail as string) || "";
  const from = (params?.from as string) || "";
  const fromMigrationModal = from === "customer-migration-modal";
  const urlCustomerId = useParams().id;
  const classes = useStyles();
  const [pincodeStateEntered, setPincodeStateEntered] = useState(false);
  // const { id } = useParams();

  const { store } = useUser();
  const [selectedCustomer, setSelectedCustomer] = React.useState(null);
  const [redirectionId, setRedirectionId] = useState("");
  // const [isFirstRender, setIsFirstRender] = React.useState<boolean>(true);
  const theme = useTheme();
  const [primaryDetails, setPrimaryDetails] = useState<{
    email: string;
    phone: string | number;
  }>({
    email: "",
    phone: ""
  });

  const customerSource = [
    { key: "WALK_IN_CUSTOMER", value: "Walk in Customer" },
    { key: "MOBILE_POS", value: "Mobile POS" },
    { key: "WHATSAPP_BOT", value: "Whatsapp Bot" },
    { key: "CUSTOMER_CALL", value: "Customer Call" }
  ];

  const selectedStore = store?.id
    ? { key: store?.id, value: store?.id }
    : { key: null, value: null };
  const notify = useNotifier();
  const intl = useIntl();
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);
  const [promotionalModalVisibility, setPromotionalModalVisibility] = useState<
    boolean
  >(false);
  const [
    customerMigrateModalVisibility,
    setCustomerMigrateModalVisibility
  ] = useState<boolean>(false);
  const [
    customerTransferModalVisibility,
    setCustomerTransferModalVisibility
  ] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    prefix: "MALE",
    email: "",
    name: "",
    phone: "",
    phone_prefix: "+91",
    barcode: "",
    pinCode: "",
    streetAddress1: "",
    streetAddress2: "",
    landmark: "",
    cityArea: "",
    city: "",
    countryCode: "",
    state: "",
    registration_source: "Walk in Customer",
    marketing_source: "",
    secondary_phone: "",
    customer_GSTIN: "",
    birthday: null,
    anniversary: null,
    remarks: "",
    discount: "",
    discountType: "PERCENT",
    extra1: "",
    extra2: "",
    extra4: "",
    extra3: "",
    coordinates: ""
  });
  const getCustomerLatLng = addressString =>
    `${
      process.env.REACT_APP_REST_URI
    }/getCoordinates/?address=${encodeURIComponent(addressString)}`;
  const {
    data: searchData,
    loading: searchLoading,
    refetch: searchRefetch,
    reset: searchDataReset
  } = useRestQuery({
    url: getCustomerLatLng(
      [
        formData.landmark,
        formData.streetAddress1,
        formData.streetAddress2,
        formData.cityArea,
        formData.city,
        formData.state,
        formData.pinCode
      ]
        .filter(Boolean)
        .join(", ")
    ),
    debounceDelay: 1000,
    skip:
      [
        formData.landmark,
        formData.streetAddress1,
        formData.streetAddress2,
        formData.cityArea,
        formData.city,
        formData.state,
        formData.pinCode
      ]
        .filter(Boolean)
        .join(", ").length === 0 ||
      !pincodeStateEntered ||
      !formData.pinCode ||
      !formData.city ||
      !formData.state ||
      !!selectedCustomer
  });
  const [customerList, setCustomerList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const allCountryList = Country.getAllCountries();
  const [searchInputValue, setSearchInputValue] = React.useState("");
  const [countryList, setCountryList] = useState(
    allCountryList.map(country => ({
      key: (
        <Box sx={{ display: "flex", alignItems: "center" }}>
          +{country.phonecode.replace("+", "")}{" "}
          <Flag code={country.isoCode} style={{ marginLeft: 10, width: 24 }} />
        </Box>
      ),
      value: `+${country.phonecode.replace("+", "")}`
    }))
  );
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  // const [attachStore] = useAttachStore({
  //   onCompleted: async (data: any) => {
  //     const errors = data?.attachStore?.accountStoreError;
  //     if (errors?.length) {
  //       notify({
  //         status: "error",
  //         text: intl.formatMessage({
  //           defaultMessage: errors[0].message,
  //           description: errors[0].message,
  //           id: "attach_store_fail"
  //         })
  //       });
  //       // await refetch();
  //     }
  //   },
  //   onError: (err: any) => {
  //     console.error("Customer Attach Store Error: ", err);
  //   }
  // });
  const [customerRegister] = useCustomerRegister({
    onCompleted: async (data: any) => {
      const errors = data?.customerRegister?.accountErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: errors[0].message,
            id: "customer_register_fail"
          })
        });
        setIsFormSubmitting(false);
      }
      //  else {
      // const variables = {
      //   input: {
      //     customerId: data.customerRegister?.user?.id,
      //     storeId: selectedStore.value
      //   }
      // };
      // await attachStore({ variables });
      // }
    },
    onError: (err: any) => {
      console.error("Customer Register Error: ", err);
      setIsFormSubmitting(false);
    }
  });

  const [
    customerCreate,
    { loading: customerCreateLoading }
  ] = useCustomerCreate({
    onCompleted: async (data: any) => {
      const errors = data?.customerCreate?.accountErrors;
      if (errors?.length) {
        if (
          errors[0].message === "Provided address is outside serviceable area"
        ) {
          setCustomerMigrateModalVisibility(true);
        } else {
          notify({
            status: "error",
            text: intl.formatMessage({
              defaultMessage: errors[0].message,
              description: errors[0].message,
              id: "customer_create_fail"
            })
          });
        }
      }
      setIsFormSubmitting(false);
    },
    onError: (err: any) => {
      console.error("Customer Create Error: ", err);
      setIsFormSubmitting(false);
    }
  });

  const { data } = usePhoneOrEmailExistsQuery({
    displayLoader: false,
    skip: !(primaryDetails.phone && primaryDetails.email),
    variables: {
      phone: primaryDetails.phone,
      email: primaryDetails.email
    },
    onCompleted: data => {
      const exists = data?.isPhoneOrEmailExists.exists;
      const remark = data?.isPhoneOrEmailExists.remark;
      if (exists) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: remark,
            description: "Error message when phone or email already exists",
            id: "phone_or_email_exists"
          })
        });
      }
    }
  });

  const {
    data: customersListData,
    loading: customersListLoading,
    error: customersListError,
    loadMore: customersListLoadMoreData,
    refetch
  } = useCustomerSearchQuery({
    displayLoader: true,
    variables: {
      first: urlCustomerId && searchTerm.length === 0 ? 1 : 10,
      filter: {
        ...(searchTerm.length > 0
          ? { search: searchTerm }
          : urlCustomerId && searchTerm.length === 0
          ? { customerId: decodeURIComponent(urlCustomerId) }
          : {}),
        ...(from !== "customer-migration-modal" && selectedStore
          ? { store: [selectedStore.value] }
          : {})
      }
    },
    skip: searchTerm.length === 0 && !urlCustomerId
  });

  React.useEffect(() => {
    console.info("customer list error", customersListError);
    if (customersListLoading) {
      return;
    }
    if (customersListError) {
      const againRefetch = async () => {
        await refetch();
      };
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Customer Fetch Error",
          description: customersListError,
          id: "customers_list_fetch_fail"
        })
      });
      // setTimeout(() => {
      //   againRefetch();
      // }, 3000);
      return;
    }
    if (customersListData) {
      const customerData = customersListData.customers.edges;
      if (urlCustomerId && searchTerm.length === 0) {
        setSelectedCustomer(customerData[0]);
      } else {
        setCustomerList(customerData);
      }
    }
  }, [customersListLoading]);

  const pageTitle = selectedCustomer ? "Edit Customer" : "Add New Customer";
  const EditCustomer = !!selectedCustomer || false;
  function extractName(fullName) {
    if (!fullName?.trim()) {
      return { firstName: null, lastName: null };
    }

    const [firstName, ...lastNameParts] = fullName.trim().split(/\s+/);
    return {
      firstName: firstName || null,
      lastName: lastNameParts.length ? lastNameParts.join(" ") : null
    };
  }
  function removePrefix(numberWithPrefix) {
    const country = allCountryList?.find(country =>
      numberWithPrefix
        ?.replace("+", "")
        ?.startsWith(country.phonecode.replace("+", ""))
    );

    if (!country) {
      return { phone: numberWithPrefix, prefix: "" };
    }
    return {
      phone: numberWithPrefix.slice(country.phonecode.length + 1),
      prefix: numberWithPrefix.slice(0, country.phonecode.length + 1)
    };
  }

  const { errors, validate, validateCustomField } = useFormValidate(formData, [
    { key: "name", title: "Full Name", validation: { type: "name" } },
    { key: "phone", title: "Mob No.", validation: { type: "phone" } },
    {
      key: "email",
      title: "Email",
      validation: { type: "email" }
    },
    {
      key: "customer_GSTIN",
      title: "Customer GSTIN",
      validation: { type: "gstin", required: false }
    },
    { key: "pinCode", title: "Pincode", validation: { type: "zip_code" } },
    { key: "streetAddress1", title: "Flat/House No./Floor No." },
    { key: "streetAddress2", title: "Society/Apartment/Colony" },
    { key: "cityArea", title: "Area/Locality" },
    { key: "registration_source", title: "Registration Source" },
    { key: "city", title: "City" },
    { key: "state", title: "State" }

    // { key: "customer_GSTIN", title: "GSTIN Number", validationType: "gstin" }
  ]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    if (!selectedStore) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Please select Store",
          description: customersListError,
          id: "customers_list_fetch_fail"
        })
      });
      return;
    }

    try {
      setIsFormSubmitting(true);
      if (!!urlCustomerId) {
        await updateCustomer();
      } else {
        await registerCustomer();
      }
    } catch (error) {
      console.error("Error in form submission:", error);
    }
  };

  const updateCustomer = async () => {
    try {
      const variables = {
        input: {
          customerId: decodeURIComponent(urlCustomerId || redirectionId),
          ...createCustomerInput(formData),
          ...(store?.id ? { storeId: store.id } : {}),
          ...(customerMigrateModalVisibility ? { ignoreTerritory: true } : {})
        }
      };

      const { data } = await customerCreate({ variables });
      if (data.customerCreate.accountErrors.length === 0) {
        setRedirectionId(decodeURIComponent(urlCustomerId));
        setCustomerMigrateModalVisibility(false);
        if (fromMigrationModal) {
          setCustomerTransferModalVisibility(true);
        } else {
          navigate.push(customerPath(decodeURIComponent(urlCustomerId)));
        }
      }
    } catch (error) {
      console.error("Error updating customer:", error);
    }
  };

  const registerCustomer = async () => {
    try {
      const { data: user } = await customerRegister({
        variables: {
          email: formData.email,
          phone: formData.phone_prefix + formData.phone
        }
      });
      if (!user?.customerRegister?.user?.id) {
        return;
      }
      setRedirectionId(user.customerRegister.user.id);
      const variables = {
        input: {
          customerId: user.customerRegister.user.id,
          ...(store?.id && { storeId: store.id }),
          ...createCustomerInput(formData),
          ...(customerMigrateModalVisibility ? { ignoreTerritory: true } : {})
        }
      };

      const { data } = await customerCreate({ variables });
      if (data.customerCreate.accountErrors.length === 0) {
        // setRedirectionId(user.customerRegister.user.id);
        setPromotionalModalVisibility(prev => !prev);
      }
    } catch (error) {
      console.error("Error registering customer:", error);
    }
  };

  function formatLatLng(lat, lng) {
    if (lat == null || lng == null) {
      return "";
    }
    return `lat ${lat}°, long ${lng}°`;
  }

  const createCustomerInput = (formData: any) => ({
    ...extractName(formData.name),
    tag:
      customerSource.find(
        source => source.value === formData.registration_source
      )?.key || "",
    extras: {
      barcode: formData.barcode ?? "",
      customerGstin: formData.customer_GSTIN ?? "",
      birthday: formData.birthday ?? null,
      anniversary: formData.anniversary ?? null,
      marketingSource: formData.marketing_source ?? "",
      gender: formData.prefix ?? "",
      discount: formData.discount ?? "",
      extraFields: [
        { key: "secondary_phone", value: formData.secondary_phone ?? "" },
        { key: "discountType", value: formData.discountType ?? "" },
        { key: "remarks", value: formData.remarks ?? "" },
        { key: "extra1", value: formData.extra1 ?? "" },
        { key: "extra2", value: formData.extra2 ?? "" },
        { key: "extra4", value: formData.extra4 ?? "" },
        { key: "extra3", value: formData.extra3 ?? "" }
      ]
    },
    defaultShippingAddress: {
      postalCode: formData.pinCode,
      cityArea: formData.cityArea,
      streetAddress1: formData.streetAddress1,
      streetAddress2: formData.streetAddress2,
      city: formData.city,
      country:
        allCountryList?.find(
          country =>
            country.phonecode.replace("+", "") ===
            formData.phone_prefix?.replace("+", "")
        )?.isoCode ?? "",
      countryArea: formData.state,
      companyName: formData.landmark
    }
  });

  const handlePhoneBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const validationErrors = validateCustomField(
      { ...primaryDetails, phone: value },
      [{ key: "phone", title: "Mob No.", validation: { type: "phone" } }]
    );
    if (Object.keys(validationErrors).length === 0) {
      setPrimaryDetails(prev => ({ ...prev, phone: value }));
    }
  };

  const handleEmailBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const validationErrors = validateCustomField(
      { ...primaryDetails, email: value },
      [
        { key: "phone", title: "Mob No.", validation: { type: "phone" } },
        {
          key: "email",
          title: "Email",
          validation: { type: "email" }
        }
      ]
    );
    if (Object.keys(validationErrors).length === 0) {
      setPrimaryDetails(prev => ({ ...prev, email: value }));
    }
  };

  const prefixOptions = { "Mr.": "MALE", "Ms.": "FEMALE" };

  // const customerSource = [
  //   { key: "Walk In", value: source.WALK_IN_CUSTOMER },
  //   { key: "Mobile App", value: source.MOBILE_POS },
  //   { key: "Customer Center", value: source.CUSTOMER_CALL },
  //   { key: "WhatsApp Bot", value: source.WHATSAPP_BOT }
  // ];
  const handleCountrySearchChange = (inputValue: string) => {
    formData.phone_prefix = null;
    const updatedList = allCountryList
      .filter(
        country =>
          country.isoCode
            .toLocaleLowerCase()
            .includes(inputValue.toLocaleLowerCase()) ||
          country.name
            .toLocaleLowerCase()
            .includes(inputValue.toLocaleLowerCase())
      )
      .map(country => ({
        key: (
          <Box sx={{ display: "flex", alignItems: "center" }}>
            +{country.phonecode.replace("+", "")}{" "}
            <Flag
              code={country.isoCode}
              style={{ marginLeft: 10, width: 24 }}
            />
          </Box>
        ),
        value: `+${country.phonecode.replace("+", "")}`
      }));
    setCountryList(updatedList);
  };

  React.useEffect(() => {
    if (location.pathname === "/customers/add") {
      // setIsFirstRender(true);
      setSearchTerm("");
      setCustomerList([]);
      setSelectedCustomer(null);
      searchDataReset();
    }
  }, [location]);
  function toTitleCase(str) {
    const exceptions = new Set([
      "and",
      "or",
      "the",
      "of",
      "in",
      "a",
      "an",
      "but",
      "for",
      "on",
      "at",
      "to",
      "with",
      "as",
      "by",
      "from"
    ]);

    return str
      ?.toLowerCase()
      .split(" ")
      .map((word, index) =>
        exceptions.has(word) && index !== 0
          ? word // Keep lowercase if it's an exception (except for the first word)
          : word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");
  }
  React.useEffect(() => {
    if (selectedCustomer) {
      const tempFormData = cloneDeep(formData);
      tempFormData.email = selectedCustomer.node.email || "";
      tempFormData.name =
        selectedCustomer.node.firstName || selectedCustomer.node.lastName
          ? `${selectedCustomer.node.firstName || ""} ${selectedCustomer.node
              .lastName || ""}`.trim()
          : "";

      const { prefix, phone } = removePrefix(selectedCustomer.node.phone);
      tempFormData.phone_prefix = prefix || "";
      tempFormData.phone = phone || "";
      tempFormData.pinCode = fromMigrationModal
        ? store?.storeAddress?.postalCode
        : selectedCustomer.node.defaultShippingAddress?.postalCode || "";
      tempFormData.streetAddress1 =
        selectedCustomer.node.defaultShippingAddress?.streetAddress1 || "";
      tempFormData.streetAddress2 =
        selectedCustomer.node.defaultShippingAddress?.streetAddress2 || "";
      tempFormData.landmark =
        selectedCustomer.node.defaultShippingAddress?.companyName || "";
      tempFormData.city = fromMigrationModal
        ? store?.storeAddress?.city
        : toTitleCase(
            selectedCustomer.node.defaultShippingAddress?.city || ""
          ) || "";
      tempFormData.state = fromMigrationModal
        ? store?.storeAddress?.countryArea
        : selectedCustomer.node.defaultShippingAddress?.countryArea || "";
      tempFormData.coordinates =
        selectedCustomer.node.coordinates?.lat &&
        selectedCustomer.node.coordinates?.lng
          ? formatLatLng(
              selectedCustomer.node.coordinates?.lat,
              selectedCustomer.node.coordinates?.lng
            )
          : "";
      tempFormData.cityArea =
        selectedCustomer.node.defaultShippingAddress?.cityArea || "";
      tempFormData.registration_source = selectedCustomer.node.tags?.[0]?.name;
      const keysToMap = [
        "gender",
        "barcode",
        "customer_GSTIN",
        "discount",
        "marketing_source",
        "secondary_phone",
        "birthday",
        "anniversary",
        "remarks",
        "discountType",
        "extra1",
        "extra2",
        "extra4",
        "extra3"
      ];
      selectedCustomer.node.extraData?.forEach(({ key, value }) => {
        if (keysToMap.includes(key)) {
          if (key === "gender") {
            tempFormData.prefix = value;
          } else if (key === "birthday") {
            tempFormData.birthday = value === "None" ? null : value;
          } else if (key === "anniversary") {
            tempFormData.anniversary = value === "None" ? null : value;
          } else {
            tempFormData[key] = value || "";
          }
        }
      });
      // navigate.replace(`/customers/edit/${selectedCustomer.node.id}`);
      searchDataReset();
      setFormData(tempFormData);
    } else {
      // navigate.replace(`/customer/add`);
      const name =
        customerDetail && /^[a-zA-Z\s]+$/.test(customerDetail)
          ? customerDetail
          : "";
      const phone =
        customerDetail && /^\d{10}$/.test(customerDetail) ? customerDetail : "";
      setFormData({
        prefix: "MALE",
        email: "",
        name: name,
        phone,
        phone_prefix: "+91",
        barcode: "",
        pinCode: "",
        streetAddress1: "",
        streetAddress2: "",
        landmark: "",
        cityArea: "",
        city: toTitleCase(store?.storeAddress?.city) || "",
        state: store?.storeAddress?.countryArea || "",
        countryCode: "",
        registration_source: urlCustomerId ? "" : "Walk in Customer",
        marketing_source: "",
        secondary_phone: "",
        customer_GSTIN: "",
        birthday: null,
        anniversary: null,
        remarks: "",
        discount: "",
        discountType: "PERCENT",
        extra1: "",
        extra2: "",
        extra4: "",
        extra3: "",
        coordinates: ""
      });
      searchDataReset();
    }
  }, [selectedCustomer, store.id, location]);

  const getCountryByPhonePrefix = React.useCallback(
    () =>
      allCountryList?.find(
        country =>
          country.phonecode.replace("+", "") ===
          formData.phone_prefix?.replace("+", "")
      ),
    [formData.phone_prefix]
  );

  React.useEffect(() => {
    const country = getCountryByPhonePrefix();
    if (country) {
      const states = State.getStatesOfCountry(country.isoCode).map(
        state => state.name
      );
      setStateList(states);
    }
  }, [formData.phone_prefix]);

  React.useEffect(() => {
    // if (!isFirstRender) {
    //   setFormData(prevData => ({ ...prevData, city: "" })); // Make city empty when state changes except the first render
    // }
    const country = getCountryByPhonePrefix();
    if (country) {
      const state = State.getStatesOfCountry(country.isoCode)?.find(
        state => state.name === formData.state
      );
      if (state) {
        const cities =
          City.getCitiesOfState(country.isoCode, state.isoCode)?.map(
            city => city.name
          ) || [];
        setCityList(cities);
        // setIsFirstRender(false);
      }
    }
  }, [formData.state]);

  // const handleCustomerIdChange = customer => {
  //   setSelectedCustomer(customer);
  // };

  const handleSearch = React.useMemo(
    () =>
      debounce(newValue => {
        if (!newValue) {
          setSearchTerm("");
          setCustomerList([]);
          return;
        }
        setSearchTerm(newValue);
      }, 1000),
    []
  );

  React.useEffect(() => {
    return () => {
      handleSearch.cancel();
    };
  }, [handleSearch]);

  const RedirectToCustomerCreate = () => {
    setSearchTerm("");
    setSearchInputValue("");
    navigate.push(`/customers/add?customer_detail=${searchTerm}`);
  };

  // console.log("selectedCustomer", selectedCustomer);

  // console.log(
  //   "backend",
  //   customerSource.find(
  //     source => source.value === selectedCustomer?.node?.tags?.[0]?.name
  //   )?.key
  // );

  // console.log(
  //   "formData",
  //   customerSource.find(source => source.value === formData.registration_source)
  //     ?.key
  // );
  return (
    <Box>
      {customersListLoading && searchTerm.length === 0 ? (
        <FormSkeleton />
      ) : customersListError ||
        (urlCustomerId &&
          customersListData?.customers?.edges?.length === 0 &&
          !selectedCustomer) ? (
        <NotFound />
      ) : (
        <>
          <Stack spacing={3} sx={{ background: "white" }}>
            {/* <Typography variant="h4" fontWeight="bold">
              {pageTitle}
            </Typography> */}
            <Grid container>
              <Grid item xs={12} md={5}>
                <AutoCompleteSearchBar
                  options={customerList?.map(customer => customer?.node)}
                  getOptionLabel={option => {
                    return `${option?.firstName || ""} ${option?.lastName ||
                      ""} ${option?.maskedPhone} ${option?.client?.clientCode ||
                      ""} ${option?.defaultShippingAddress?.streetAddress1 ||
                      ""} ${option?.defaultShippingAddress?.streetAddress2 ||
                      ""} ${option?.defaultShippingAddress?.city || ""} ${option
                      ?.defaultShippingAddress?.cityArea || ""} ${option
                      ?.defaultShippingAddress?.postalCode || ""} ${option
                      ?.defaultShippingAddress?.countryArea || ""}`.trim();
                  }}
                  filterOptions={x => x}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 42
                      // paddingX: 1,
                    }
                  }}
                  noOptionsText={
                    searchTerm.length > 0 && !customersListLoading ? (
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        // p={1}
                      >
                        <Typography color="text.primary" fontSize="1rem">
                          Didn't find this customer ?
                        </Typography>
                        <ButtonMui
                          sx={{
                            fontWeight: 700,
                            fontSize: "0.9rem",
                            borderRadius: "0.8rem",
                            px: 1.5
                          }}
                          onClick={RedirectToCustomerCreate}
                          buttonType="primary"
                        >
                          Add Now
                        </ButtonMui>
                      </Stack>
                    ) : (
                      <></>
                    )
                  }
                  adornmentStyles={{
                    mr: -3
                  }}
                  inputValue={searchInputValue}
                  icon={
                    <Box width={"28px"} height={"28px"}>
                      <SearchIconSvg />
                    </Box>
                  }
                  // onFocus={() => {
                  //   setAddressSearchInputValue("");
                  //   setAddressSearchValue("");
                  //   setStoresByAddress([]);
                  // }}
                  handleOnChange={(_, newValue, reason) => {
                    if (reason === "clear") {
                      setSearchTerm("");
                    } else {
                      // console.log("newValue", newValue);
                      navigate.push(`/customers/edit/${newValue.id}`);
                      setSearchTerm("");
                      // console.log(newValue);
                      // navigate.push(`customers/edit/${}`)
                      // handleStoreChange(newValue);
                      // setSearchInputValue(`${newValue.clientCode || ""}`.trim());
                    }
                  }}
                  componentsProps={{
                    paper: {
                      sx: {
                        display:
                          searchTerm.length > 0 && !customersListLoading
                            ? "block"
                            : "none",
                        overflowY: "auto",
                        backgroundColor:
                          customerList?.length === 0 ? "#FEF7ED" : "white",
                        // Scrollbar styles for WebKit browsers (Chrome, Edge, Safari)
                        "&::-webkit-scrollbar": {
                          width: "8px"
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
                        display: searchTerm.length > 0 ? "block" : "none"
                      }
                    }
                  }}
                  onInputChange={(_, inputValue, reason) => {
                    if (reason === "input") {
                      handleSearch(inputValue);
                      setSearchInputValue(inputValue);
                    }
                  }}
                  iconPosition={"end"}
                  label="Search by name, mobile, address, invoice & order"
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
                        key={id}
                        className="hover-item"
                        style={{
                          listStyle: "none",
                          borderRadius: "0px",
                          transition: "all 0.3s",
                          borderBottom: "0.5px solid #D7D7D7"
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
                              {/* {option?.phone &&
                                `${option?.phone.slice(
                                  0,
                                  3
                                )}-${option?.phone
                                  .slice(3, 9)
                                  .replace(/\d/g, "X")}${option?.phone.slice(
                                  -4
                                )}`} */}
                              {option?.phone &&
                                `${option?.phone
                                  .slice(3, 9)
                                  .replace(/\d/g, "X")}${option?.phone.slice(
                                  -4
                                )}`}
                            </Typography>
                          </Box>
                          <Typography
                            sx={{
                              fontWeight: 400,
                              fontSize: "14px",
                              fontFamily: "Poppins",
                              width: "80%"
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
                              {option?.defaultShippingAddress?.countryArea ||
                                ""}
                            </Typography>
                            {/* <Typography
                              sx={{
                                fontWeight: 400,
                                fontSize: "14px",
                                fontFamily: "Poppins"
                              }}
                            >
                              {option?.client?.clientCode || ""}
                            </Typography> */}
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
              </Grid>
            </Grid>

            <form>
              <Grid container spacing={2}>
                {/* Row 1 */}
                <Grid item xs={12} lg={6}>
                  <InputLabel
                    sx={{
                      color: "#323130",
                      mb: "0.3rem",
                      fontFamily: "Poppins",
                      gap: "0.2rem",
                      display: "flex"
                    }}
                  >
                    Full Name
                    <span style={{ color: "#ED3939" }}> *</span>
                  </InputLabel>

                  <Box display={"flex"} gap={1}>
                    {/* <Box
                      sx={{
                        border: "1px solid #ccc",
                        borderRadius: "10px",
                        padding: "4px 8px",
                        height: "3.5rem"
                      }}
                    > */}
                    <ToggleButtonGroup
                      value={formData.prefix}
                      exclusive
                      onChange={(_, value) =>
                        !!value &&
                        setFormData(prev => ({ ...prev, prefix: value }))
                      }
                      sx={{
                        width: "106px",
                        height: "3.4rem"
                      }}
                      // sx={{
                      //   borderRadius: "12px",
                      //   overflow: "hidden",
                      //   width: "fit-content",
                      //   border: "1px solid #ccc"
                      // }}
                    >
                      <ToggleButton
                        fullWidth
                        value="MALE"
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          fontFamily: "Inter",
                          // padding: "11px 1rem",
                          fontSize: "0.938rem",
                          zIndex: formData.prefix === "MALE" ? 10 : 5,
                          borderTopLeftRadius: "8px",
                          borderBottomLeftRadius: "8px",
                          border: `1px solid ${
                            formData.prefix === "MALE"
                              ? "#E67A51 !important"
                              : urlCustomerId
                              ? "#E67A51"
                              : "#D1D1D1"
                          }`,
                          borderRight: urlCustomerId
                            ? "2px solid #E67A51 !important"
                            : "none",
                          color:
                            formData.prefix === "MALE"
                              ? "black !important"
                              : "#1F2937 !important",
                          backgroundColor:
                            formData.prefix === "MALE"
                              ? `#FCF1ED !important`
                              : "#fff"
                          // "&:hover": {
                          //   backgroundColor:
                          //     formData.prefix === "FEMALE"
                          //       ? `${theme.palette.primary.main} !important`
                          //       : "#f0f0f0"
                          // }
                          // flex: 1
                        }}
                      >
                        Mr
                      </ToggleButton>
                      <ToggleButton
                        fullWidth
                        value="FEMALE"
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          fontFamily: "Inter",
                          // padding: "11px 1rem",
                          zIndex: formData.prefix === "FEMALE" ? 10 : 5,
                          fontSize: "0.938rem",
                          borderTopRightRadius: "8px",
                          borderBottomRightRadius: "8px",
                          border: `1px solid ${
                            formData.prefix === "FEMALE"
                              ? "#E67A51 !important"
                              : selectedCustomer?.node?.extraData?.find(
                                  ({ key, value }) => key === "gender"
                                )
                              ? "#E67A51"
                              : "#D1D1D1"
                          } `,
                          // borderLeft: urlCustomerId
                          //   ? "2px solid #E67A51 !important"
                          //   : "none",
                          color:
                            formData.prefix === "FEMALE"
                              ? "black !important"
                              : "#1F2937 !important",
                          backgroundColor:
                            formData.prefix === "FEMALE"
                              ? `#FCF1ED !important`
                              : "#fff"
                          // "&:hover": {
                          //   backgroundColor:
                          //     formData.prefix === "FEMALE"
                          //       ? `${theme.palette.primary.main} !important`
                          //       : "#f0f0f0"
                          // }
                          // flex: 1
                        }}
                      >
                        Ms
                      </ToggleButton>
                    </ToggleButtonGroup>
                    {/* </Box> */}
                    <Box sx={{ width: "90%" }}>
                      <InputTextMui
                        onChange={event => {
                          errors.name = null;
                          const newValue = event.target.value.replace(
                            /[^a-zA-Z0-9\s]/g,
                            ""
                          );
                          setFormData(prevData => ({
                            ...prevData,
                            name: newValue
                          }));
                        }}
                        className={classes.InputText}
                        name="full-name"
                        backendValue={
                          selectedCustomer?.node?.firstName ||
                          selectedCustomer?.node?.lastName
                            ? `${selectedCustomer?.node?.firstName ||
                                ""} ${selectedCustomer?.node?.lastName ||
                                ""}`.trim()
                            : ""
                        }
                        placeholder="Enter Full Name"
                        value={formData.name}
                        variant="outlined"
                        fullWidth
                        error={errors.name}
                      />
                      {/* Show error message */}
                      {/* {errors.name && (
                        <Typography color="error">{errors.name}</Typography>
                      )} */}
                    </Box>
                  </Box>
                </Grid>
                {/* <Grid item xs={12} lg={6}>
                  <InputLabel sx={{ fontWeight: "bold" }}>
                    Barcode
                  </InputLabel>
                  <InputTextMui
                    onChange={event => {
                      setFormData(prevData => ({
                        ...prevData,
                        barcode: event.target.value
                      }));
                    }}
                    placeholder="Enter Barcode"
                    className={classes.InputText}
                    variant="outlined"
                    value={formData.barcode}
                    startAdornment={
                      <Barcode color={theme.palette.grey[600]} size={30} />
                    }
                    fullWidth
                  />
                  {errors.barcode && (
                  <Typography color="error">{errors.barcode}</Typography>
                )}
                </Grid> */}

                {/* Row 2 */}
                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Birthday */}
                        {/* <Typography sx={{ color: "red", display: "inline" }}>
                      *
                    </Typography> */}
                        {/* </InputLabel> */}
                        <CustomDatePicker
                          customLabel="Birthday"
                          customLabelProps={{
                            fontFamily: "Poppins"
                          }}
                          onlyRead
                          value={formData.birthday}
                          backendValue={
                            selectedCustomer?.node?.extraData?.find(
                              ({ key, value }) => key === "birthday"
                            )?.value
                          }
                          className={classes.customDatePicker}
                          iconProps={{
                            icon: <CalendarBlank color="black" size={20} />
                          }}
                          startAdornment={
                            <>
                              <img src={CakeIcon} />
                            </>
                          }
                          maxDate={new Date()}
                          onChange={newValue =>
                            setFormData(prevData => ({
                              ...prevData,
                              birthday: newValue
                                ? moment(newValue).format("YYYY-MM-DD")
                                : null
                            }))
                          }
                          inputFormat="DD-MMM-YYYY"
                        />
                        {/* {errors.email && (
                    <Typography color="error">{errors.email}</Typography>
                  )} */}
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Anniversary */}
                        {/* <Typography sx={{ color: "red", display: "inline" }}>
                    *
                  </Typography> */}
                        {/* </InputLabel> */}
                        <CustomDatePicker
                          customLabel="Anniversary"
                          customLabelProps={{
                            fontFamily: "Poppins"
                          }}
                          onlyRead
                          value={formData.anniversary}
                          className={classes.customDatePicker}
                          backendValue={
                            selectedCustomer?.node?.extraData?.find(
                              ({ key, value }) => key === "anniversary"
                            )?.value
                          }
                          startAdornment={
                            <>
                              <img src={GlassIcon} />
                            </>
                          }
                          iconProps={{
                            icon: <CalendarBlank color="black" size={20} />
                          }}
                          maxDate={new Date()}
                          onChange={newValue =>
                            setFormData(prevData => ({
                              ...prevData,
                              anniversary: newValue
                                ? moment(newValue).format("YYYY-MM-DD")
                                : null
                            }))
                          }
                          inputFormat={"DD-MMM-YYYY"}
                        />

                        {/* {errors.email && (
                    <Typography color="error">{errors.email}</Typography>
                  )} */}
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Mob No.
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel> */}
                        <Box display={"flex"}>
                          {/* <Box sx={{ mr: 1, minWidth: 120 }}>
                            <CustomSelect
                              searchable
                              loading={false}
                              disabled={pageTitle === "Edit Customer"}
                              onSearchChange={handleCountrySearchChange}
                              options={countryList}
                              // defaultValue={"+91 IN"}
                              // getOptionLabel={option => `${option.code} ${option.iso}`}
                              value={formData.phone_prefix}
                              onChange={event => {
                                setFormData(prevData => ({
                                  ...prevData,
                                  phone_prefix: event.target.value
                                }));
                              }}
                            />
                          </Box> */}
                          <Box sx={{ width: "100%" }}>
                            <InputTextMui
                              label="Mob No."
                              isRequired
                              onChange={event => {
                                const value = event.target.value;
                                if (/^[\d+]*$/.test(value)) {
                                  errors.phone = null;
                                  setFormData(prevData => ({
                                    ...prevData,
                                    phone: value
                                  }));
                                }
                              }}
                              backendValue={
                                removePrefix(selectedCustomer?.node?.phone)
                                  ?.phone || ""
                              }
                              onBlur={handlePhoneBlur}
                              className={classes.InputText}
                              disabled={pageTitle === "Edit Customer"}
                              placeholder="--"
                              value={formData.phone}
                              type="tel"
                              variant="outlined"
                              fullWidth
                              error={errors.phone}
                            />
                            {/* {errors.phone && (
                              <Typography color="error">
                                {errors.phone}
                              </Typography>
                            )} */}
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Email
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel> */}
                        <InputTextMui
                          label="Email Id"
                          isRequired
                          backendValue={selectedCustomer?.node?.email}
                          onChange={event => {
                            errors.email = null;
                            setFormData(prevData => ({
                              ...prevData,
                              email: event.target.value
                            }));
                          }}
                          className={classes.InputText}
                          disabled={pageTitle === "Edit Customer"}
                          value={formData.email}
                          onBlur={handleEmailBlur}
                          placeholder="--"
                          variant="outlined"
                          fullWidth
                          error={errors.email}
                        />
                        {/* {errors.email && (
                          <Typography color="error">{errors.email}</Typography>
                        )} */}
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>

                {/* Row 3 */}
                <Grid item xs={12} lg={6}>
                  {/* <InputLabel sx={{ fontWeight: "bold" }}>
                    Registration Source
                    <Typography sx={{ color: "red", display: "inline" }}>
                      *
                    </Typography>
                  </InputLabel> */}
                  {/* <CustomSelectNew
                    label="Registration Source"
                    isRequired
                    options={customerSource}
                    disabled
                    backendValue={
                      selectedCustomer?.node?.tags?.[0]?.name
                        .toUpperCase()
                        .replaceAll(" ", "_") || ""
                    }
                    value={formData.registration_source}
                    // sx={{
                    //   boxShadow: "none !important",
                    //   minHeight: "3.3rem",
                    //   // backgroundColor: "#F5F5F5",
                    //   "& fieldset": {
                    //     borderWidth: "2px !important",
                    //     borderRadius: "0.75rem"
                    //   }
                    // }}
                    isRadio
                    handleChange={event => {
                      errors.registration_source = null;
                      setFormData(prevData => ({
                        ...prevData,
                        registration_source: event.target.value
                      }));
                    }}
                  /> */}
                  <InputTextMui
                    label="Registration Source"
                    isRequired
                    disabled
                    // onChange={event => {
                    //   errors.streetAddress1 = null;
                    //   setFormData(prevData => ({
                    //     ...prevData,
                    //     streetAddress1: event.target.value
                    //   }));
                    // }}
                    backendValue={selectedCustomer?.node?.tags?.[0]?.name}
                    className={classes.InputText}
                    value={formData.registration_source}
                    placeholder="--"
                    variant="outlined"
                    fullWidth
                    error={errors.registration_source}
                  />
                  {/* Show error message */}
                  {/* {errors.registration_source && (
                    <Typography color="error">
                      {errors.registration_source}
                    </Typography>
                  )} */}
                </Grid>
                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Flat/House No./Floor No.
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel> */}
                        <InputTextMui
                          label="Flat/House No./Floor No."
                          isRequired
                          onChange={event => {
                            errors.streetAddress1 = null;
                            setFormData(prevData => ({
                              ...prevData,
                              streetAddress1: event.target.value
                            }));
                          }}
                          backendValue={
                            selectedCustomer?.node?.defaultShippingAddress
                              ?.streetAddress1
                          }
                          className={classes.InputText}
                          value={formData.streetAddress1}
                          placeholder="--"
                          variant="outlined"
                          fullWidth
                          error={errors.streetAddress1}
                        />
                        {/* {errors.streetAddress1 && (
                          <Typography color="error">
                            {errors.streetAddress1}
                          </Typography>
                        )} */}
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Society/Apartment/Colony
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel> */}
                        <InputTextMui
                          label="Society/Apartment/Colony"
                          isRequired
                          onChange={event => {
                            errors.streetAddress2 = null;
                            setFormData(prevData => ({
                              ...prevData,
                              streetAddress2: event.target.value
                            }));
                          }}
                          className={classes.InputText}
                          backendValue={
                            selectedCustomer?.node?.defaultShippingAddress
                              ?.streetAddress2
                          }
                          value={formData.streetAddress2}
                          placeholder="--"
                          variant="outlined"
                          fullWidth
                          error={errors.streetAddress2}
                        />
                        {/* {errors.streetAddress2 && (
                          <Typography color="error">
                            {errors.streetAddress2}
                          </Typography>
                        )} */}
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>

                {/* Row 4 */}
                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Marketing Source
                        </InputLabel> */}
                        <InputTextMui
                          label="Marketing Source"
                          onChange={event => {
                            // errors.marketing_source = null
                            setFormData(prevData => ({
                              ...prevData,
                              marketing_source: event.target.value
                            }));
                          }}
                          backendValue={
                            selectedCustomer?.node?.extraData?.find(
                              ({ key, value }) => key === "marketing_source"
                            )?.value
                          }
                          className={classes.InputText}
                          value={formData.marketing_source}
                          placeholder="--"
                          variant="outlined"
                          fullWidth
                        />
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Phone
                        </InputLabel> */}
                        <Box display={"flex"}>
                          <Box sx={{ width: "100%" }}>
                            <InputTextMui
                              label="Phone"
                              backendValue={
                                selectedCustomer?.node?.extraData?.find(
                                  ({ key, value }) => key === "secondary_phone"
                                )?.value
                              }
                              onChange={event => {
                                const value = event.target.value;
                                if (/^[\d+]*$/.test(value)) {
                                  setFormData(prevData => ({
                                    ...prevData,
                                    secondary_phone: value
                                  }));
                                }
                              }}
                              className={classes.InputText}
                              placeholder="--"
                              value={formData.secondary_phone}
                              type="tel"
                              variant="outlined"
                              fullWidth
                            />
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Area/Locality
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel> */}
                        <InputTextMui
                          label="Area/Locality"
                          isRequired
                          backendValue={
                            selectedCustomer?.node?.defaultShippingAddress
                              ?.cityArea
                          }
                          onChange={event => {
                            errors.cityArea = null;
                            setFormData(prevData => ({
                              ...prevData,
                              cityArea: event.target.value
                            }));
                          }}
                          className={classes.InputText}
                          value={formData.cityArea}
                          placeholder="--"
                          variant="outlined"
                          fullWidth
                          error={errors.cityArea}
                        />
                        {/* {errors.cityArea && (
                          <Typography color="error">
                            {errors.cityArea}
                          </Typography>
                        )} */}
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      {/* <Box width={"100%"}>
                        <InputLabel sx={{ fontWeight: "bold" }}>
                          Landmark
                        </InputLabel>
                        <InputTextMui
                          label="Landmark"
                          onChange={event => {
                            setFormData(prevData => ({
                              ...prevData,
                              landmark: event.target.value
                            }));
                          }}
                          className={classes.InputText}
                          value={formData.landmark}
                          placeholder="--"
                          variant="outlined"
                          fullWidth
                        />
                      </Box> */}
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          City
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel> */}
                        {/* <CustomSelectNew
                          label="City"
                          isRequired
                          options={cityList}
                          disabled={!formData.state}
                          backendValue={
                            toTitleCase(
                              selectedCustomer?.node?.defaultShippingAddress
                                ?.city || ""
                            ) || ""
                          }
                          isRadio
                          value={formData.city}
                          handleChange={event => {
                            errors.city = null;
                            setFormData(prevData => ({
                              ...prevData,
                              city: event.target.value
                            }));
                          }}
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 48 * 8 + 8,
                                borderRadius: "12px"
                              }
                            }
                          }}
                        />
                        {errors.city && (
                          <Typography color="error">{errors.city}</Typography>
                        )} */}
                        <InputTextMui
                          label="City"
                          isRequired
                          // onChange={event => {
                          //   setFormData(prevData => ({
                          //     ...prevData,
                          //     city: event.target.value
                          //   }));
                          // }}
                          backendValue={toTitleCase(
                            selectedCustomer?.node?.defaultShippingAddress?.city
                          )}
                          className={classes.InputText}
                          value={formData.city}
                          placeholder="--"
                          disabled
                          variant="outlined"
                          fullWidth
                          error={errors.city}
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} lg={6}>
                  {/* <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        <InputLabel sx={{ fontWeight: "bold" }}>
                          State
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel>
                        <CustomSelectNew
                          label="State"
                          isRequired
                          options={stateList}
                          disabled={!formData.phone_prefix}
                          isRadio
                          value={formData.state}
                          handleChange={event => {
                            errors.state = null;
                            setFormData(prevData => ({
                              ...prevData,
                              state: event.target.value
                            }));
                          }}
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 48 * 8 + 8
                              }
                            }
                          }}
                        />
                        {errors.state && (
                          <Typography color="error">{errors.state}</Typography>
                        )}
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        <InputLabel sx={{ fontWeight: "bold" }}>
                          City
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel>
                        <CustomSelectNew
                          label="City"
                          isRequired
                          options={cityList}
                          disabled={!formData.state}
                          isRadio
                          value={formData.city}
                          handleChange={event => {
                            errors.city = null;
                            setFormData(prevData => ({
                              ...prevData,
                              city: event.target.value
                            }));
                          }}
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 48 * 8 + 8
                              }
                            }
                          }}
                        />
                        {errors.city && (
                          <Typography color="error">{errors.city}</Typography>
                        )}
                      </Box>
                    </Grid>
                  </Grid> */}
                  <InputTextMui
                    label="Customer GSTIN"
                    onChange={event => {
                      errors.customer_GSTIN = null;
                      setFormData(prevData => ({
                        ...prevData,
                        customer_GSTIN: event.target.value
                      }));
                    }}
                    backendValue={
                      selectedCustomer?.node?.extraData?.find(
                        ({ key, value }) => key === "customer_GSTIN"
                      )?.value
                    }
                    className={classes.InputText}
                    value={formData.customer_GSTIN}
                    placeholder="--"
                    variant="outlined"
                    fullWidth
                    error={errors.customer_GSTIN}
                  />
                </Grid>
                <Grid item xs={12} lg={6}>
                  {/* <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        <InputLabel sx={{ fontWeight: "bold" }}>
                          State
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel>
                        <CustomSelectNew
                          label="State"
                          isRequired
                          options={stateList}
                          disabled={!formData.phone_prefix}
                          isRadio
                          value={formData.state}
                          handleChange={event => {
                            errors.state = null;
                            setFormData(prevData => ({
                              ...prevData,
                              state: event.target.value
                            }));
                          }}
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 48 * 8 + 8
                              }
                            }
                          }}
                        />
                        {errors.state && (
                          <Typography color="error">{errors.state}</Typography>
                        )}
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box width={"100%"}>
                        <InputLabel sx={{ fontWeight: "bold" }}>
                          City
                          <Typography sx={{ color: "red", display: "inline" }}>
                            *
                          </Typography>
                        </InputLabel>
                        <CustomSelectNew
                          label="City"
                          isRequired
                          options={cityList}
                          disabled={!formData.state}
                          isRadio
                          value={formData.city}
                          handleChange={event => {
                            errors.city = null;
                            setFormData(prevData => ({
                              ...prevData,
                              city: event.target.value
                            }));
                          }}
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 48 * 8 + 8
                              }
                            }
                          }}
                        />
                        {errors.city && (
                          <Typography color="error">{errors.city}</Typography>
                        )}
                      </Box>
                    </Grid>
                  </Grid> */}
                  <InputTextMui
                    label="Customer GSTIN"
                    onChange={event => {
                      errors.customer_GSTIN = null;
                      setFormData(prevData => ({
                        ...prevData,
                        customer_GSTIN: event.target.value
                      }));
                    }}
                    backendValue={
                      selectedCustomer?.node?.extraData.find(
                        ({ key, value }) => key === "customer_GSTIN"
                      )?.value
                    }
                    className={classes.InputText}
                    value={formData.customer_GSTIN}
                    placeholder="--"
                    variant="outlined"
                    fullWidth
                    error={errors.customer_GSTIN}
                  />
                </Grid>
                {/* Row 5 */}
                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={12}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} lg={6}>
                          {/* <CustomSelectNew
                            label="State"
                            isRequired
                            options={stateList}
                            disabled={!formData.phone_prefix}
                            isRadio
                            value={formData.state}
                            backendValue={
                              selectedCustomer?.node?.defaultShippingAddress
                                ?.countryArea || ""
                            }
                            error={errors.state}
                            handleChange={event => {
                              errors.state = null;
                              setFormData(prevData => ({
                                ...prevData,
                                state: event.target.value
                              }));
                            }}
                            MenuProps={{
                              PaperProps: {
                                style: {
                                  maxHeight: 48 * 8 + 8,
                                  borderRadius: "12px"
                                }
                              }
                            }}
                          /> */}
                          <InputTextMui
                            label="State"
                            isRequired
                            // onChange={event => {
                            //   errors.state = null;
                            //   setFormData(prevData => ({
                            //     ...prevData,
                            //     state: event.target.value
                            //   }));
                            // }}
                            backendValue={
                              selectedCustomer?.node?.defaultShippingAddress
                                ?.countryArea
                            }
                            className={classes.InputText}
                            value={formData?.state}
                            disabled
                            placeholder="--"
                            variant="outlined"
                            fullWidth
                            error={errors.state}
                          />
                        </Grid>
                        <Grid item xs={12} lg={6}>
                          <Box width={"100%"}>
                            {/* <InputLabel sx={{ fontWeight: "bold" }}>
                              Pincode
                              <Typography
                                sx={{ color: "red", display: "inline" }}
                              >
                                *
                              </Typography>
                            </InputLabel> */}
                            <InputTextMui
                              label="Pincode"
                              isRequired
                              backendValue={
                                selectedCustomer?.node?.defaultShippingAddress
                                  ?.postalCode || ""
                              }
                              onChange={event => {
                                errors.pinCode = null;
                                const newValue = event.target.value.replace(
                                  /[^0-9]/g,
                                  ""
                                );
                                setFormData(prevData => ({
                                  ...prevData,
                                  pinCode: newValue
                                }));
                              }}
                              onBlur={e => {
                                if (!e.target.value.trim()) {
                                  setPincodeStateEntered(false);
                                } else {
                                  setPincodeStateEntered(true);
                                }
                              }}
                              className={classes.InputText}
                              value={formData.pinCode}
                              placeholder="--"
                              variant="outlined"
                              fullWidth
                              error={errors.pinCode}
                            />
                            {/* {errors.pinCode && (
                              <Typography color="error">
                                {errors.pinCode}
                              </Typography>
                            )} */}
                          </Box>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid item xs={12} lg={12}>
                      {/* <InputLabel
                        sx={{
                          color: "#323130",
                          mb: "0.3rem",
                          fontFamily: "Poppins",
                          gap: "0.2rem",
                          display: "flex"
                        }}
                      >
                        Discount
                        <Typography
                          component={"span"}
                          sx={{
                            color: "warning.main",
                            display: "flex",
                            alignItems: "center",
                            fontSize: { xs: "0.6rem", sm: "0.8rem" }
                          }}
                        >
                          (🔸 Minimum discount for VIP customers is 20%)
                        </Typography>
                      </InputLabel>
                      <Box width={"100%"} display={"flex"} gap={2}>
                        <Box sx={{ width: { xs: "50%", md: "60%" } }}>
                          <InputTextMui
                            value={formData.discount}
                            onChange={event => {
                              let value = Number(event.target.value);
                              setFormData(prevData => ({
                                ...prevData,
                                discount: value.toString()
                              }));
                            }}
                            onBlur={event => {
                              let value = Number(event.target.value);
                              if (value < 20) value = 0;
                              if (value > 100) value = 20;
                              setFormData(prevData => ({
                                ...prevData,
                                discount: value.toString()
                              }));
                            }}
                            sx={{
                              backgroundColor: EditCustomer ? "#F5F5F5" : "#fff"
                            }}
                            className={classes.InputText}
                            placeholder="0"
                            type="number"
                            variant="outlined"
                            fullWidth
                            disabled={EditCustomer}
                            inputProps={{ min: 20, max: 100 }}
                          />
                        </Box>
                        <ToggleButtonGroup
                          value={formData.discountType}
                          exclusive
                          onChange={(_, value) => {
                            !!value &&
                              setFormData(prev => ({
                                ...prev,
                                discountType: value
                              }));
                          }}
                          sx={{
                            height: "3.4rem",
                            width: { xs: "50%", md: "40%" }
                          }}
                          // sx={{
                          //   borderRadius: "12px",
                          //   overflow: "hidden",
                          //   width: "fit-content",
                          //   border: "1px solid #ccc"
                          // }}
                        >
                          <ToggleButton
                            fullWidth
                            value="FLAT"
                            disabled
                            sx={{
                              gap: 1,
                              textTransform: "none",
                              fontWeight: 600,
                              fontFamily: "Inter",
                              // padding: "11px 1rem",
                              fontSize: "0.938rem",
                              zIndex: formData.discountType === "FLAT" ? 10 : 5,
                              borderTopLeftRadius: "8px",
                              borderBottomLeftRadius: "8px",
                              border: `1px solid ${
                                formData.discountType === "FLAT"
                                  ? "#E67A51 !important"
                                  : "#D1D1D1"
                              }`,
                              color:
                                formData.discountType === "FLAT"
                                  ? "black !important"
                                  : "#1F2937 !important",
                              backgroundColor:
                                formData.discountType === "FLAT"
                                  ? `#FCF1ED !important`
                                  : "#fff"
                              // "&:hover": {
                              //   backgroundColor:
                              //     formData.prefix === "FEMALE"
                              //       ? `${theme.palette.primary.main} !important`
                              //       : "#f0f0f0"
                              // }
                              // flex: 1
                            }}
                          >
                            Flat
                            <StackSimple size={20} />
                          </ToggleButton>
                          <ToggleButton
                            fullWidth
                            value="PERCENT"
                            sx={{
                              textTransform: "none",
                              fontWeight: 600,
                              gap: 1,
                              fontFamily: "Inter",
                              // padding: "11px 1rem",
                              zIndex:
                                formData.discountType === "PERCENT" ? 10 : 5,
                              fontSize: "0.938rem",
                              borderTopRightRadius: "8px",
                              borderBottomRightRadius: "8px",
                              border: `1px solid ${
                                formData.discountType === "PERCENT"
                                  ? "#E67A51 !important"
                                  : "#D1D1D1"
                              } `,
                              color:
                                formData.discountType === "PERCENT"
                                  ? "black !important"
                                  : "#1F2937 !important",
                              backgroundColor:
                                formData.discountType === "PERCENT"
                                  ? `#FCF1ED !important`
                                  : "#fff"
                              // "&:hover": {
                              //   backgroundColor:
                              //     formData.prefix === "FEMALE"
                              //       ? `${theme.palette.primary.main} !important`
                              //       : "#f0f0f0"
                              // }
                              // flex: 1
                            }}
                          >
                            Per
                            <Percent size={20} />
                          </ToggleButton>
                        </ToggleButtonGroup>
                      </Box> */}
                      <Box width={"100%"}>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Landmark
                        </InputLabel> */}
                        <InputTextMui
                          label="Landmark"
                          onChange={event => {
                            setFormData(prevData => ({
                              ...prevData,
                              landmark: event.target.value
                            }));
                          }}
                          backendValue={
                            selectedCustomer?.node?.defaultShippingAddress
                              ?.companyName || ""
                          }
                          className={classes.InputText}
                          value={formData.landmark}
                          placeholder="--"
                          variant="outlined"
                          fullWidth
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} lg={6}>
                  <Box width={"100%"}>
                    {/* <InputLabel sx={{ fontWeight: "bold" }}>
                      Remarks */}
                    {/* <Typography sx={{ color: "red", display: "inline" }}>
                    *
                  </Typography> */}
                    {/* </InputLabel> */}
                    <InputTextMui
                      label="Remarks"
                      variant="outlined"
                      id="remarks"
                      fullWidth
                      backendValue={
                        selectedCustomer?.node?.extraData?.find(
                          ({ key, value }) => key === "remarks"
                        )?.value
                      }
                      minRows={5.3}
                      maxRows={5.3}
                      multiline
                      placeholder="--"
                      sx={{ paddingLeft: "14px !important" }}
                      className={classes.InputText}
                      onChange={event => {
                        setFormData(prevData => ({
                          ...prevData,
                          remarks: event.target.value
                        }));
                      }}
                      value={formData.remarks}
                    />
                  </Box>
                </Grid>

                {/* Row 6 */}
                <Grid item xs={12} lg={6}>
                  <InputLabel
                    sx={{
                      color: "#323130",
                      mb: "0.3rem",
                      fontFamily: "Poppins",
                      gap: "0.2rem",
                      display: "flex"
                    }}
                  >
                    Discount
                    {/* <Typography
                      component={"span"}
                      sx={{
                        color: "warning.main",
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "0.6rem", sm: "0.8rem" }
                      }}
                    >
                      (🔸 Minimum discount for VIP customers is 20%)
                    </Typography> */}
                  </InputLabel>
                  <Box width={"100%"} display={"flex"} gap={2}>
                    <Box
                      sx={{
                        width: { xs: "50%", lg: "372px" }
                        // width: "372px"
                      }}
                    >
                      <InputTextMui
                        value={formData.discount}
                        backendValue={
                          selectedCustomer?.node?.extraData?.find(
                            ({ key, value }) => key === "discount"
                          )?.value
                        }
                        onChange={event => {
                          let value = Number(event.target.value);
                          setFormData(prevData => ({
                            ...prevData,
                            discount: value.toString()
                          }));
                        }}
                        onBlur={event => {
                          let value = Number(event.target.value);
                          if (value < 20) value = 0;
                          if (value > 100) value = 20;
                          setFormData(prevData => ({
                            ...prevData,
                            discount: value.toString()
                          }));
                        }}
                        className={classes.InputText}
                        placeholder="0"
                        valueType="number-positive"
                        variant="outlined"
                        fullWidth
                        disabled={EditCustomer}
                        inputProps={{ min: 20, max: 100 }}
                      />
                    </Box>
                    <ToggleButtonGroup
                      value={formData.discountType}
                      exclusive
                      onChange={(_, value) => {
                        !!value &&
                          setFormData(prev => ({
                            ...prev,
                            discountType: value
                          }));
                      }}
                      sx={{
                        height: "3.4rem",
                        width: { xs: "50%", lg: "178px" }
                        // width: "178px"
                      }}
                      // sx={{
                      //   borderRadius: "12px",
                      //   overflow: "hidden",
                      //   width: "fit-content",
                      //   border: "1px solid #ccc"
                      // }}
                    >
                      <ToggleButton
                        fullWidth
                        value="FLAT"
                        disabled
                        sx={{
                          gap: 1,
                          textTransform: "none",
                          fontWeight: 600,
                          fontFamily: "Inter",
                          // padding: "11px 1rem",
                          fontSize: "0.938rem",
                          zIndex: formData.discountType === "FLAT" ? 10 : 5,
                          borderTopLeftRadius: "8px",
                          borderBottomLeftRadius: "8px",
                          border: `1px solid ${
                            formData.discountType === "FLAT"
                              ? "#E67A51 !important"
                              : urlCustomerId
                              ? "#E67A51 !important"
                              : "#D1D1D1"
                          }`,
                          borderRight: urlCustomerId
                            ? "2px solid #E67A51 !important"
                            : "none",
                          color:
                            formData.discountType === "FLAT"
                              ? "black !important"
                              : "#1F2937 !important",
                          backgroundColor:
                            formData.discountType === "FLAT"
                              ? `#FCF1ED !important`
                              : "#fff"
                          // "&:hover": {
                          //   backgroundColor:
                          //     formData.prefix === "FEMALE"
                          //       ? `${theme.palette.primary.main} !important`
                          //       : "#f0f0f0"
                          // }
                          // flex: 1
                        }}
                      >
                        Flat
                        <StackSimple size={20} />
                      </ToggleButton>
                      <ToggleButton
                        fullWidth
                        value="PERCENT"
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          gap: 1,
                          fontFamily: "Inter",
                          // padding: "11px 1rem",
                          zIndex: formData.discountType === "PERCENT" ? 10 : 5,
                          fontSize: "0.938rem",
                          borderTopRightRadius: "8px",
                          borderBottomRightRadius: "8px",
                          border: `1px solid ${
                            formData.discountType === "PERCENT"
                              ? "#E67A51 !important"
                              : "#D1D1D1"
                          }`,
                          // borderLeft: urlCustomerId
                          //   ? "2px solid #E67A51 !important"
                          //   : "none",
                          color:
                            formData.discountType === "PERCENT"
                              ? "black !important"
                              : "#1F2937 !important",
                          backgroundColor:
                            formData.discountType === "PERCENT"
                              ? `#FCF1ED !important`
                              : "#fff"
                          // "&:hover": {
                          //   backgroundColor:
                          //     formData.prefix === "FEMALE"
                          //       ? `${theme.palette.primary.main} !important`
                          //       : "#f0f0f0"
                          // }
                          // flex: 1
                        }}
                      >
                        Per
                        <Percent size={20} />
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </Box>
                </Grid>
                <Grid
                  item
                  xs={12}
                  lg={6}
                  gap={2}
                  display={"flex"}
                  flexDirection={"column"}
                >
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={12}>
                      {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Customer Lat Long
                        </InputLabel> */}
                      <InputTextMui
                        label="Customer Lat Long"
                        sx={{ backgroundColor: "#F5F5F5" }}
                        className={classes.InputText}
                        disabled
                        backendValue={formatLatLng(
                          selectedCustomer?.node?.coordinates?.lat,
                          selectedCustomer?.node?.coordinates?.lng
                        )}
                        value={
                          formatLatLng(
                            searchData?.data?.lat,
                            searchData?.data?.lng
                          ) || formData.coordinates
                        }
                        placeholder="--"
                        variant="outlined"
                        fullWidth
                      />
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Extra 1
                        </InputLabel> */}
                        <InputTextMui
                          label="Extra 1"
                          onChange={event => {
                            setFormData(prevData => ({
                              ...prevData,
                              extra1: event.target.value
                            }));
                          }}
                          backendValue={
                            selectedCustomer?.node?.extraData?.find(
                              ({ key, value }) => key === "extra1"
                            )?.value
                          }
                          className={classes.InputText}
                          value={formData.extra1}
                          placeholder="--"
                          variant="outlined"
                          type="text"
                          fullWidth
                        />
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Extra 2
                        </InputLabel> */}
                        <InputTextMui
                          label="Extra 2"
                          onChange={event => {
                            setFormData(prevData => ({
                              ...prevData,
                              extra2: event.target.value
                            }));
                          }}
                          backendValue={
                            selectedCustomer?.node?.extraData?.find(
                              ({ key, value }) => key === "extra2"
                            )?.value
                          }
                          className={classes.InputText}
                          value={formData.extra2}
                          placeholder="--"
                          variant="outlined"
                          type="text"
                          fullWidth
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>

                {/* Row 7 */}
                <Grid item xs={12} lg={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} lg={6}>
                      <Box>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Extra 3
                        </InputLabel> */}
                        <InputTextMui
                          label="Extra 3"
                          onChange={event => {
                            setFormData(prevData => ({
                              ...prevData,
                              extra3: event.target.value
                            }));
                          }}
                          backendValue={
                            selectedCustomer?.node?.extraData?.find(
                              ({ key, value }) => key === "extra3"
                            )?.value
                          }
                          className={classes.InputText}
                          value={formData.extra3}
                          placeholder="--"
                          variant="outlined"
                          type="text"
                          fullWidth
                        />
                      </Box>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <Box>
                        {/* <InputLabel sx={{ fontWeight: "bold" }}>
                          Extra 4
                        </InputLabel> */}
                        <InputTextMui
                          label="Extra 4"
                          onChange={event => {
                            setFormData(prevData => ({
                              ...prevData,
                              extra4: event.target.value
                            }));
                          }}
                          backendValue={
                            selectedCustomer?.node?.extraData?.find(
                              ({ key, value }) => key === "extra4"
                            )?.value
                          }
                          className={classes.InputText}
                          value={formData.extra4}
                          placeholder="--"
                          variant="outlined"
                          type="text"
                          fullWidth
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              {/* Submit Button */}
            </form>
          </Stack>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mt: 2,
              gap: 2
            }}
          >
            <ButtonMui
              buttonType={"tertiary"}
              sx={{ width: 123, height: "2.8rem", borderRadius: "12px" }}
              onClick={() => {
                navigate.push("/customers/");
              }}
              disabled={isFormSubmitting}
            >
              Cancel
            </ButtonMui>
            <ButtonMui
              buttonType={isFormSubmitting ? "secondary" : "primary"}
              sx={{ width: 123, height: "2.8rem", borderRadius: "12px" }}
              onClick={handleSubmit}
              disabled={isFormSubmitting}
            >
              {isFormSubmitting ? <CustomLoader /> : "Save"}
            </ButtonMui>
            <CustomerPromotionModal
              open={promotionalModalVisibility}
              redirectionId={redirectionId}
              title={""}
            />
            <MigrateCustomerModal
              customerCreateLoading={customerCreateLoading}
              open={customerMigrateModalVisibility}
              updateCustomer={updateCustomer}
              handleClose={() => {
                setCustomerMigrateModalVisibility(false);
              }}
            />
            <CustomerTransferModal
              open={customerTransferModalVisibility}
              handleClose={() => {
                setCustomerTransferModalVisibility(false);
              }}
              redirectionId={redirectionId}
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default AddCustomer;
