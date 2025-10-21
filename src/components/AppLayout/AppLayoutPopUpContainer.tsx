import { transformAddressToForm } from "@saleor/misc";
import OrderAddDiscountDialog from "@saleor/orders/components/OrderAddDiscountDialog";
import OrderAddressEditDialog from "@saleor/orders/components/OrderAddressEditDialog";
import { OrderDetails } from "@saleor/orders/types/OrderDetails";
import {
  OrderDraftUpdate,
  OrderDraftUpdateVariables
} from "@saleor/orders/types/OrderDraftUpdate";
import {
  OrderUpdate,
  OrderUpdateVariables
} from "@saleor/orders/types/OrderUpdate";
import { PartialMutationProviderOutput } from "@saleor/types";
import { AddressInput, MetadataInput } from "@saleor/types/globalTypes";
import React from "react";

import LogoUrlInput from "./LogoUrlInput";
import { Metadata_metadata } from "@saleor/fragments/types/Metadata";

enum FieldType {
  shipping = "shippingAddress",
  billing = "billingAddress"
}

interface Props {
 data: Metadata_metadata[];
 action: string;
 shopmetaID: string;
 onClose();
}

const AppLayoutPopUpContainer = ({
    data,
    shopmetaID,
    onClose,
    action,
}: Props) => (
    <>
    <LogoUrlInput
    open={action === "edit-logo"}
    onClose={onClose}
    data={data}
    shopMetaId={shopmetaID}
    />
    </>
  );

export default AppLayoutPopUpContainer;
