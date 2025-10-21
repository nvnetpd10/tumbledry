import { stringifyQs } from "@saleor/utils/urls";
import urlJoin from "url-join";

const guideSectionUrl = "/guide";
export const guideListPath = guideSectionUrl;

// export const contactUsListUrl = (
//     // params?: ContactUsListUrlQueryParams
//   ): string => {
//     const contactUsList = guideListPath;
//     if (params === undefined) {
//       return contactUsList;
//     } else {
//       return urlJoin(guidList, "?" + stringifyQs(params));
//     }
//   };

export const guideListUrl = (): string => {
  const guideList = guideListPath;
  // return guideList;
  return urlJoin(guideList, "?" + stringifyQs(null));
};
