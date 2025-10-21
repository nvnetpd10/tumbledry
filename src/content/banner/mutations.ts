import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

export const bannerUpdateMutation = gql`
  mutation BannerUpdate($id: ID!, $input: BannerInput!) {
    bannerUpdate(id: $id, input: $input) {
      banner {
        id
        name
        text
        link
        imageUrl
        imageMobileUrl
      }
      bannerErrors {
        field
        message
        code
      }
      errors {
        field
        message
      }
    }
  }
`;

export const useBannerUpdateMutation = makeMutation(bannerUpdateMutation);

export const bannerDeleteMutation = gql`
  mutation DeleteBanner($id: ID) {
    bannerDelete(id: $id) {
      ok
      bannerErrors {
        field
        message
        code
      }
      errors {
        field
        message
      }
    }
  }
`;
export const useBannerDeleteMutation = makeMutation(bannerDeleteMutation);
