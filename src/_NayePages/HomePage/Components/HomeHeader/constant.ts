export const customerSearchApi = (clientId: string, search: string) =>
  `${
    process.env.REACT_APP_REST_URI
  }/globalSearch/?client_id=${clientId}&search=${encodeURIComponent(
    search
  )}`;
