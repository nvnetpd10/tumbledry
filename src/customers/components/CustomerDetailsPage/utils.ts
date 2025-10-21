import { GetUserMeta } from "@saleor/customers/types/GetUserMeta";
import { maybe } from "@saleor/misc";
import { AccessTypes, UserMetaAccess } from "@saleor/types/globalTypes";

export function mapUserMetaAccessType(data: GetUserMeta): AccessTypes | string {
  const access = maybe(() => data.userMeta.edges[0].node.access);

  if (access === UserMetaAccess.ACCESSTYPES_ADMIN) {
    return AccessTypes.ADMIN;
  } else if (access === UserMetaAccess.ACCESSTYPES_ASSOCIATE) {
    return AccessTypes.ASSOCIATE;
  }
  if (access === UserMetaAccess.ACCESSTYPES_SUPER_ADMIN) {
    return AccessTypes.SUPER_ADMIN;
  }
  return "";
}
