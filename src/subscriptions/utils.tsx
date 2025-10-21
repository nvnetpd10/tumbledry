export enum SUBSCRIPTION_TYPE {
  DAILY = "DAILY",
  ALTERNATE_DAYS = "ALTERNATE_DAYS",
  WEEKLY = "WEEKLY",
  NTH_DAYS = "NTH_DAYS"
}

export function getSubsriptionType(quantityArr: number[]): string {
  const length = quantityArr.length;
  if (length === 1) {
    return SUBSCRIPTION_TYPE.DAILY;
  }
  if (length === 2) {
    return SUBSCRIPTION_TYPE.ALTERNATE_DAYS;
  }
  if (length === 7) {
    return SUBSCRIPTION_TYPE.WEEKLY;
  }
  return SUBSCRIPTION_TYPE.NTH_DAYS;
}

export function getSubsriptionQuantity(
  quantityArr: number[],
  type: string
): string {
  if (type === SUBSCRIPTION_TYPE.DAILY) {
    return `${quantityArr[0]}`;
  }
  if (type === SUBSCRIPTION_TYPE.ALTERNATE_DAYS) {
    return quantityArr[1] > 0
      ? `${quantityArr[0]}, ${quantityArr[1]}`
      : `${quantityArr[0]}`;
  }
  if (type === SUBSCRIPTION_TYPE.WEEKLY) {
    return `${quantityArr[0]}`;
  }
  return "Custom";
}
