import urlJoin from "url-join";
export const packages = "/packages/view-packages";
export const packagesPath = (id: string) => urlJoin(packages, id);
import { base64Encode } from "@saleor/misc";
export const EncodeCustomerId = (id: string) => base64Encode("User:" + id);

export const packagesUrl = (id: string) =>
  packagesPath(id);