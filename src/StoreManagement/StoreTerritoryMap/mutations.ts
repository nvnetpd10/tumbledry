import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

const createStoreTerritory = gql`
  mutation CREATSTORETERRITORY($storeId: ID!) {
    createStoreTerritory(input: { storeId: $storeId }) {
      territory {
        id
        name
      }
      territoryErrors {
        field
        message
        code
      }
    }
  }
`;

const deleteTerritory = gql`
  mutation DELETETERRITORY($id: ID!) {
    deleteTerritory(id: $id) {
      territory {
        id
        name
      }
      territoryErrors {
        message
      }
    }
  }
`;

const updateStoreTerritory = gql`
  mutation UPDATESTORETERRITORY($id: ID!, $input: TerritoryCreateInput) {
    updateStoreTerritory(id: $id, input: $input) {
      territory {
        id
        name
      }
      territoryErrors {
        field
        message
        code
      }
    }
  }
`;

const createDraftStoreTerritory = gql`
  mutation CREATDRAFTSTORETERRITORY($storeId: ID!) {
    createDraftStoreTerritory(input: { storeId: $storeId }) {
      territory {
        id
        name
        polygons(first: 100) {
          edges {
            node {
              id
              name
              description
              territory {
                id
              }
              store {
                id
                clientCode
                clientName
                territoryId
                storeAddress {
                  id
                  streetAddress1
                  streetAddress2
                  city
                  cityArea
                  postalCode
                  countryArea
                  companyName
                }
              }
              coordinates {
                lat
                lng
              }
            }
          }
        }
      }
      territoryErrors {
        field
        message
        code
      }
    }
  }
`;

const unassignCustomerTerritory = gql`
  mutation UNASSIGNCUSTOMERTERRITORY($customerIds: [ID]) {
    unassignCustomerTerritory(customerIds: $customerIds) {
      customers {
        id
        email
      }
    }
  }
`;
const assignCustomerToTerritory = gql`
  mutation ASSIGNCUSTOMERTOTERRITORY($customerIds: [ID], $territoryId: ID) {
    assignCustomerToTerritory(
      customerIds: $customerIds
      territoryId: $territoryId
    ) {
      territory {
        id
        status
        name
      }
      territoryErrors {
        field
        message
        code
      }
    }
  }
`;

const addPolygon = gql`
  mutation ADDPOLYGON(
    $coordinates: [CoordinatesInput]!
    $description: String
    $name: String
    $territoryId: ID!
    $execute: Boolean
  ) {
    addPolygon(
      coordinates: $coordinates
      description: $description
      name: $name
      territoryId: $territoryId
      execute: $execute
    ) {
      assignedCount {
        users {
          extraData {
            id
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      overlap
      overlappingStores
      unassignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      migrationSummary {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      polygon {
        id
        territory {
          id
        }
      }
      polygonErrors {
        field
        message
        code
      }
    }
  }
`;
const editPolygon = gql`
  mutation EDITPOLYGON(
    $coordinates: [CoordinatesInput]!
    $description: String
    $name: String
    $polygonId: ID!
    $execute: Boolean
  ) {
    editPolygon(
      coordinates: $coordinates
      description: $description
      name: $name
      polygonId: $polygonId
      execute: $execute
    ) {
      assignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      overlap
      overlappingStores
      unassignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      migrationSummary {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      migrationSummaryToOtherStores {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      polygon {
        id
        territory {
          id
        }
      }
      polygonErrors {
        field
        message
        code
      }
    }
  }
`;
const deletePolygon = gql`
  mutation DELETEPOLYGON($polygonId: ID!, $execute: Boolean) {
    deletePolygon(polygonId: $polygonId, execute: $execute) {
      success
      unassignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      assignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      migrationSummary {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      polygonErrors {
        field
        message
        code
      }
    }
  }
`;

