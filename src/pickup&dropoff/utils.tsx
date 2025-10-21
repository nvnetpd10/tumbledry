export const getDecodedPickupNumber = (value: string | undefined) => {
  if (value) {
    try {
      const decoded = atob(value);
      return decoded.split(":")[1];
    } catch {
      return value;
    }
  }
  return value;
};

export const DROP_OFF_EXPORT_FIELDS = [
                      "ORDER_NO",
                      "DROP_OFF_STATUS",
                      "ORDER_STATUS",
                      "CUSTOMER_NAME",
                      "FULL_ADDRESS",
                      "RUNNER_NAME",
                      "PHONE",
                      "POSTAL_CODE",
                      "DROP_OFF_DATE",
                      "DROP_OFF_TIME"
                    ]