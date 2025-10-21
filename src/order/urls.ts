import urlJoin from "url-join";

export const createOrder = "/create-orders/";
export const ordersManagement = "/orders/";
export const multiOrdersManagement = "/orders/multi-store/";
export const createOrderUrl = (id: string) => urlJoin(createOrder, id);

export const workshopReport = "/orders/workshop";
