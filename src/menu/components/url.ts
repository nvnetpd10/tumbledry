import { stringifyQs } from "@saleor/utils/urls";
import urlJoin from "url-join";
// import MenuIntegration from "./MenuIntegration";

const menuSectionUrl = "/menu";
export const menuIntegrationPath = menuSectionUrl;

export const menuIntegrationUrl = (): string => {
  const menuIntegration = menuIntegrationPath;

  return urlJoin(menuIntegration, "?" + stringifyQs(null));
};
