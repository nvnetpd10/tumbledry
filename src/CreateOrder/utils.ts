import { EXPRESSDISCOUNT } from "@saleor/components/OrderCart/constant";

export const getServiceNames = (data): string[] => {
  return Object.keys(data).reduce<string[]>((result, key) => {
    const value = data[key];
    if (Array.isArray(value) && value.length > 0) {
      const serviceName = value[0]?.service?.name;
      if (serviceName) {
        result.push(serviceName);
      }
    }
    return result;
  }, []);
};

export const getTotalQuantity = (data): number => {
  return Object.keys(data).reduce((total, key) => {
    const value = data[key];
    if (Array.isArray(value) && value.length > 0) {
      const keyQuantity = value.reduce(
        (sum, item) => sum + (item.quantity || 0),
        0
      );
      total += keyQuantity;
    }
    return total;
  }, 0);
};

export const getSubTotalPrice = (data): number => {
  return Object.keys(data).reduce((total, key) => {
    const value = data[key];
    total += value?.subtotalPrice?.gross?.amount || 0;
    return total;
  }, 0);
};

export const getTotalPrice = (data): number => {
  return Object.keys(data).reduce((total, key) => {
    const value = data[key];
    total += value?.totalPrice?.gross?.amount || 0;
    return total;
  }, 0);
};

export const getDiscount = (data): number => {
  return Object.keys(data).reduce((total, key) => {
    const value = data[key];
    const discount = total + (value?.discount?.amount || 0);
    return discount;
  }, 0);
};

export const getExpressCharges = (data): number => {
  return Object.keys(data).reduce((total, key) => {
    const checkout = data[key];
    const expressDiscountPrice = checkout?.expressCharge.gross.amount || 0
    return expressDiscountPrice + total;
  }, 0);
};
