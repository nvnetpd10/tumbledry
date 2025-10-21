import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";
import { emailTemplateDetailsFragment } from "../fragments/emailTemplates";
import { whatsappTemplateDetailsFragment } from "../fragments/whatsappTemplate";


const templateListQuery = gql`
  query TemplateListQuery(
    $first: Int
    $last: Int
    $after: String
    $before: String
    $sort: EmailTemplateOrder
    $filter: EmailTemplateFilterInput
  ) {
    emailTemplates(
      first: $first
      last: $last
      after: $after
      before: $before
      sortBy: $sort
      filter: $filter
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          id
          name
          isEnabled
          createdAt
          updatedAt
          sender
          mailType
          subject
          htmlBody
        }
        cursor
      }
      totalCount
    }
  }
`;
export const useTemplateListQuery = makeQuery(templateListQuery);

const whatsapptemplateListQuery = gql`
  query WhatsappTemplate(
    $first: Int
    $last: Int
    $after: String
    $before: String
    $sort: WhatsappTemplateOrder
    $filter: WhatsappTemplateFilterInput
  ) {
  whatsappTemplates(
      first: $first
      last: $last
      after: $after
      before: $before
      sortBy: $sort
      filter: $filter
    ) {
    edges {
      node {
        id
        templateContent
        templateType
        isEnabled
        name
        createdAt
        updatedAt
        client {
          id
          clientName
          storeUrl
        }
        privateMetadata {
          key
          value
        }
        metadata{
          key
          value
        }
      }
      cursor
      
    }
    pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
    }
    totalCount
  }
}

`;


export const useWhatsappTemplateListQuery = makeQuery(whatsapptemplateListQuery);

const smsTemplateListQuery = gql `
query SmsTemplates(
    $first: Int
    $last: Int
    $after: String
    $before: String
    $sort: SmsTemplateOrder
    $filter: SmsTemplateFilterInput
  ) {
    smsTemplates(
      first: $first
      last: $last
      after: $after
      before: $before
      sortBy: $sort
      filter: $filter
    ) {
    edges {
      node {
        id
        name
        templateContent
        templateType
        isEnabled
        createdAt
        updatedAtisEnabled:
        client {
          id
          clientName
          storeUrl
        }
        privateMetadata {
          key
          value
        }
        metadata{
          key
          value
        }
      }
        cursor
    }
    pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
  }
}
`;
export const useSmsTemplateListQuery = makeQuery(smsTemplateListQuery);

const templateDetailsQuery = gql`
  ${emailTemplateDetailsFragment}
  query TemplateDetailsQuery($id: ID) {
    emailTemplate(id: $id) {
      ...EmailTemplateDetailsFragment
      client{
        id
      }
    }
  }
`;

export const useTemplateDetailsQuery = makeQuery(templateDetailsQuery);

const whatsapptemplateDetailsQuery = gql`
  ${whatsappTemplateDetailsFragment}
  query WhatsappTemplateDetailsQuery($id: ID) {
    whatsappTemplate(id: $id) {
      ...WhatsappTemplateDetailsFragment
    }
  }
`;

export const useWhatsappTemplateDetailsQuery = makeQuery(whatsapptemplateDetailsQuery);

const smstemplateDetailsQuery = gql`
  query SmsTemplate ($id: ID) {
    smsTemplate (id: $id) {
      id
    name
    isEnabled
    templateContent
    __typename
    templateType
    createdAt
    updatedAt
    metadata {
      key
      value
    }
    privateMetadata {
      key
      value
    }
    previousTemplate
    updatedBy {
      id
      lastLogin
      email
      firstName
      lastName
    }
    name
    smsTypeList
    }
  }
`;

export const useSmsTemplateDetailsQuery = makeQuery(smstemplateDetailsQuery);

const emailtemplateEventtype = gql`
${emailTemplateDetailsFragment}
query EmailTemplateEventType($mailType: String) {
  emailTemplatesEventsList(mailType: $mailType) {
    mailTypeList {
      mailType
      emailTemplates {
        ...EmailTemplateDetailsFragment
        __typename
      }
      __typename
    }
    __typename
  }
}
`;
export const useEmailtemplateEventType = makeQuery(emailtemplateEventtype);