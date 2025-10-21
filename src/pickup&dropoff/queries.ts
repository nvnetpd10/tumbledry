import { customerFragment } from "@saleor/fragments/customers";
import gql from "graphql-tag";

import makeQuery from "../hooks/makeQuery";
import { dropOffList, dropOffListVariables } from "./types/dropoffList";
import { pickupsList, pickupsListVariables } from "./types/pickupsList";
import { runners, runnersVariables } from "./types/runners";
import {
  ListCustomers,
  ListCustomersVariables
} from "./views/types/ListCustomers";

const AdditionalNotesFragment = gql`
  fragment additionalNotesFragment on PickUpTypeCountableEdge {
    node {
      additionalNotes(first: 1) {
        edges {
          node {
            id
            note
          }
          cursor
        }
      }
    }
  }
`;

export const OrderListFragment = gql`
  fragment orderListFragment on OrderCountableConnection {
    pageInfo {
      endCursor
      hasNextPage
      hasPreviousPage
      startCursor
    }
    edges {
      node {
        id
        created
        invoiceTemplate
        invoices {
          id
          url
          rawInvoice
        }
      }
      cursor
    }
    totalCount
  }
`;

export const PickupListFragment = gql`
  fragment pickupfragment on PickUpType {
    id
    createdOn
    updatedAt
    actionables
    cancelReason
    source
    orders(first: 1) {
      edges {
        node {
          id
          shippingAddress {
            streetAddress1
            streetAddress2
            postalCode
          }
        }
      }
    }
    runner {
      id
      lastLogin
      email
      firstName
      lastName
      isStaff
      isActive
      note
      dateJoined
      staffType
      phone
      checkout {
        user {
          id
          firstName
          lastName
          addresses {
            id
            streetAddress1
            city
          }
        }
      }
      averageOrderValueByUser
      loyaltyTier
      walletBalance
      createdOn
      source
    }
    status
    isExpress
    customer {
      id
      lastLogin
      email
      firstName
      lastName
      isStaff
      isActive
      phone
      customerType
      defaultShippingAddress {
        id
        streetAddress1
        streetAddress2
        city
        cityArea
        postalCode
      }
    }
    slot {
      id
      created
      updated
      isActive
      date
      startTime
      endTime
    }
  }
`;

export const pickupsListQuery = gql`
  ${PickupListFragment}
  ${AdditionalNotesFragment}

  query pickupsList(
    $filter: PickupFilterInput
    $sortBy: PickupSorter
    $first: Int
    $after: String
    $before: String
  ) {
    pickUps(
      filter: $filter
      first: $first
      after: $after
      before: $before
      sortBy: $sortBy
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          ...pickupfragment
          #         orders(first: 10) {
          #          ...orderListFragment
          #         }
        }
        ...additionalNotesFragment
        cursor
      }
      totalCount
    }
  }
`;

export const deliverySchedules = gql`
  query deliverySchedule($storeId: ID) {
    deliverySchedulesByPolygon(storeId: $storeId) {
      deliveryDate
      deliveryDay
      slots {
        startTime
        endTime
      }
    }
  }
`;

export const allCount = gql`
  query allCounts($client: ID) {
    allCounts(client: $client) {
      totalCount
      unassignedCount
      assignedCount
      cancelledCount
    }
  }
`;

export const pickupCounts = gql`
  query PICKUPCOUNTS($client: ID) {
    pickUpCounts(client: $client) {
      totalCount
      unassignedCount
      billGeneratedCount
      cancelledCount
      assignedCount
    }
  }
`;
export const dropOffCounts = gql`
  query dropOffCounts($client: ID) {
    dropOffCounts(client: $client) {
      totalRecieved
      unassignedCount
      assignedCount
      deliveredCount
      pendingDeliveryCount
    }
  }
`;

export const customerList = gql`
  ${customerFragment}
  query ListCustomers(
    $after: String
    $before: String
    $first: Int
    $last: Int
    $filter: CustomerFilterInput
    $sort: UserSortingInput
  ) {
    customers(
      after: $after
      before: $before
      first: $first
      last: $last
      filter: $filter
      sortBy: $sort
    ) {
      edges {
        node {
          ...CustomerFragment
        }
      }
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
      totalCount
    }
  }
`;

export const useDeliveryScheduleSlots = makeQuery<any, any>(deliverySchedules);

export const useAllCounts = makeQuery<any, any>(allCount);
export const usePickUpCounts = makeQuery<any, any>(pickupCounts);
export const useDropOffCounts = makeQuery<any, any>(dropOffCounts);

export const usePickupsList = makeQuery<pickupsList, pickupsListVariables>(
  pickupsListQuery
);

export const userCustomerList = makeQuery<
  ListCustomers,
  ListCustomersVariables
>(customerList);

