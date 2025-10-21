import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";
import { emailTemplateDetailsFragment } from "../fragments/emailTemplates";
import { emailTemplateErrorFragment, whatsappTemplateErrorFragment } from "../../src/fragments/errors";
import { CreateTemplate, CreateTemplateVariables } from "./types/CreateTemplate";
import { TemplateDelete, TemplateDeleteVariables} from "./types/TemplateDelete";
import { UpdateTemplate, UpdateTemplateVariables} from "./types/UpdateTemplate";
import { whatsappTemplateDetailsFragment } from "../fragments/whatsappTemplate";
import { WhatsappTemplateDelete, WhatsappTemplateDeleteVariables } from "./types/WhatsappTemplateDelete";
import { UpdateWhatsappTemplate, UpdateWhatsappTemplateVariables } from "./types/UpdateWhatsappTemplate";
import { CreateWhatsappTemplate, CreateWhatsappTemplateVariables } from "./types/CreateWhatsappTemplate";
import { graphql } from "graphql";

const createTemplate = gql`
  ${emailTemplateDetailsFragment}
  ${emailTemplateErrorFragment}
  mutation CreateTemplate($input: EmailTemplateInput) {
    emailTemplateCreate(input: $input) {
      emailTemplate {
        ...EmailTemplateDetailsFragment
      }
      errors: emailTemplateErrors {
        ...EmailTemplateErrorFragment
      }
    }
  }
`;
export const useTemplateCreateMutation = makeMutation<
  CreateTemplate,
  CreateTemplateVariables
>(createTemplate);


const creatingTemplate = gql `
  mutation emailTemplateCreate ($client: ID!, $input: EmailTemplateInput){
  emailTemplateCreate(client: $client,input: $input){
    emailTemplate{
      id
      htmlBody
      subject
      mailType
      isEnabled
      sender
      cc
      name
      client{
        id
        
      }

      updatedBy{
        addresses{
          city
          
        }
        email
      }
    }

    emailTemplateErrors{
      message
    }
  }

}

`;
export const useCreatingTemplateMutation = makeMutation<
CreateTemplate,
CreateTemplateVariables>(creatingTemplate);

const createWhatsappTemp = gql `
  mutation WhatsappTemplateCreate($client:ID,$input:WhatsappTemplateInput) {
  whatsappTemplateCreate(
    client: $client
    input: $input
  ) {
    whatsappTemplate {
      client {
        id
      }
      id
      isEnabled
      templateContent
    }

    whatsappTemplateErrors{
      message
    }


  }
}
`;

export const useCreatingWhatsappTemplateMutation = makeMutation<
CreateWhatsappTemplate,
CreateWhatsappTemplateVariables>(createWhatsappTemp);

const creatingSmsTemplate = gql`
mutation SmsTemplateCreate($client: ID!, $input: SmsTemplateInput) {
  smsTemplateCreate(client: $client, input:$input) {
    smsTemplate {
      id
      templateContent
      templateType
      isEnabled
      createdAt
      updatedAt
      smsRoute
      updatedBy {
        email
        firstName
        isStaff
      }
      previousTemplate
      smsTemplateId
      client {
        clientName
        platform
        storeUrl
      }
    }
  }
}
`;

const creatingSmsTemp = gql `
  mutation SmsTemplateCreate($client:ID!,$input:SmsTemplateInput) {
  smsTemplateCreate(
    client: $client
    input: $input
  ) {
    smsTemplate {
      id
      templateContent
      templateType
      isEnabled
      createdAt
      updatedAt
      smsRoute
      updatedBy {
        email
        firstName
        isStaff
      }
      previousTemplate
      smsTemplateId
      client {
        clientName
        platform
        storeUrl
      }
    }

    smsTemplateErrors{
      message
    }
  }
}
`;
export const useCreatingSmsTemplateMutation = makeMutation<
CreateWhatsappTemplate,
CreateWhatsappTemplateVariables>(creatingSmsTemp);


export const templateDeleteMutation = gql`
  ${emailTemplateDetailsFragment}
  ${emailTemplateErrorFragment}
  mutation TemplateDelete($id: ID!) {
    emailTemplateDelete(id: $id) {
      emailTemplate {
        ...EmailTemplateDetailsFragment
      }
      errors: emailTemplateErrors {
        ...EmailTemplateErrorFragment
      }
    }
  }
`;
export const useTemplateDeleteMutation = makeMutation<
  TemplateDelete,
  TemplateDeleteVariables
>(templateDeleteMutation);

export const templateUpdateMutation = gql`
  ${emailTemplateDetailsFragment}
  ${emailTemplateErrorFragment}
  mutation EmailTemplateUpdate($client: ID!, $id: ID!, $input: EmailTemplateInput) {
    emailTemplateUpdate(clientId: $client, id: $id, input: $input) {
      emailTemplate {
        ...EmailTemplateDetailsFragment
      }
      errors: emailTemplateErrors {
        ...EmailTemplateErrorFragment
      }
    }
  }
`;
export const useTemplateUpdateMutation = makeMutation<
  UpdateTemplate,
  UpdateTemplateVariables
>(templateUpdateMutation);

export const whatsappTemplateUpdateMutation = gql `
  mutation WhatsappTemplateUpdate($client: ID!, $id: ID!, $input: WhatsappTemplateInput) {
  whatsappTemplateUpdate(
    clientId: $client
    id: $id
    input: $input
  ) {
    whatsappTemplate {
      client {
        id
      }
      id
      isEnabled
      templateContent
    }
    
    whatsappTemplateErrors{
      message
    }
      
  }
}
`;
export const useWhatsappTemplateUpdateMutation = makeMutation<
  UpdateWhatsappTemplate,
  UpdateWhatsappTemplateVariables
>(whatsappTemplateUpdateMutation);


export const smsTemplateUpdateMutation = gql `
  mutation smsTemplateUpdate($client: ID!, $id: ID!, $input: SmsTemplateInput) {
  smsTemplateUpdate(clientId: $client, id: $id, input: $input)
    
   {
    smsTemplate {
       client {
        id
      }
      id
      isEnabled
      templateContent
    }
    smsTemplateErrors {
      message
    }
  }
}
`;


export const useSmsTemplateUpdateMutation = makeMutation<
  UpdateWhatsappTemplate,
  UpdateWhatsappTemplateVariables
>(smsTemplateUpdateMutation);


export const whatsappTemplateDeleteMutation = gql`
  mutation whatsappTemplateDelete($id:ID!){
  whatsappTemplateDelete(id:$id){
    whatsappTemplate{
      id
      client{
        clientName
      }
      createdAt
      isEnabled
    }

    whatsappTemplateErrors{
      message
    }
  }
}
`;
export const useWhatsappTemplateDeleteMutation = makeMutation<
WhatsappTemplateDelete,
WhatsappTemplateDeleteVariables
>(whatsappTemplateDeleteMutation);

export const smsTemplateDeleteMutation = gql`
  mutation SmsTemplateDelete ($id: ID!) {
    smsTemplateDelete(id: $id) {
      smsTemplate {
        templateType
        isEnabled
      }
      smsTemplateErrors {
        code
        field
        message
      }
    }
  }
`;

export const useSmsTemplateDeleteMutation = makeMutation<
WhatsappTemplateDelete,
WhatsappTemplateDeleteVariables
>(smsTemplateDeleteMutation);