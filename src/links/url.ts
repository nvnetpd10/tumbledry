import { stringifyQs } from "@saleor/utils/urls";
import urlJoin from "url-join";

const linkSectionUrl = "/link";
export const linkListPath = linkSectionUrl;

export const linkListUrl = (): string => {
  const linkList = linkListPath;

  return urlJoin(linkList, "?" + stringifyQs(null));
};
