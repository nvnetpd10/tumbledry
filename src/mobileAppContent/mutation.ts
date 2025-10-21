import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";

const hostingFile = gql`
  mutation hostingFile($image: Upload) {
    createHostingFile(input: { name: "tbd", image: $image }) {
      errors {
        field
        message
      }
      hosting {
        id
        created
        name
        image
        imageUrl
        fileUrl
      }
    }
  }
`;

export const usehostingFile = makeMutation<any, any>(hostingFile);

const cmsUpdate = gql`
  mutation cmsupdate($id: ID!, $input: CmsBlockInput) {
    updateCmsBlock(id: $id, input: $input) {
      cmsBlock {
        group
        id
        name
        description
        isActive
        cmsContent(first: 10) {
          edges {
            node {
              id
              cms {
                name
              }
              key
              type
              value
            }
          }
        }
        cmsStores(first: 5) {
          edges {
            node {
              id
              store {
                clientName
                clientCode
              }
            }
          }
        }
      }
      cmsBlockErrors {
        message
      }
    }
  }
`;

export const usecmsUpdate = makeMutation<any, any>(cmsUpdate);
