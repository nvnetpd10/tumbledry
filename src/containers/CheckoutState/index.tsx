import React, { useEffect, useRef, useState } from "react";

import { useGetCustomer, useServices } from "./queries";
import useNotifier from "@saleor/hooks/useNotifier";
import {
  useAddExtraData,
  useCheckoutLineAdd,
  useCreateAddOn,
  useCreateCheckout,
  useDeleteAddOn,
  useImageAudioAdd,
  useUpdateCart,
  useUpdateCheckoutData,
  useCompleteMultipleCheckout,
  useImageAudioDelete,
  useUpdateSublines,
  useCheckoutCustomDiscountAdd,
  useCreateCart,
  useCheckoutExpressAdd,
  useCheckoutExpressRemove,
  useCheckoutOverallExpressAdd,
  useCheckoutOverallExpressRemove,
  useCheckoutLinePriceAndDateUpdate,
  useAddPackageToCheckout,
  useConfirmPackageOnOrder,
  usePackageCustomerRecharge,
  usePackageCustomerBuy,
  useAddPackageToWallet,
  usePackagePaymentConfirm,
  usePackagePaymentCreate
} from "./mutation";
import {
  CheckoutLinesUpdate,
  CheckoutLinesUpdate_checkoutLinesUpdate_checkout,
  CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines
} from "./types/CheckoutLinesUpdate";
import { useIntl } from "react-intl";
import useRouter from "use-react-router";
import {
  CheckoutLineInput,
  OrderDirection,
  PickStatusInputEnum,
  ServiceOrderField,
  ServiceTypeFilterEnum
} from "@saleor/types/globalTypes";
import { ORDERTAGS, SERVICESLUG } from "@saleor/CreateOrder/constant";
import { CheckoutLinesAdd } from "./types/CheckoutLinesAdd";
import { createCheckoutNext } from "./types/createCheckoutNext";
import { orderServices } from "./types/orderServices";
import { parse as parseQs } from "qs";
import { Checkout, CheckoutVariables } from "./types/Checkout";
import useUser from "@saleor/hooks/useUser";
import DialogMui from "@saleor/components/DialogMui";
import { Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import { UseMutation } from "@saleor/hooks/makeMutation";
import { usePickUpUpdate } from "@saleor/pickup&dropoff/views/mutations";
import { parseJson } from "@saleor/misc";
import { useParams } from "react-router";
import { mapCheckoutToCategoryLines, transformedCheckout } from "./utils";
import { ActionTypeEnum } from "@saleor/components/OrderCart/constant";
import { useHolidayDeclaredList } from "@saleor/Drop/queries";
import { Customers } from "./types/Customers";

type CheckoutContextType = {
  serviceData: orderServices;
  createAddOn: any;
  createAddOnLoading: boolean;
  deleteAddOn: any;
  deleteAddOnLoading: boolean;
  addExtraData: any;
  addDiscount: any;
  addDiscountLoading: boolean;
  orderIds: Array<string>;
  Holidays: any;
  customersData: Customers;
  addExtraDataLoading: boolean;
  updateCheckoutData: UseMutation<any, any>;
  uploadLineImage: UseMutation<any, any>;
  customerPackageBuy: UseMutation<any, any>;
  packagePaymentConfirm: UseMutation<any, any>;
  packagePaymentCreate: UseMutation<any, any>;
  addPackageToWallet: UseMutation<any, any>;
  packageCustomerRecharge: UseMutation<any, any>;
  uploadLineImageDelete: UseMutation<any, any>;
  cart: { id: string; isExpress: boolean } | {};
  addPackageCheckout: UseMutation<any, any>;
  confirmPackageOnOrder: UseMutation<any, any>;
  expressService: (
    checkoutId: string,
    action: "ADD" | "REMOVE",
    afterATC?: () => void
  ) => void;
  handleSetOrderTags: (key: string, value: boolean) => void;
  orderTags: OrderTags;
  addToCart: (
    lines: CheckoutLineInput[],
    serviceType: string,
    extras: { key: string; value: string },
    afterATC?: () => void
  ) => void;
  // updateShippingMethod: (serviceType: string) => void;
  checkoutLines: Record<
    string,
    (CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines | null)[] | null
  >;
  checkout: Record<
    string,
    CheckoutLinesUpdate_checkoutLinesUpdate_checkout | null
  >;
  updateCart: (
    variantId: string,
    quantity: number,
    serviceType: string,
    lineId?: string | null,
    afterATC?: () => void,
    price?: number
  ) => void;
  updateCartPriceAndDate: (
    checkoutLineId: string,
    serviceType: string,
    price?: number
  ) => void;
  updateCheckoutLinePriceAndDateLoading: boolean;
  updateSublines: (
    variantId: string,
    quantity: number,
    serviceType: string,
    replace?: boolean,
    afterATC?: () => void
  ) => void;
  completeCheckoutAll: (params: {
    amount?: number;
    amountType?: string;
  }) => Promise<string[]>;
  checkoutCartLoading: boolean;
  checkoutLoading: boolean;
  handleSetCheckoutNull: () => void;
  serviceLoading: boolean;
  selectedService: {
    primary: string | null;
    subService: string | null;
    slug: string | null;
    serviceName: string | null;
    subServiceSlug: string | null;
  };
  setSelectedService: React.Dispatch<
    React.SetStateAction<{
      primary: string | null;
      subService: string | null;
      slug: string | null;
      serviceName: string | null;
      subServiceSlug: string | null;
    }>
  >;
  checkoutScreenLoading: boolean;
};

type OrderTags = {
  sendToWhatsApp: { tag: string; enable: boolean };
  sendImages: { tag: string; enable: boolean };
  printQRTags: { tag: string; enable: boolean };
  printBills: { tag: string; enable: boolean };
};

export const CheckoutContext = React.createContext<
  CheckoutContextType | undefined
>(undefined);

export const CheckoutProvider: React.FC = ({ children }) => {
  const { location, history } = useRouter();
  const { store, user, tokenRefresh, logout } = useUser();
  const intl = useIntl();
  const storeId = store?.id || null;
  const customerId = decodeURIComponent(location?.pathname?.split("/")[2]);
  const pickupId = location?.pathname?.split("/")[3];
  const qs = parseQs(location.search.substr(1));
  const serviceQs: string | null =
    typeof qs?.service === "string" ? qs?.service : null;
  const subServiceQs: string | null =
    typeof qs?.subService === "string" ? qs?.subService : null;
  const orderTagsQs: string | null =
    typeof qs?.orderTag === "string" ? qs?.orderTag : null;
  const extraDataRef = useRef<{
    checkoutLineId: string | undefined;
    extras: { key: string; value: string } | undefined;
  }>({ checkoutLineId: undefined, extras: undefined });
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [dialog, setDialog] = useState<boolean>(false);

  const [selectedService, setSelectedService] = useState<{
    primary: string | null;
    subService: string | null;
    slug: string | null;
    serviceName: string | null;
    subServiceSlug: string | null;
  }>({
    primary: null,
    slug: null,
    subService: null,
    serviceName: null,
    subServiceSlug: null
  });

  const [orderIds, setOrderIds] = useState<string[]>([]);
  const [completeCheckoutData, setCompleteCheckoutData] = useState<any>(null);

  const [orderTags, setOrderTags] = useState<OrderTags>({
    sendToWhatsApp: { tag: "Send to WhatsApp", enable: false },
    sendImages: { tag: "Send Images", enable: false },
    printQRTags: { tag: "QR Tags", enable: false },
    printBills: { tag: "Print Bills", enable: false }
  });

  const [checkoutLines, setLines] = useState<
    Record<
      string,
      (CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines | null)[] | null
    >
  >({
    [SERVICESLUG.CLEANING]: [],
    [SERVICESLUG.CARPET]: [],
    [SERVICESLUG.SHOES]: [],
    [SERVICESLUG.STEMIRON]: [],
    [SERVICESLUG.CURTAIN]: []
  });

  const [checkout, setCheckout] = useState<
    Record<string, CheckoutLinesUpdate_checkoutLinesUpdate_checkout | null>
  >({
    [SERVICESLUG.CLEANING]: null,
    [SERVICESLUG.CARPET]: null,
    [SERVICESLUG.SHOES]: null,
    [SERVICESLUG.STEMIRON]: null,
    [SERVICESLUG.CURTAIN]: null
  });

  const [cart, setCart] = useState<{ id: string; isExpress: boolean } | {}>({});

  const notify = useNotifier();

  const { data: serviceData, loading, error } = useServices({
    displayLoader: true,
    variables: {
      first: 20,
      serviceType: [ServiceTypeFilterEnum.PRIMARY],
      ...(storeId ? { clients: [storeId] } : {}),
      sortBy: {
        field: ServiceOrderField.ORDER,
        direction: OrderDirection.ASC
      }
    },
    onCompleted: data => {
      const error = data?.serviceUnits?.errors;
      if (error?.length > 0) {
        notify({
          status: "error",
          text: error[0]?.message || "Error Fetching Data"
        });
        return;
      }
      const service = data?.serviceUnits?.edges[0]?.node;
      const subService = service?.children?.edges[0]?.node;
      const laundryService = data?.serviceUnits?.edges?.find(
        item => item?.node?.category?.slug === SERVICESLUG.LAUNDRY
      );

      if (laundryService) {
        const laundrySubServices = laundryService.node.children?.edges
          ?.map(item => item?.node?.category?.slug)
          ?.filter(Boolean);

        if (laundrySubServices?.length) {
          setCheckout(prevCheckout => ({
            ...prevCheckout,
            ...Object.fromEntries(laundrySubServices.map(slug => [slug, null]))
          }));
          setLines(prevLines => ({
            ...prevLines,
            ...Object.fromEntries(laundrySubServices.map(slug => [slug, []]))
          }));
        }
      }

      if (serviceQs) {
        const selectedService = data?.serviceUnits?.edges?.find(
          item => item?.node?.id === serviceQs
        );
        const subServiceSlug = laundryService?.node?.children?.edges?.find(
          item => item?.node?.id === subServiceQs
        )?.node?.category?.slug;
        setSelectedService({
          primary: serviceQs,
          subService: subServiceQs,
          slug: selectedService?.node?.category?.slug || null,
          serviceName: selectedService?.node?.category?.name || null,
          ...(subServiceSlug && { subServiceSlug })
        });
      } else if (service?.id) {
        setSelectedService({
          primary: service.id,
          slug: service.category?.slug || null,
          serviceName: service.category?.name || null,
          ...(subService?.id && {
            subService: subService.id,
            subServiceSlug: subService.category?.slug || null
          })
        });
      }

      // handling order Tags buttons on refresh
      if (orderTagsQs) {
        const orderTagsPramsData = parseJson(atob(orderTagsQs));
        setOrderTags(orderTagsPramsData);
      }
    },
    onError: errr => {
      console.log("services-error", errr);
    }
  });

  // useEffect(() => {
  //   if (loading) return;

  // }, [loading, error, data]);
  const {
    data: customersData,
    loading: customerLoading,
    refetch: refetchCustomer,
    error: customerError
  } = useGetCustomer({
    displayLoader: true,
    variables: {
      ...(storeId && { store: storeId }), // Only pass store if storeId exists
      filter: {
        customerId: [customerId]
      },
      first: 1
    },
    onCompleted: data => {
      const customer =
        data?.customers?.edges?.length && data?.customers?.edges[0];
      const shippingAddress =
        customer?.node?.defaultShippingAddress?.id || null;
      const billingAddress =
        customer?.node?.defaultBillingAddress?.id || shippingAddress;
      const checkout =
        data?.customers?.edges[0].node.cart?.[0]?.checkouts || null;
      const cart = data?.customers?.edges[0].node.cart?.[0] || null;
      const checkoutLines = checkout
        ? mapCheckoutToCategoryLines(checkout)
        : null;

      const checkoutUpdated = checkout ? transformedCheckout(checkout) : null;

      if (checkoutUpdated) setCheckout(checkoutUpdated);
      if (checkoutLines) setLines(checkoutLines);
      if (!billingAddress) setDialog(true);
      if (!cart?.id) {
        createCart({
          variables: {
            ...(storeId && { clientId: storeId }),
            customerId
          }
        });
      } else {
        setCart({
          id: cart?.id,
          isExpress: cart?.isExpress
        });
      }
    },
    onError: error => {
      console.error("Customer not found error", error);
    }
  });

  const handleCustomerAddress = () => {
    const customerId = customersData?.customers?.edges?.[0]?.node?.id;
    history.push(`/customers/edit/${customerId}`);
    setDialog(false);
  };

  // useEffect(() => {
  //   const serviceCheckout =
  //     checkout[selectedService?.slug] ||
  //     checkout[selectedService?.subServiceSlug];
  //   if (!serviceCheckout?.id && selectedService?.primary) {
  //     const findCheckoutOfCustomer = Array.isArray(
  //       customersData?.customers?.edges?.[0]?.node?.checkout
  //     )
  //       ? customersData.customers.edges[0].node.checkout.find(
  //           item =>
  //             item?.service?.id === selectedService?.primary ||
  //             item?.service?.id === selectedService?.subService
  //         )
  //       : undefined;
  //     if (findCheckoutOfCustomer) {
  //       const token = findCheckoutOfCustomer?.token;
  //       getCheckout({
  //         context: { batching: true },
  //         variables: {
  //           token
  //         }
  //       });
  //     }
  //   }
  // }, [selectedService.primary, selectedService?.subService]);

  // const [
  //   getCheckout,
  //   { data: serviceCheckoutData, loading: serviceCheckoutLoading }
  // ] = useLazyQuery<Checkout, CheckoutVariables>(checkoutQuery, {
  //   fetchPolicy: "network-only",
  //   onCompleted: data => {
  //     const checkout = data?.checkout;
  //     const serviceId = checkout?.service?.id;
  //     const serviceSlug = checkout?.service?.category?.slug;
  //     if (
  //       selectedService?.primary === serviceId ||
  //       selectedService?.subService === serviceId
  //     ) {
  //       setCheckout(prevCheckout => ({
  //         ...prevCheckout,
  //         [serviceSlug]: data?.checkout || null
  //       }));
  //       setLines(prevLines => ({
  //         ...prevLines,
  //         [serviceSlug]: data?.checkout?.lines || []
  //       }));
  //     }
  //   },
  //   onError: err => console.error("Query error", err)
  // });

  const uploadLineImage = useImageAudioAdd({
    onCompleted: data => {
      const errors = !!data?.checkoutLineImageAudioAdd?.checkoutErrors?.length;
      const checkoutLine = data.checkoutLineImageAudioAdd.checkoutLine || [];
      const checkoutLineId = checkoutLine?.id;
      if (checkoutLineId) {
        const updatedLine = checkoutLines[
          selectedService.subServiceSlug || selectedService.slug
        ].map(obj => (obj.id === checkoutLineId ? checkoutLine : obj));
        setLines(prevLines => ({
          ...prevLines,
          [selectedService.subServiceSlug || selectedService?.slug]: updatedLine
        }));
      } else if (errors) {
        notify({
          status: "error",
          text: data?.checkoutLineImageAudioAdd?.checkoutErrors[0]?.message
        });
      }
    },
    onError: err => {
      notify({
        status: "error",
        text: "Failed to upload image"
      });
      console.error("Failed to upload image", err);
    }
  });

  const Holidays = useHolidayDeclaredList({
    variables: {
      first: 100,
      client: storeId,
      filter: {
        searchYear: new Date().getFullYear()
      }
    }
  });

  const uploadLineImageDelete = useImageAudioDelete({
    onCompleted: data => {
      const errors = !!data?.checkoutLineImageAudioDelete?.checkoutErrors
        ?.length;
      const checkoutLine = data.checkoutLineImageAudioDelete.checkoutLine || [];
      const checkoutLineId = checkoutLine?.id;
      if (checkoutLineId) {
        const updatedLine = checkoutLines[
          selectedService.subServiceSlug || selectedService.slug
        ].map(obj => (obj.id === checkoutLineId ? checkoutLine : obj));
        setLines(prevLines => ({
          ...prevLines,
          [selectedService.subServiceSlug || selectedService?.slug]: updatedLine
        }));
      } else if (errors) {
        notify({
          status: "error",
          text: data?.checkoutLineImageAudioDelete?.checkoutErrors[0]?.message
        });
      }
    },
    onError: err => {
      notify({
        status: "error",
        text: "Failed to upload image"
      });
      console.error("Failed to upload image", err);
    }
  });

  const [
    updateCheckoutLines,
    { loading: updateCheckoutLinesLoading }
  ] = useUpdateCart({
    onCompleted: data => {
      const errors = !!data?.checkoutLinesUpdate?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutLinesUpdate?.checkoutErrors[0]?.message
        });
      }
    }
  });

  const addImageAudioMutation = useImageAudioAdd({
    onCompleted: data => {
      const errors = !!data?.checkoutLinesUpdate?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutLinesUpdate?.checkoutErrors[0]?.message
        });
      }
    }
  });

  const [
    addCheckoutLine,
    { loading: addCheckoutLineLoading }
  ] = useCheckoutLineAdd({
    onCompleted: data => {
      const errors = !!data?.checkoutLinesAdd?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutLinesAdd?.checkoutErrors[0]?.message
        });
      } else {
        notify({
          status: "success",
          text: "Item successfully added to your cart!"
        });
      }
    },
    onError: error => {
      console.error("Error while adding checkout line", error);
    }
  });

  const [
    updateCheckoutSublines,
    { loading: addCheckoutSublineLoading }
  ] = useUpdateSublines({
    onCompleted: data => {
      const errors = !!data?.checkoutSublinesUpdate?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutSublinesUpdate?.checkoutErrors[0]?.message
        });
      }
    },
    onError: error => {
      console.error("error while adding sublines", error);
    }
  });

  const [
    addDiscount,
    { data: addedDiscount, loading: addDiscountLoading }
  ] = useCheckoutCustomDiscountAdd({
    onCompleted: data => {
      const errors = !!data?.checkoutCustomDiscountAdd?.checkoutErrors?.length;

      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutCustomDiscountAdd?.checkoutErrors[0]?.message
        });
      } else {
        const checkoutLines =
          (data.checkoutCustomDiscountAdd &&
            data.checkoutCustomDiscountAdd?.checkouts[0]?.lines) ||
          [];
        const checkout = data.checkoutCustomDiscountAdd?.checkouts[0] || null;
        const serviceSlug = checkout.service.category.slug;
        setLines(prevLines => ({
          ...prevLines,
          [serviceSlug]: checkoutLines
        }));
        setCheckout(prevCheckout => ({
          ...prevCheckout,
          [serviceSlug]: checkout as CheckoutLinesUpdate_checkoutLinesUpdate_checkout
        }));
        notify({
          status: "success",
          text: "Discount updated successfully"
        });
      }
    },
    onError: error => {
      console.error("error while adding Discount data", error);
    }
  });

  const updateCheckoutData = useUpdateCheckoutData({
    onCompleted: data => {
      const errors = !!data?.checkoutUpdateData?.checkoutErrors?.length;

      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutUpdateData?.checkoutErrors[0]?.message
        });
      } else {
        const checkoutLines =
          (data.checkoutUpdateData &&
            data.checkoutUpdateData?.checkout?.lines) ||
          [];
        const checkout = data.checkoutUpdateData?.checkout || null;
        const serviceSlug = checkout.service.category.slug;
        setLines(prevLines => ({
          ...prevLines,
          [serviceSlug]: checkoutLines
        }));
        setCheckout(prevCheckout => ({
          ...prevCheckout,
          [serviceSlug]: checkout as CheckoutLinesUpdate_checkoutLinesUpdate_checkout
        }));
        notify({
          status: "success",
          text: "Delivery Date updated successfully"
        });
      }
    },
    onError: error => {
      console.error("error while updating delivery data", error);
    }
  });

  const [
    multipleCheckoutComplete,
    { loading: multipleCheckoutCompleteLoading }
  ] = useCompleteMultipleCheckout({
    onCompleted: data => {
      const errors = !!data?.checkoutMultipleComplete.checkoutErrors.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutMultipleComplete.checkoutErrors[0].message
        });
      } else {
        setCart({});
        const service = serviceData?.serviceUnits?.edges[0]?.node;
        const subService = service?.children?.edges[0]?.node;
        if (service?.id) {
          setSelectedService({
            primary: service.id,
            slug: service.category?.slug || null,
            serviceName: service.category?.name || null,
            ...(subService?.id && {
              subService: subService.id,
              subServiceSlug: subService.category?.slug || null
            })
          });
        }
        notify({
          status: "success",
          text: "Order's Placed Successfully"
        });
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: "Failed to complete order"
      });
    }
  });

  const handleSetOrderTags = (key: string, value: boolean) => {
    let params = "";
    const orderTagsNew = {
      ...orderTags,
      [key]: {
        ...orderTags[key],
        enable: value
      }
    };
    if (key !== ORDERTAGS.PRINTBILLS) setOrderTags(orderTagsNew);
    const encodedOrderTags = btoa(JSON.stringify(orderTagsNew));
    const searchParams = new URLSearchParams(location.search);
    searchParams.set("orderTag", encodedOrderTags);
    params = `?${searchParams.toString()}`;
    history.replace(params);
  };

  const [
    pickUpUpdate,
    { loading: pickupLoading, error: pickupError }
  ] = usePickUpUpdate({
    onCompleted: data => {
      const errors = data?.pickUpUpdate?.pickUpErrors;
      if (errors?.length) {
        console.error("error while completing pickup", JSON.stringify(errors));
      }
    },
    onError: error => {
      console.error("error while completing pickup", error);
    }
  });

  const [createCheckout, { loading: atcLoading }] = useCreateCheckout({
    onCompleted: data => {
      const errors = !!data?.checkoutCreate?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutCreate?.checkoutErrors[0]?.message
        });
      } else {
        notify({
          status: "success",
          text: "Item successfully added to your cart!"
        });
      }
    }
  });

  const [createCart, { loading: createCartLoading }] = useCreateCart({
    onCompleted: data => {
      const errors = !!data?.cartCreate?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.cartCreate?.checkoutErrors[0]?.message
        });
      } else {
        const cart = data.cartCreate.cart;
        setCart({
          id: cart.id,
          isExpress: cart.isExpress
        });
      }
    },
    onError: err => {
      console.error("Error while creating cart", err);
    }
  });

  const handleSetCheckoutNull = () => {
    const updatedCheckoutLines = Object.keys(checkoutLines).reduce(
      (acc, key) => {
        acc[key] = [];
        return acc;
      },
      {} as Record<string, any>
    );

    const updatedCheckout = Object.keys(checkout).reduce((acc, key) => {
      acc[key] = null;
      return acc;
    }, {} as Record<string, any>);

    setLines(updatedCheckoutLines);
    setCheckout(updatedCheckout);
    refetchCustomer();
    setOrderIds([]);
  };

  const [addExtraData, { loading: addExtraDataLoading }] = useAddExtraData({
    onCompleted: data => {
      const errors = !!data?.checkoutLineAddExtraData?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutLineAddExtraData?.checkoutErrors[0]?.message
        });
        retryTimeoutRef.current = setTimeout(() => {
          if (
            extraDataRef?.current?.checkoutLineId &&
            extraDataRef?.current?.extras
          ) {
            addExtraData({
              variables: {
                checkoutLineId: extraDataRef.current.checkoutLineId,
                extras: [extraDataRef.current.extras]
              }
            });
          }
        }, 3000);
      } else {
        notify({
          status: "success",
          text: "Data added successfully"
        });
        const updatedLine = data.checkoutLineAddExtraData.checkoutLine;
        const serviceSlug = updatedLine.service.category.slug;
        const updatedLineObj = checkoutLines[serviceSlug].map(obj =>
          obj.id === updatedLine.id ? updatedLine : obj
        );
        setLines(prevLines => ({
          ...prevLines,
          [serviceSlug]: updatedLineObj
        }));
        if (retryTimeoutRef?.current) {
          clearTimeout(retryTimeoutRef.current);
          retryTimeoutRef.current = null;
        }
      }
    },
    onError: error => {
      console.error("Failed to add extra data", error);
    }
  });

  const [addExpressOnService] = useCheckoutExpressAdd({
    onCompleted: data => {
      const errors = !!data?.checkoutExpressAdd?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutExpressAdd?.checkoutErrors[0]?.message
        });
      }
    },
    onError: error => {
      console.error("Failed to add extra data", error);
    }
  });

  const [
    addExpressOnOverallService,
    { loading: overallExpressAddLoading }
  ] = useCheckoutOverallExpressAdd({
    onCompleted: data => {
      const errors = !!data?.checkoutExpressOverallAdd?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutExpressOverallAdd?.checkoutErrors[0]?.message
        });
      }
    },
    onError: error => {
      console.error("Failed to add extra data", error);
    }
  });

  const [
    removeExpressOnOverallService,
    { loading: overallExpressRemoveLoading }
  ] = useCheckoutOverallExpressRemove({
    onCompleted: data => {
      const errors = !!data?.checkoutExpressAdd?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutExpressAdd?.checkoutErrors[0]?.message
        });
      }
    },
    onError: error => {
      console.error("Failed to add extra data", error);
    }
  });

  const [removeExpressOnService] = useCheckoutExpressRemove({
    onCompleted: data => {
      const errors = !!data?.checkoutExpressRemove?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutExpressRemove?.checkoutErrors[0]?.message
        });
      } else {
        const checkoutsCart =
          (data?.checkoutExpressRemove && data.checkoutExpressRemove?.cart) ||
          [];
        const checkoutLines = checkoutsCart?.checkouts[0]?.lines || [];
        const checkout = checkoutsCart?.checkouts[0] || null;
        const serviceSlug = checkout.service.category.slug;
        setLines(prevLines => ({
          ...prevLines,
          [serviceSlug]: checkoutLines
        }));
        setCheckout(prevCheckout => ({
          ...prevCheckout,
          [serviceSlug]: checkout as CheckoutLinesUpdate_checkoutLinesUpdate_checkout
        }));
        notify({
          status: "success",
          text: "Express added successfully"
        });
      }
    },
    onError: error => {
      console.error("Failed to add extra data", error);
    }
  });

  const [createAddOn, { loading: createAddOnLoading }] = useCreateAddOn({
    onCompleted: data => {
      const errors = !!data?.addOnsLineCreate?.addOnsErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.addOnsLineCreate?.addOnsErrors[0]?.message
        });
      } else {
        notify({
          status: "success",
          text: "Add On added successfully"
        });
        const checkout = data?.addOnsLineCreate?.checkout || null;
        const serviceSlug = checkout?.service.category.slug || "";
        setCheckout(prevCheckout => ({
          ...prevCheckout,
          [serviceSlug]: checkout
        }));
        setLines(prevLines => ({
          ...prevLines,
          [serviceSlug]: checkout?.lines || []
        }));
      }
    }
  });

  const [deleteAddOn, { loading: deleteAddOnLoading }] = useDeleteAddOn({
    onCompleted: data => {
      const errors = !!data?.addOnsLineDelete?.addOnsErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.addOnsLineDelete?.addOnsErrors[0]?.message
        });
      } else {
        notify({
          status: "success",
          text: "Add On Deleted successfully"
        });
        const checkout = data?.addOnsLineDelete?.checkout || null;
        const serviceSlug = checkout?.service.category.slug || "";
        setCheckout(prevCheckout => ({
          ...prevCheckout,
          [serviceSlug]: checkout
        }));
        setLines(prevLines => ({
          ...prevLines,
          [serviceSlug]: checkout?.lines || []
        }));
      }
    }
  });

  const addPackageCheckout = useAddPackageToCheckout({
    onCompleted: data => {
      const errors = !!data?.addPackageToCart?.packageErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.addPackageToCart?.packageErrors[0]?.message
        });
      } else {
        // notify({
        //   status: "success",
        //   text: "OTP sent successfully to your mobile number."
        // });
        // Currently disabled the OTP send notification, will enable it later
      }
    },
    onError: error => {
      console.error("Error while Adding package to checkout", error);
    }
  });

  const addPackageToWallet = useAddPackageToWallet({
    onCompleted: data => {
      const errors = !!data?.addPackageToWallet?.packageErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.addPackageToWallet?.packageErrors[0]?.message
        });
      }
    },
    onError: error => {
      console.error("Error while Adding package to checkout", error);
    }
  });

  const confirmPackageOnOrder = useConfirmPackageOnOrder({
    onCompleted: data => {
      const errors = !!data?.confirmPackageOnCart?.packageErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.confirmPackageOnCart?.packageErrors[0]?.message
        });
      }
    },
    onError: error => {
      console.error("Error while Confirm package to checkout", error);
    }
  });

  const packageCustomerRecharge = usePackageCustomerRecharge({
    onCompleted: data => {
      const errors = !!data.packageCustomerAddAmount.packageErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data.packageCustomerAddAmount.packageErrors[0]?.message
        });
      } else {
        // notify({
        //   status: "success",
        //   text: "Package Recharged Successfully"
        // });
      }
    },
    onError: error => {
      console.error("Error while Package purchase to checkout", error);
    }
  });

  const customerPackageBuy = usePackageCustomerBuy({
    onCompleted: data => {
      const errors = !!data.packageCustomerCreate.packageErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data.packageCustomerCreate.packageErrors[0]?.message
        });
      } else {
        // notify({
        //   status: "success",
        //   text: "Package Purchased Successfully"
        // });
      }
    },
    onError: error => {
      console.error("Error while Package buying to checkout", error);
    }
  });

  const packagePaymentCreate = usePackagePaymentCreate(
    {
      onCompleted: data => {
        const errors = !!data.paymentCreate.paymentErrors
          ?.length;
        if (errors) {
          notify({
            status: "error",
            text:
              data.paymentCreate.paymentErrors[0]?.message
          });
        } else {
          // notify({
          //   status: "success",
          //   text: "Package Purchased Successfully"
          // });
        }
      },
      onError: error => {
        console.error("Error while Package buying to checkout", error);
      }
    }
  );

  const packagePaymentConfirm = usePackagePaymentConfirm({
    onCompleted: data => {
      const errors = !!data.paymentConfirm?.packageErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data.paymentConfirm.packageErrors[0]?.message
        });
      } else {
        // notify({
        //   status: "success",
        //   text: "Package Purchased Successfully"
        // });
      }
    },
    onError: error => {
      console.error("Error while Package buying to checkout", error);
    }
  });

  const expressService = (
    checkoutId: string,
    action: "ADD" | "REMOVE",
    afterATC?: () => void
  ): void => {
    if (action === ActionTypeEnum.ADD) {
      addExpressOnService({
        variables: {
          checkoutIds: [checkoutId]
        }
      })
        .then(response => {
          const errors = !!response.data?.checkoutExpressAdd?.checkoutErrors
            ?.length;
          if (!errors) {
            const errors = !!response.data?.checkoutExpressAdd?.checkoutErrors
              ?.length;
            if (!errors) {
              const checkoutsCart =
                (response.data?.checkoutExpressAdd &&
                  response.data.checkoutExpressAdd?.cart) ||
                [];
              const checkouts = checkoutsCart.checkouts || [];
              const checkoutLines = checkout
                ? mapCheckoutToCategoryLines(checkouts)
                : null;

              const checkoutUpdated = checkout
                ? transformedCheckout(checkouts)
                : null;
              if (checkoutLines) setLines(checkoutLines);
              if (checkoutUpdated) setCheckout(checkoutUpdated);
              setCart({
                id: checkoutsCart?.id,
                isExpress: checkoutsCart?.isExpress
              });
              notify({
                status: "success",
                text: "Express added successfully"
              });
            }
          }
        })
        .finally(() => {
          afterATC?.();
        });
    } else {
      removeExpressOnService({
        variables: {
          checkoutIds: [checkoutId]
        }
      })
        .then(response => {
          const checkoutsCart =
            (response.data?.checkoutExpressRemove &&
              response.data.checkoutExpressRemove?.cart) ||
            [];
          const checkouts = checkoutsCart.checkouts || [];
          const checkoutLines = checkout
            ? mapCheckoutToCategoryLines(checkouts)
            : null;

          const checkoutUpdated = checkout
            ? transformedCheckout(checkouts)
            : null;
          if (checkoutLines) setLines(checkoutLines);
          if (checkoutUpdated) setCheckout(checkoutUpdated);
          setCart({
            id: checkoutsCart?.id,
            isExpress: checkoutsCart?.isExpress
          });
          setCart({
            id: checkoutsCart?.id,
            isExpress: checkoutsCart?.isExpress
          });
          notify({
            status: "success",
            text: "Express removed successfully"
          });
        })
        .finally(() => {
          afterATC?.();
        });
    }
  };

  // const expressServiceOnOverall = (
  //   action: "ADD" | "REMOVE",
  //   afterATC?: () => void
  // ): void => {
  //   if (cart?.id) {
  //     if (action === ActionTypeEnum.ADD) {
  //       addExpressOnOverallService({
  //         variables: {
  //           cartId: cart?.id
  //         }
  //       })
  //         .then(response => {
  //           const errors = !!response.data?.checkoutExpressOverallAdd
  //             ?.checkoutErrors?.length;
  //           if (!errors) {
  //             const checkoutsCart =
  //               (response.data?.checkoutExpressOverallAdd &&
  //                 response.data.checkoutExpressOverallAdd?.cart) ||
  //               [];
  //             const checkouts = checkoutsCart.checkouts || [];
  //             const checkoutLines = checkout
  //               ? mapCheckoutToCategoryLines(checkouts)
  //               : null;

  //             const checkoutUpdated = checkout
  //               ? transformedCheckout(checkouts)
  //               : null;
  //             if (checkoutLines) setLines(checkoutLines);
  //             if (checkoutUpdated) setCheckout(checkoutUpdated);
  //             setCart({
  //               id: checkoutsCart?.id,
  //               isExpress: checkoutsCart?.isExpress
  //             });
  //             notify({
  //               status: "success",
  //               text: "Express added successfully"
  //             });
  //           }
  //         })
  //         .finally(() => {
  //           afterATC?.();
  //         });
  //     } else {
  //       removeExpressOnOverallService({
  //         variables: {
  //           cartId: cart?.id
  //         }
  //       })
  //         .then(response => {
  //           const errors = !!response.data?.checkoutExpressOverallRemove
  //             ?.checkoutErrors?.length;
  //           if (!errors) {
  //             const checkoutsCart =
  //               (response.data?.checkoutExpressOverallRemove &&
  //                 response.data.checkoutExpressOverallRemove?.cart) ||
  //               [];
  //             const checkouts = checkoutsCart.checkouts || [];
  //             const checkoutLines = checkout
  //               ? mapCheckoutToCategoryLines(checkouts)
  //               : null;

  //             const checkoutUpdated = checkout
  //               ? transformedCheckout(checkouts)
  //               : null;
  //             if (checkoutLines) setLines(checkoutLines);
  //             if (checkoutUpdated) setCheckout(checkoutUpdated);
  //             setCart({
  //               id: checkoutsCart?.id,
  //               isExpress: checkoutsCart?.isExpress
  //             });
  //             setCart({
  //               id: checkoutsCart?.id,
  //               isExpress: checkoutsCart?.isExpress
  //             });
  //             notify({
  //               status: "success",
  //               text: "Express removed successfully"
  //             });
  //           }
  //         })
  //         .finally(() => {
  //           afterATC?.();
  //         });
  //     }
  //   }
  // };

  const createCheckoutCart = (
    lines: CheckoutLineInput[],
    cartId: string,
    serviceType: string,
    extras: { key: string; value: string },
    afterATC?: () => void
  ) => {
    const customer =
      customersData?.customers?.edges?.length &&
      customersData?.customers?.edges[0];
    const shippingAddress = customer?.node?.defaultShippingAddress?.id;
    const billingAddress =
      customer?.node?.defaultBillingAddress?.id || shippingAddress;
    createCheckout({
      variables: {
        lines,
        shippingAddress,
        billingAddress,
        cartId,
        serviceId: selectedService?.subService || selectedService?.primary
      }
    })
      .then(({ data }: { data: createCheckoutNext }) => {
        const checkoutLines =
          (data?.checkoutCreate && data?.checkoutCreate?.checkout?.lines) || [];
        const checkout = data?.checkoutCreate?.checkout || null;
        setLines(prevLines => {
          const updatedLines = {
            ...prevLines,
            [serviceType]: checkoutLines as CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines[]
          };
          const { [serviceType]: topService, ...rest } = updatedLines;
          return { [serviceType]: topService, ...rest };
        });
        setCheckout(prevCheckout => ({
          ...prevCheckout,
          [serviceType]: checkout
        }));
        if (extras?.key && extras?.value && checkoutLines[0]?.id) {
          extraDataRef.current = {
            checkoutLineId: checkoutLines[0]?.id,
            extras
          };
          addExtraData({
            variables: {
              checkoutLineId: checkoutLines[0]?.id,
              extras: [extras]
            }
          });
        }
      })
      .finally(() => {
        afterATC?.();
      });
  };

  const addToCart = (
    lines: CheckoutLineInput[],
    serviceType: string,
    extras: { key: string; value: string },
    afterATC?: () => void
  ) => {
    const customer =
      customersData?.customers?.edges?.length &&
      customersData?.customers?.edges[0];
    const cartId = cart?.id;
    if (customer && serviceType) {
      const shippingAddress = customer?.node?.defaultShippingAddress?.id;
      const checkoutId = checkout[serviceType]?.id;
      const line = lines[0];
      if (line?.lineId || line?.variantId) {
        if (checkoutId && cartId) {
          addCheckoutLine({
            variables: {
              checkoutId,
              lines
            }
          })
            .then(({ data }: { data: CheckoutLinesAdd }) => {
              if (data) {
                const checkoutLines =
                  (data.checkoutLinesAdd &&
                    data.checkoutLinesAdd?.checkout?.lines) ||
                  [];
                const checkout = data.checkoutLinesAdd?.checkout || null;
                if (checkout) {
                  setLines(prevLines => {
                    const updatedLines = {
                      ...prevLines,
                      [serviceType]: checkoutLines as CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines[]
                    };
                    const { [serviceType]: topService, ...rest } = updatedLines;
                    return { [serviceType]: topService, ...rest };
                  });
                  setCheckout(prevCheckout => ({
                    ...prevCheckout,
                    [serviceType]: checkout as CheckoutLinesUpdate_checkoutLinesUpdate_checkout
                  }));
                  if (extras?.key && extras?.value && checkoutLines[0]?.id) {
                    extraDataRef.current = {
                      checkoutLineId: checkoutLines[0]?.id,
                      extras
                    };
                    addExtraData({
                      variables: {
                        checkoutLineId: checkoutLines[0]?.id,
                        extras: [extras]
                      }
                    });
                  }
                }
              } else {
                notify({
                  status: "error",
                  text: "Failed to add checkout lines. No data returned."
                });
              }
            })
            .finally(() => {
              afterATC?.();
            });
        } else {
          if (cartId) {
            createCheckoutCart(lines, cartId, serviceType, extras, afterATC);
          } else {
            createCart({
              variables: {
                ...(storeId && {
                  clientId: storeId
                }),
                customerId
              }
            }).then(({ data }) => {
              const errors = !!data.cartCreate?.checkoutErrors?.length;
              const cartId = data.cartCreate.cart?.id;
              if (!errors) {
                createCheckoutCart(
                  lines,
                  cartId,
                  serviceType,
                  extras,
                  afterATC
                );
              }
            });
          }
        }
      } else {
        notify({
          status: "error",
          text: "Garment does not exist"
        });
      }
    } else {
      notify({
        status: "error",
        text: "Customer Not Found"
      });
    }
  };

  const updateSublines = (
    sublines: any,
    serviceType: string,
    replace: boolean = false,
    afterATC?: () => void,
    afterError?: () => void
  ) => {
    const checkoutservice = checkoutLines[serviceType];
    const checkoutLineId = checkoutservice?.[0]?.id;

    if (checkoutservice?.length && checkoutLineId) {
      const subQuantity = checkoutservice[0].subQuantity;
      const sublinesSubQuantity =
        checkoutservice[0]?.sublines?.reduce(
          (acc: number, curr: { childLine?: { quantity?: number } }) => {
            const quantity = curr?.childLine?.quantity || 0;
            return acc + quantity;
          },
          0
        ) || 0;
      if (sublinesSubQuantity <= subQuantity || replace) {
        updateCheckoutSublines({
          variables: {
            checkoutLineId,
            replace,
            sublines: sublines
          }
        })
          .then(({ data }: { data: any }) => {
            if (data?.checkoutSublinesUpdate?.checkoutErrors?.length) {
              afterError?.();
            } else {
              const checkoutLines =
                (data?.checkoutSublinesUpdate &&
                  data?.checkoutSublinesUpdate?.checkout?.lines) ||
                [];
              const checkout = data?.checkoutSublinesUpdate?.checkout || null;
              if (checkout) {
                setLines(prevLines => {
                  const updatedLines = {
                    ...prevLines,
                    [serviceType]: checkoutLines as CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines[]
                  };
                  const { [serviceType]: topService, ...rest } = updatedLines;
                  return { [serviceType]: topService, ...rest };
                });
                setCheckout(prevCheckout => ({
                  ...prevCheckout,
                  [serviceType]: checkout
                }));
              }
            }
          })
          .finally(() => {
            afterATC?.();
          });
      } else {
        notify({
          status: "error",
          text: "Maximum garment quantity reached"
        });
        afterATC?.();
      }
    } else {
      notify({
        status: "error",
        text: "Checkout Not Found"
      });
      afterATC?.();
    }
  };

  const [
    updateCheckoutLinePriceAndDate,
    { loading: updateCheckoutLinePriceAndDateLoading }
  ] = useCheckoutLinePriceAndDateUpdate({
    onCompleted: data => {
      const errors = !!data?.checkoutLinesUpdateData?.checkoutErrors?.length;
      if (errors) {
        notify({
          status: "error",
          text: data?.checkoutLinesUpdateData?.checkoutErrors[0]?.message
        });
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: "Failed to Update Price"
      });
    }
  });

  const updateCartPriceAndDate = (
    checkoutLineId: string,
    serviceType: string,
    price: number
  ) => {
    const checkoutservice = checkout[serviceType];
    if (checkoutservice?.lines?.length > 0) {
      updateCheckoutLinePriceAndDate({
        variables: {
          checkoutLineId,
          input: {
            ...(price ? { price } : {})
          }
        }
      }).then(({ data }: { data: any }) => {
        const checkout =
          (data?.checkoutLineUpdateData &&
            data?.checkoutLineUpdateData?.checkout) ||
          null;
        const checkoutLines = checkout?.lines || [];
        if (checkout) {
          setLines(prevLines => ({
            ...prevLines,
            [serviceType]: checkoutLines as CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines[]
          }));
          setCheckout(prevCheckout => ({
            ...prevCheckout,
            [serviceType]: checkout
          }));
        }
      });
    } else {
      notify({
        status: "error",
        text: "Checkout Not Found"
      });
    }
  };

  const updateCart = (
    variantId: string,
    quantity: number,
    serviceType: string,
    lineId?: string | null,
    afterATC?: () => void,
    price?: number
  ) => {
    const checkoutservice = checkout[serviceType];
    if (checkoutservice && checkoutservice?.id) {
      const checkoutId = checkoutservice?.id;
      updateCheckoutLines({
        variables: {
          checkoutId,
          lines: [
            {
              variantId,
              quantity,
              ...(lineId ? { lineId } : {}),
              ...(price ? { price } : {})
            }
          ]
        }
      })
        .then(({ data }: { data: CheckoutLinesUpdate }) => {
          const checkoutLines =
            (data?.checkoutLinesUpdate &&
              data?.checkoutLinesUpdate?.checkout?.lines) ||
            [];
          const checkout = data?.checkoutLinesUpdate?.checkout || null;
          const checkoutErrors =
            data.checkoutLinesUpdate.checkoutErrors?.length;
          if (checkoutErrors) return;
          if (checkout) {
            setLines(prevLines => {
              const updatedLines = {
                ...prevLines,
                [serviceType]: checkoutLines as CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines[]
              };
              const { [serviceType]: topService, ...rest } = updatedLines;
              return { [serviceType]: topService, ...rest };
            });
            setCheckout(prevCheckout => ({
              ...prevCheckout,
              [serviceType]: checkout
            }));
          } else {
            setLines(prevLines => ({
              ...prevLines,
              [serviceType]: []
            }));
            setCheckout(prevCheckout => ({
              ...prevCheckout,
              [serviceType]: null
            }));
          }
        })
        .finally(() => {
          afterATC?.();
        });
    } else {
      notify({
        status: "error",
        text: "Checkout Not Found"
      });
    }
  };

  // #4 Checkout Complete
  const completeCheckout = (cartId, params) => {
    if (params) {
      return multipleCheckoutComplete({
        variables: {
          cartId,
          advanceAmount: params.amount,
          advancePaymentMethod: params.amountType
        }
      });
    }
    return multipleCheckoutComplete({
      variables: {
        cartId
      }
    });
  };

  const completeCheckoutAll = async (params = null) => {
    if (Object.values(checkout).some(value => value !== null) && cart?.id) {
      try {
        // const extractIds = (data): { checkoutId: string }[] => {
        //   return Object.keys(data).reduce<{ checkoutId: string }[]>(
        //     (result, key) => {
        //       const value = data[key];
        //       if (value && value.id && value.lines.length > 0) {
        //         result.push({ checkoutId: value.id });
        //       }
        //       return result;
        //     },
        //     []
        //   );
        // };

        // const checkoutIds = extractIds(checkout);

        const completeCheckoutResult = await completeCheckout(cart?.id, params);
        const completeCheckoutData =
          completeCheckoutResult.data.checkoutMultipleComplete;
        setCompleteCheckoutData(completeCheckoutData);

        const completeCheckoutErrors = completeCheckoutData?.checkoutErrors;
        const orderIds = completeCheckoutData?.orders?.map(order => order.id);

        if (completeCheckoutErrors?.length) {
          throw new Error(
            `Checkout completion failed: ${completeCheckoutErrors}`
          );
        }
        if (orderIds?.length) {
          setOrderIds(orderIds);
          if (pickupId) {
            pickUpUpdate({
              variables: {
                id: pickupId,
                input: {
                  status: PickStatusInputEnum.COMPLETED,
                  orders: [...orderIds]
                }
              }
            });
          }
        }
        return Promise.resolve(orderIds);
      } catch (error) {
        return Promise.reject(`Checkout process failed: ${error.message}`);
      }
    } else {
      notify({
        status: "error",
        text: "Checkout Not Found"
      });
      throw new Error(`Checkout not found`);
    }
  };

  const serviceLoading: boolean = loading || customerLoading;
  const checkoutScreenLoading: boolean =
    customerLoading ||
    addDiscountLoading ||
    createCartLoading ||
    overallExpressAddLoading ||
    overallExpressRemoveLoading;
  const checkoutCartLoading: boolean =
    atcLoading ||
    addCheckoutLineLoading ||
    updateCheckoutLinesLoading ||
    addCheckoutSublineLoading;
  const checkoutLoading: boolean = multipleCheckoutCompleteLoading;

  const providerValues = {
    serviceData,
    addToCart,
    checkoutLines,
    checkout,
    updateCart,
    updateCartPriceAndDate,
    updateCheckoutLinePriceAndDateLoading,
    completeCheckoutAll,
    checkoutCartLoading,
    checkoutLoading,
    handleSetCheckoutNull,
    serviceLoading,
    selectedService,
    addDiscountLoading,
    setSelectedService,
    checkoutScreenLoading,
    createAddOn,
    createAddOnLoading,
    deleteAddOn,
    deleteAddOnLoading,
    addExtraData,
    addExtraDataLoading,
    updateCheckoutData,
    uploadLineImage,
    addImageAudioMutation,
    uploadLineImageDelete,
    handleSetOrderTags,
    updateSublines,
    addDiscount,
    expressService,
    // expressServiceOnOverall,
    addPackageCheckout,
    confirmPackageOnOrder,
    packageCustomerRecharge,
    customerPackageBuy,
    packagePaymentConfirm,
    packagePaymentCreate,
    addPackageToWallet,
    customersData,
    orderTags,
    Holidays,
    orderIds,
    cart,
    completeCheckoutData
  };

  return (
    <CheckoutContext.Provider value={providerValues}>
      <DialogMui openDialog={dialog} hideCloseButton>
        <Stack
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          spacing={3}
        >
          <Typography variant="body1" style={{ fontSize: "1.2rem" }}>
            Customer address is not available.
          </Typography>
          <ButtonMui
            sx={{ padding: "0.5rem 1rem" }}
            buttonType={"primary"}
            onClick={handleCustomerAddress}
          >
            Edit
          </ButtonMui>
        </Stack>
      </DialogMui>
      {children}
    </CheckoutContext.Provider>
  );
};