const assignPolygonToTerritory = gql`
  mutation ASSIGNPOLYGONTOTERRITORY(
    $polygonId: ID!
    $territoryId: ID!
    $execute: Boolean
  ) {
    assignPolygonToTerritory(
      polygonId: $polygonId
      territoryId: $territoryId
      execute: $execute
    ) {
      polygon {
        id
      }
      assignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      unassignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      polygonErrors {
        field
        message
        code
      }
    }
  }
`;

const exportCustomer = gql`
  mutation EXPORTCUSTOMERS($Ids: [ID!]) {
    exportCustomer(
      input: {
        scope: IDS
        fileType: CSV
        exportInfo: {
          fields: [
            FIRST_NAME
            LAST_NAME
            EMAIL
            DATE_JOINED
            IS_STAFF
            IS_ACTIVE
            PHONE
            STREET_ADDRESS_1
            STREET_ADDRESS_2
            CITY
            STATE
            POSTAL_CODE
            COUNTRY
          ]
        }
        ids: $Ids
      }
    ) {
      exportFile {
        id
        status
      }
      exportErrors {
        field
        message
        code
      }
    }
  }
`;

const exportMigratedCustomer = gql`
  mutation EXPORTMIGRATEDCUSTOMER($input: ExportMigratedCustomersInput!) {
    exportMigratedCustomer(input: $input) {
      exportFile {
        id
        status
      }
      exportErrors {
        field
        message
        code
      }
    }
  }
`;

const dividePolygon = gql`
  mutation DIVIDEANDMERGEPOLYGONS(
    $execute: Boolean!
    $polygonId: ID!
    $territoryId: ID!
    $newPolygons: [PolygonInput]!
  ) {
    divideAndMergePolygons(
      execute: $execute
      polygonId: $polygonId
      territoryId: $territoryId
      newPolygons: $newPolygons
    ) {
      assignedCount {
        users {
          extraData {
            id
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      unassignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      migrationSummary {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      migrationSummaryToOtherStores {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      overlap
      overlappingStores
      territoryErrors {
        message
        code
      }
    }
  }
`;

const approveDraftTerritory = gql`
  mutation APPROVEDRAFTTERRITORY($territoryId: ID!, $execute: Boolean) {
    approveDraftTerritory(execute: $execute, territoryId: $territoryId) {
      assignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      overlap
      overlappingStores
      unassignedCount {
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
        count
      }
      migrationSummary {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      migrationSummaryToOtherStores {
        storeCode
        store {
          clientCode
          clientName
          id
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
        count
        users {
          extraData {
            key
            value
          }
          id
          firstName
          lastName
          phone
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
          client {
            storeAddress {
              id
              streetAddress1
              streetAddress2
              companyName
              cityArea
              city
              countryArea
              postalCode
            }
            id
            clientName
            clientCode
          }
        }
      }
      territoryErrors {
        message
      }
    }
  }
`;

export const useExportMigratedCustomer = makeMutation(exportMigratedCustomer);
export const useExportCustomer = makeMutation(exportCustomer);
export const useCreateStoreTerritory = makeMutation(createStoreTerritory);
export const useCreateDraftStoreTerritory = makeMutation(
  createDraftStoreTerritory
);

export const useAddPolygon = makeMutation(addPolygon);
export const useEditPolygon = makeMutation(editPolygon);
export const useDeletePolygon = makeMutation(deletePolygon);
export const useAssignCustomerToTerritory = makeMutation(
  assignCustomerToTerritory
);
export const useUnassignCustomerTerritory = makeMutation(
  unassignCustomerTerritory
);
export const useAssignPolygonToTerritory = makeMutation(
  assignPolygonToTerritory
);
export const useDeleteTerritory = makeMutation(deleteTerritory);
export const useDividePolygon = makeMutation(dividePolygon);

export const useUpdateStoreTerritory = makeMutation(updateStoreTerritory);
export const useApproveDraftTerritory = makeMutation(approveDraftTerritory);