const AdditionalNotesDropoffFragment = gql`
  fragment additionalNotesDropoffFragment on DropOffTypeCountableEdge {
    node {
      additionalNotes(first: 1) {
        edges {
          node {
            id
            note
          }
          cursor
        }
      }
    }
  }
`;

const DropOffListFragment = gql`
  fragment dropoffFragment on DropOffTypeCountableEdge {
    node {
      id
      dropOffDate
      status
      runner {
        id
        firstName
        lastName
      }
      actionables
      order {
        id
        status
        statusDisplay
        billingAddress {
          postalCode
        }
        shippingAddress {
          id
          firstName
          lastName
          streetAddress1
          streetAddress2
          city
          cityArea
          postalCode
          country {
            code
            country
          }
          countryArea
        }
        user {
          id
          email
          phone
          firstName
          lastName
        }
      }
    }
  }
`;

const dropOffListQuery = gql`
  ${DropOffListFragment}
  ${AdditionalNotesDropoffFragment}
  query dropOffList(
    $filter: DropOffFilterInput
    $first: Int
    $after: String
    $before: String
    $sortBy: DropoffSorter
  ) {
    dropOffs(
      filter: $filter
      first: $first
      after: $after
      before: $before
      sortBy: $sortBy
    ) {
      totalCount
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        ...dropoffFragment
        ...additionalNotesDropoffFragment
        cursor
      }
    }
  }
`;

export const useDropOffList = makeQuery<dropOffList, dropOffListVariables>(
  dropOffListQuery
);

const pickupDetails = gql`
  query pickupDetails($userId: ID!) {
    pickUp(userId: $userId) {
      id
      createdOn
      slot {
        id
        date
        startTime
        endTime
      }
      isExpress
      customer {
        id
        firstName
        lastName
      }
      additionalNotes(first: 1) {
        edges {
          node {
            id
            note
          }
        }
      }
    }
  }
`;

export const usePickupDetails = makeQuery(pickupDetails);

const pickupfrequency = gql`
  query pickupfrequency($customerId: ID!) {
    pickUpFrequency(customerId: $customerId) {
      id
      frequencyType
      daysOfWeek
      startDate
      endDate
      status
    }
  }
`;
export const usePickupFrequency = makeQuery(pickupfrequency);

export const ordersList = gql`
  query allPickupsOrders(
    $first: Int!
    $after: String
    $filter: OrderFilterInput
    $sortBy: OrderSortingInput
  ) {
    allPickupsOrders(
      first: $first
      after: $after
      filter: $filter
      sortBy: $sortBy
    ) {
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
      totalCount
      edges {
        cursor
        node {
          id
          created
          pickup {
            id
            remarks
            createdOn
            cancelReason
            status
            source
            slot {
              date
            }
          }
          dropOffs {
            id
            dropOffDate
            status
            runner {
              id
              firstName
              lastName
            }
            actionables
            order {
              id
              status
              statusDisplay
              user {
                id
                email
                phone
                firstName
                lastName
                defaultShippingAddress {
                  id
                  firstName
                  lastName
                  streetAddress1
                  streetAddress2
                  city
                  cityArea
                  postalCode
                  country {
                    code
                    country
                  }
                  countryArea
                }
              }
            }
          }
          number
          isExpress
          deliveryDate
          user {
            id
            email
            firstName
            lastName
            customerType
            phone
            defaultShippingAddress {
              id
              streetAddress1
              streetAddress2
              city
              cityArea
              postalCode
            }
          }
          total {
            gross {
              currency
              amount
            }
          }
          status
          statusDisplay
          lines {
            id
            productName
            quantity
            deliveryDate
            quantityFulfilled
            client {
              clientName
            }
          }
          service {
            name
          }
        }
      }
    }
  }
`;

export const useAllPickupDropOffList = makeQuery<any, any>(ordersList);

const cmsBlocksData = gql`
  query cmsBlocksData($first: Int, $filter: CmsBlockFilterInput) {
    cmsBlocks(first: $first, filter: $filter) {
      edges {
        node {
          cmsContent(first: $first) {
            edges {
              node {
                id
                key
                value
              }
            }
          }
        }
      }
    }
  }
`;

export const useCmsBlockData = makeQuery(cmsBlocksData);

const runnersData = gql`
  query runners($storeId: ID!, $gte: Date, $lte: Date) {
    runners(storeId: $storeId) {
      errors
      userId
      runnerId
      fullName
      phone
      email
      soldPackage {
        lastMonth
        lastMonthTillDate
      }
      productivity(date: { gte: $gte, lte: $lte }) {
        pickupSummary {
          assigned
          completed
          ongoing
          productivityPercentage
        }
        dropoffSummary {
          assigned
          completed
          ongoing
          productivityPercentage
        }
      }
      paymentDetails {
        totalPayment
        capturePayment
      }
      address {
        streetAddress1
        cityArea
        postalCode
        __typename
      }
      joinedAt
      __typename
    }
  }
`;

export const useRunnersData = makeQuery(runnersData);
