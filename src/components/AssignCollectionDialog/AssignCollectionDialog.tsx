import { SearchCollections_search_edges_node } from "@saleor/searches/types/SearchCollections";
import React from "react";
import { useIntl } from "react-intl";

import AssignContainerDialog, {
  AssignContainerDialogProps
} from "../AssignContainerDialog";

interface AssignCollectionDialogProps
  extends Omit<AssignContainerDialogProps, "containers" | "title" | "search"> {
  collections: SearchCollections_search_edges_node[];
  hasMore: any;
  onFetchMore: any;
  selectedItems?: any | undefined;
}

const AssignCollectionDialog: React.FC<AssignCollectionDialogProps> = ({
  collections,
  hasMore,
  onFetchMore,
  selectedItems,
  ...rest
}) => {
  const intl = useIntl();

  return (
    <AssignContainerDialog
      containers={collections}
      search={{
        label: intl.formatMessage({
          defaultMessage: "Search Collection"
        }),
        placeholder: intl.formatMessage({
          defaultMessage: "Search by collection name, etc..."
        })
      }}
      title={intl.formatMessage({
        defaultMessage: "Assign Collection",
        description: "dialog header"
      })}
      {...rest}
    />
  );
};

AssignCollectionDialog.displayName = "AssignCollectionDialog";
export default AssignCollectionDialog;
