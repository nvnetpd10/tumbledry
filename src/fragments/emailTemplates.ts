import gql from "graphql-tag";

import { metadataFragmentV2 } from "./metadata";

export const emailTemplateFragment = gql`
  fragment EmailTemplateFragment on EmailTemplateType {
    id
    isEnabled
    subject
  }
`;

export const emailTemplateDetailsFragment = gql`
  ${emailTemplateFragment}
  ${metadataFragmentV2}
  fragment EmailTemplateDetailsFragment on EmailTemplateType {
    ...EmailTemplateFragment
    ...MetadataFragmentV2
    htmlBody
    text
    sender
    cc
    mailType
    name
    createdAt
    updatedAt
    previousTemplate
    updatedBy {
      id
      email
      firstName
      lastName
    }
    mailTypeList
  }
`;
