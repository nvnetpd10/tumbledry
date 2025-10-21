import { SectionUpdate_sectionUpdate_sectionErrors } from "@saleor/section/types/SectionUpdate";
import { SectionErrorCode } from "@saleor/types/globalTypes";
import { defineMessages, IntlShape } from "react-intl";

import commonErrorMessages from "./common";

const messages = defineMessages({
  invalid: {
    defaultMessage: "Invalid Input"
  },
  required: {
    defaultMessage: "Input is required"
  }
});

function getSectionErrorMessage(
  err:
    | Omit<SectionUpdate_sectionUpdate_sectionErrors, "SectionError">
    | undefined,
  intl: IntlShape
): string {
  if (err) {
    switch (err.code) {
      case SectionErrorCode.INVALID:
        return intl.formatMessage(messages.invalid);
      case SectionErrorCode.REQUIRED:
        return intl.formatMessage(messages.required);

      default:
        return intl.formatMessage(commonErrorMessages.unknownError);
    }
  }

  return undefined;
}

export default getSectionErrorMessage;
