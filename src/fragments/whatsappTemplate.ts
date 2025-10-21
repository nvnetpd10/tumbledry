import gql from "graphql-tag";

import { metadataFragmentV2 } from "./metadata";
export const whatsappTemplateFragment = gql`
  fragment WhatsappTemplateFragment on WhatsappTemplateType {
    id
    isEnabled
  }
`;

export const whatsappTemplateDetailsFragment = gql
`
${whatsappTemplateFragment}
${metadataFragmentV2}
fragment WhatsappTemplateDetailsFragment on WhatsappTemplateType {
  ...WhatsappTemplateFragment
  ...MetadataFragmentV2
  templateContent
  templateType
  createdAt
  updatedAt
  previousTemplate
  updatedBy {
    id
    lastLogin
    email
    firstName
    lastName
  }
  name
  whatsappTypeList
}
`