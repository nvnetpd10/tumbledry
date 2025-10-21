import { ChangeEvent, FormChange } from "@saleor/hooks/useForm";
import { MetadataInput } from "@saleor/types/globalTypes";
import { removeAtIndex, updateAtIndex } from "@saleor/utils/lists";
import { useCallback } from "react";

import { EventDataAction, EventDataField } from "./types";
import { getDataKey, parseEventData } from "./utils";

function useMetaChange(
  data: Record<"metadata" | "privateMetadata", MetadataInput[]>,
  onChange: FormChange
) {
  const change = useCallback(
    (event: ChangeEvent, isPrivate: boolean) => {
      const { action, field, fieldIndex, value } = parseEventData(event);
      const key = getDataKey(isPrivate);
      const dataToUpdate = data[key];
      onChange({
        target: {
          name: key,
          value:
            action === EventDataAction.update
              ? updateAtIndex(
                  {
                    ...dataToUpdate[fieldIndex],
                    key:
                      field === EventDataField.name
                        ? value
                        : dataToUpdate[fieldIndex].key,
                    value:
                      field === EventDataField.value
                        ? value
                        : dataToUpdate[fieldIndex].value
                  },
                  dataToUpdate,
                  fieldIndex
                )
              : action === EventDataAction.add
              ? [
                  ...dataToUpdate,
                  {
                    key: "",
                    value: ""
                  }
                ]
              : removeAtIndex(dataToUpdate, fieldIndex)
        }
      });
    },
    [data, onChange]
  );

  return [change];
}

export { useMetaChange };
