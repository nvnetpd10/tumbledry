import { Checkout } from "./types/Checkout";

export const mapCheckoutToCategoryLines = (checkouts: Checkout[]) => {
  return checkouts.reduce((acc, checkout) => {
    const categorySlug = checkout?.service?.category?.slug;
    if (!acc[categorySlug]) {
      acc[categorySlug] = [];
      acc[categorySlug].push(...checkout?.lines);
    }
    return acc;
  }, {});
};

export const transformedCheckout = (checkout: Checkout[]) => {
  return checkout.reduce((acc, item) => {
    const slugKey = item?.service?.category?.slug;
    if (slugKey) {
      acc[slugKey] = item;
    }
    return acc;
  }, {});
};
