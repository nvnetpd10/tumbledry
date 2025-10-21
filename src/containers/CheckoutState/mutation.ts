import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";
import {
  CheckoutLinesUpdate,
  CheckoutLinesUpdateVariables
} from "./types/CheckoutLinesUpdate";

import {
  CompleteCheckout,
  CompleteCheckoutVariables
} from "./types/CompleteCheckout";

import {
  createCheckoutNextVariables,
  createCheckoutNext
} from "./types/createCheckoutNext";
import {
  CheckoutLinesAdd,
  CheckoutLinesAddVariables
} from "./types/CheckoutLinesAdd";

export const checkoutLineFragment = gql`
  fragment checkoutLineFragment on CheckoutLine {
    linePrice {
      amount
    }
    pricePerArea {
      amount
    }
    pricePerPanel {
      amount
    }
    pricePerWeight {
      amount
    }
    service {
      id
      name
      serviceCode
      category {
        id
        slug
      }
      parentServices {
        id
        name
      }
    }
    sublines {
      id
      childLine {
        id
        variant {
          id
          name
          product {
            id
            garment {
              id
              name
              category {
                id
                name
              }
            }
            category {
              id
              name
              slug
            }
          }
        }
        quantity
        subQuantity
      }
      createdAt
      updatedAt
    }
    addOns {
      id
      childLine {
        id
        linePrice {
          amount
        }
        variant {
          id
          name
        }
      }
    }
    id
    quantity
    totalPrice {
      gross {
        currency
        amount
      }
      net {
        currency
        amount
      }
    }
    variant {
      id
      sku
      name
      price {
        currency
        amount
        localized
      }
      images {
        id
        alt
        url
      }
      garmentIcon {
        alt
        url
      }
      product {
        id
        name
        garment {
          id
          category {
            id
            name
          }
        }
        category {
          id
        }
      }
    }
    length {
      unit
      value
    }
    breadth {
      unit
      value
    }
    numberOfPanels
    pricePerPanel {
      currency
      amount
    }
    areaSquare
    pricePerArea {
      currency
      amount
    }
    subQuantity
    weight {
      unit
      value
    }
    pricePerWeight {
      currency
      amount
    }
    extraData {
      id
      key
      value
    }
  }
`;

export const checkoutFragment = gql`
  ${checkoutLineFragment}
  fragment checkoutFragment on Checkout {
    id
    service {
      id
      serviceType
      category {
        id
        slug
      }
    }
    shippingMethod {
      id
    }
    shippingAddress {
      id
    }
    billingAddress {
      id
    }
    availableShippingMethods {
      id
      name
    }
    email
    deliveryDate
    shippingAddress {
      cityArea
      phone
      country {
        code
        country
      }
    }
    discount {
      currency
      amount
    }
    discountName
    extraData {
      id
      key
      value
    }
    lines {
      ...checkoutLineFragment
    }
    token
    totalPrice {
      gross {
        amount
        currency
      }
      net {
        amount
      }
    }
    isExpress
    subtotalPrice {
      gross {
        amount
      }
      net {
        amount
      }
    }
    expressCharge {
      gross {
        amount
      }
      net {
        amount
      }
    }
    service {
      id
      name
      serviceCode
      category {
        id
        slug
      }
    }
    isShippingRequired
    availableShippingMethods {
      id
      name
    }
  }
`;

const checkoutLineUpdate = gql`
  ${checkoutFragment}
  mutation CheckoutLinesUpdate($checkoutId: ID!, $lines: [CheckoutLineInput]!) {
    checkoutLinesUpdate(
      checkoutId: $checkoutId
      isRecalculate: true
      lines: $lines
    ) {
      checkout {
        ...checkoutFragment
      }
      checkoutErrors {
        field
        code
        message
      }
    }
  }
`;

const checkoutLineAdd = gql`
  ${checkoutFragment}
  mutation CheckoutLinesAdd($checkoutId: ID!, $lines: [CheckoutLineInput]!) {
    checkoutLinesAdd(
      checkoutId: $checkoutId
      isRecalculate: true
      lines: $lines
    ) {
      checkout {
        ...checkoutFragment
      }
      checkoutErrors {
        field
        code
        message
      }
    }
  }
`;

const checkoutCreate = gql`
  ${checkoutFragment}
  mutation createCheckoutDash(
    $lines: [CheckoutLineInput]!
    $shippingAddress: ID!
    $billingAddress: ID!
    $serviceId: ID!
    $cartId: ID!
  ) {
    checkoutCreate(
      input: {
        lines: $lines
        shippingAddress: $shippingAddress
        billingAddress: $billingAddress
        serviceId: $serviceId
        cartId: $cartId
      }
    ) {
      checkout {
        ...checkoutFragment
      }
      checkoutErrors {
        field
        code
        message
      }
    }
  }
`;

const completeCheckout = gql`
  mutation CompleteCheckout($checkoutId: ID!) {
    checkoutComplete(checkoutId: $checkoutId) {
      order {
        id
        lines {
          totalPrice {
            gross {
              currency
              amount
            }
          }
          length {
            unit
            value
          }
          breadth {
            unit
            value
          }
          numberOfPanels
          pricePerPanel {
            currency
            amount
          }
          weight {
            unit
            value
          }
          pricePerWeight {
            currency
            amount
          }
          areaSquare
          pricePerArea {
            currency
            amount
          }
          id
          quantity
        }
        number
        userEmail
        totalBalance {
          amount
        }
      }
      checkoutErrors {
        field
        message
        code
      }
    }
  }
`;

const completeMultipleCheckout = gql`
  mutation checkoutMultipleComplete(
    $cartId: ID!
    $advanceAmount: Decimal
    $advanceAmountMethod: String
  ) {
    checkoutMultipleComplete(
      cartId: $cartId
      advanceAmount: $advanceAmount
      advanceAmountMethod: $advanceAmountMethod
    ) {
      orders {
        id
        number
        deliveryDate
        created
        status
        statusDisplay
        totalGarments
        garmentStatus

        user {
          id
          email
          firstName
          lastName
        }

        total {
          gross {
            currency
            amount
          }
        }

        totalBalance {
          amount
        }

        lines {
          id
          productName
          quantity
          deliveryDate
          quantityFulfilled
          status
          statusDisplay
          actions
          subQuantity
          readyOn
          returnedGarments(first: 1) {
            edges {
              node {
                reason
              }
            }
          }
          totalPrice {
            gross {
              currency
              amount
            }
          }
          length {
            unit
            value
          }
          breadth {
            unit
            value
          }
          numberOfPanels
          pricePerPanel {
            currency
            amount
          }
          weight {
            unit
            value
          }
          pricePerWeight {
            currency
            amount
          }
          areaSquare
          pricePerArea {
            currency
            amount
          }
        }

        pickup {
          updatedAt
          slot {
            date
          }
        }

        service {
          name
        }

        actions
      }

      checkoutErrors {
        field
        message
        code
      }
    }
  }
`;

// const billInvoice = gql`
//   mutation billInvoice($orderId: ID!) {
//     invoiceRequest(orderId: $orderId) {
//       invoice {
//         id
//         url
//       }
//       invoiceErrors {
//         field
//         message
//         code
//       }
//       order {
//         id
//         invoices {
//           id
//           message
//           url
//         }
//       }
//     }
//   }
// `;

const addExtraData = gql`
  ${checkoutLineFragment}
  mutation addExtraData(
    $checkoutLineId: ID!
    $extras: [ExtrasInput]
    $input: [CheckoutLineExtraDataInput]
  ) {
    checkoutLineAddExtraData(
      checkoutLineId: $checkoutLineId
      extras: $extras
      input: $input
    ) {
      checkoutLine {
        ...checkoutLineFragment
      }
      checkoutErrors {
        field
        message
        code
      }
    }
  }
`;

const createAddOn = gql`
  ${checkoutFragment}
  mutation addOnsLineCreate($input: AddOnLinesCreateInput) {
    addOnsLineCreate(input: $input) {
      checkout {
        ...checkoutFragment
      }
      addOnsErrors {
        field
        message
        code
      }
    }
  }
`;

const createCart = gql`
  mutation createCart($clientId: ID, $customerId: ID!) {
    cartCreate(clientId: $clientId, customerId: $customerId) {
      cart {
        id
        orderCreated
      }
      checkoutErrors {
        field
        message
        code
        variants
      }
    }
  }
`;

const deleteAddOn = gql`
  ${checkoutFragment}
  mutation addOnsLineDelete($id: ID) {
    addOnsLineDelete(id: $id) {
      checkout {
        ...checkoutFragment
      }
      addOnsErrors {
        field
        message
        code
      }
    }
  }
`;

const CheckoutUpdateData = gql`
  ${checkoutFragment}
  mutation CheckoutUpdateData(
    $checkoutId: ID!
    $input: CheckoutUpdateDataInput!
  ) {
    checkoutUpdateData(checkoutId: $checkoutId, input: $input) {
      checkout {
        ...checkoutFragment
      }
      checkoutErrors {
        code
        field
        message
      }
    }
  }
`;

const CheckoutExpressAdd = gql`
  ${checkoutFragment}
  mutation CheckoutExpressAdd($checkoutIds: [ID]!) {
    checkoutExpressAdd(checkoutIds: $checkoutIds) {
      cart {
        id
        isExpress
        checkouts {
          ...checkoutFragment
        }
      }
      checkoutErrors {
        code
        field
        message
      }
    }
  }
`;

export const CheckoutOverallExpressAdd = gql`
  ${checkoutFragment}
  mutation CheckoutExpressOverallAdd($cartId: ID!) {
    checkoutExpressOverallAdd(cartId: $cartId) {
      cart {
        id
        isExpress
        checkouts {
          ...checkoutFragment
        }
      }
      checkoutErrors {
        code
        field
        message
      }
    }
  }
`;

export const CheckoutOverallExpressRemove = gql`
  ${checkoutFragment}
  mutation CheckoutOverallExpressRemove($cartId: ID!) {
    checkoutExpressOverallRemove(cartId: $cartId) {
      cart {
        id
        isExpress
        checkouts {
          ...checkoutFragment
        }
      }
      checkoutErrors {
        code
        field
        message
      }
    }
  }
`;

const CheckoutExpressRemove = gql`
  ${checkoutFragment}
  mutation CheckoutExpressRemove($checkoutIds: [ID]!) {
    checkoutExpressRemove(checkoutIds: $checkoutIds) {
      cart {
        id
        isExpress
        checkouts {
          ...checkoutFragment
        }
      }
      checkoutErrors {
        code
        field
        message
      }
    }
  }
`;

const CheckoutSublinesUpdate = gql`
  ${checkoutFragment}
  mutation CheckoutSublinesUpdate(
    $checkoutLineId: ID!
    $replace: Boolean!
    $sublines: [CheckoutLineInput]!
  ) {
    checkoutSublinesUpdate(
      checkoutLineId: $checkoutLineId
      replace: $replace
      sublines: $sublines
    ) {
      checkout {
        ...checkoutFragment
      }
      checkoutErrors {
        field
        message
        code
        variants
      }
    }
  }
`;

export const lineImageAudioAdd = gql`
  ${checkoutLineFragment}
  mutation CheckoutLineImageAudioAdd(
    $checkoutLineId: ID!
    $input: [CheckoutImageAudioInput]
  ) {
    checkoutLineImageAudioAdd(checkoutLineId: $checkoutLineId, input: $input) {
      checkoutLine {
        ...checkoutLineFragment
      }
      checkoutErrors {
        field
        message
        code
        variants
      }
    }
  }
`;

export const lineImageAudioAddDelete = gql`
  ${checkoutLineFragment}
  mutation CheckoutLineImageAudioDelete($extraDataId: ID!) {
    checkoutLineImageAudioDelete(extraDataId: $extraDataId) {
      checkoutLine {
        ...checkoutLineFragment
      }
      checkoutErrors {
        field
        message
        code
        variants
      }
    }
  }
`;

const CheckoutCustomDiscountAdd = gql`
  ${checkoutFragment}
  mutation CheckoutCustomDiscountAdd(
    $input: [CheckoutCustomDiscountAddInput]!
  ) {
    checkoutCustomDiscountAdd(input: $input) {
      checkouts {
        ...checkoutFragment
      }
      checkoutErrors {
        field
        message
        code
        variants
      }
    }
  }
`;

const checkoutLinePriceAndDateUpdate = gql`
  ${checkoutFragment}
  mutation CheckoutLinePriceUpdate(
    $checkoutLineId: ID!
    $input: CheckoutLinesUpdateDataInput!
  ) {
    checkoutLineUpdateData(checkoutLineId: $checkoutLineId, input: $input) {
      checkout {
        ...checkoutFragment
      }
      checkoutErrors {
        field
        code
        message
      }
    }
  }
`;

export const addPackage = gql`
  mutation addPackageToCart($cartId: ID!, $packageId: ID!) {
    addPackageToCart(cartId: $cartId, packageId: $packageId) {
      packageErrors {
        field
        message
        code
      }
      packageOrders {
        id
        isVerified
      }
    }
  }
`;

export const confirmPackage = gql`
  mutation confirmPackageOnCart($cartId: ID!, $otp: String, $skipOtp: Boolean) {
    confirmPackageOnCart(otp: $otp, cartId: $cartId, skipOtp: $skipOtp) {
      packageCustomer {
        id
        balanceAmount
        package {
          id
          name
          description
          packageType
          amount
          discountPercent
          isActive
          isDeleted
          isPopular
          validity
          created
          updated
          activeCustomers
        }
      }
      packageErrors {
        code
        field
        message
      }
    }
  }
`;

export const PackageCustomerRecharge = gql`
  mutation packageCustomerAmount($customerId: ID!, $packageId: ID!) {
    packageCustomerAddAmount(customerId: $customerId, packageId: $packageId) {
      packageCustomerSubscription {
        id
      }
      packageCustomer {
        id
        balanceAmount
        package {
          id
          name
        }
      }
      packageErrors {
        field
        message
        code
      }
    }
  }
`;

export const PackageCustomerCreate = gql`
  mutation packageCustomerBuy($customerId: ID!, $packageId: ID!) {
    packageCustomerCreate(customerId: $customerId, packageId: $packageId) {
      packageCustomer {
        id
      }
      packageCustomerSubscription {
        id
      }
      packageErrors {
        field
        message
        code
      }
    }
  }
`;

export const packagePaymentCreate = gql`
  mutation packagePaymentCreate($ids: [ID!]!, $input: PaymentInputV2!) {
    paymentCreate(ids: $ids, input: $input) {
      payment {
        id
      }
      paymentErrors {
        field
        message
        code
      }
    }
  }
`;

export const packagePaymentConfirm = gql`
  mutation paymentConfirm($paymentId: ID!) {
    paymentConfirm(paymentId: $paymentId) {
      payment {
        id
      }
      packageCustomerSubscription {
        invoiceTemplate
      }
      status
      paymentErrors {
        field
        message
        code
      }
    }
  }
`;

export const addPackageToWallet = gql`
  mutation addPackageToWallet($customerId: ID!, $packageId: ID!) {
    addPackageToWallet(customerId: $customerId, packageId: $packageId) {
      confirmationNeeded
      payment {
        id
        capturedAmount {
          amount
        }
      }
      packageErrors {
        field
        message
        code
      }
    }
  }
`;

export const useCheckoutLinePriceAndDateUpdate = makeMutation<any, any>(
  checkoutLinePriceAndDateUpdate
);

export const useUpdateCart = makeMutation<
  CheckoutLinesUpdate,
  CheckoutLinesUpdateVariables
>(checkoutLineUpdate);

export const useCheckoutLineAdd = makeMutation<
  CheckoutLinesAdd,
  CheckoutLinesAddVariables
>(checkoutLineAdd);

export const useCompleteCheckout = makeMutation<
  CompleteCheckout,
  CompleteCheckoutVariables
>(completeCheckout);

export const useCompleteMultipleCheckout = makeMutation<any, any>(
  completeMultipleCheckout
);

// export const useBillInvoice = makeMutation<any, any>(billInvoice);

// export const usePaymentMethodCreate = makeMutation<
//   paymentMethodCreate,
//   paymentMethodCreateVariables
// >(paymentMethodCreateMutation);

// export const useCheckoutPaymentMethodUpdate = makeMutation<
//   checkoutPaymentMethodUpdate,
//   checkoutPaymentMethodUpdateVariables
// >(checkoutPaymentMethod);

// export const useCheckoutShippingMethod = makeMutation<
//   UpdateCheckoutShippingMethod,
//   UpdateCheckoutShippingMethodVariables
// >(checkoutShippingMethodNext);

export const useCreateCheckout = makeMutation<
  createCheckoutNext,
  createCheckoutNextVariables
>(checkoutCreate);

export const useUpdateCheckoutData = makeMutation<any, any>(CheckoutUpdateData);

export const useAddExtraData = makeMutation<any, any>(addExtraData);

export const useCreateAddOn = makeMutation<any, any>(createAddOn);

export const useDeleteAddOn = makeMutation<any, any>(deleteAddOn);
export const useImageAudioAdd = makeMutation<any, any>(lineImageAudioAdd);
export const useImageAudioDelete = makeMutation<any, any>(
  lineImageAudioAddDelete
);

export const useUpdateSublines = makeMutation<any, any>(CheckoutSublinesUpdate);
export const useCheckoutExpressAdd = makeMutation<any, any>(CheckoutExpressAdd);
export const useCheckoutExpressRemove = makeMutation<any, any>(
  CheckoutExpressRemove
);
export const useCheckoutOverallExpressAdd = makeMutation<any, any>(
  CheckoutOverallExpressAdd
);
export const useCheckoutOverallExpressRemove = makeMutation<any, any>(
  CheckoutOverallExpressRemove
);
export const useCheckoutCustomDiscountAdd = makeMutation<any, any>(
  CheckoutCustomDiscountAdd
);

export const useCreateCart = makeMutation<any, any>(createCart);

export const useAddPackageToCheckout = makeMutation<any, any>(addPackage);
export const useConfirmPackageOnOrder = makeMutation<any, any>(confirmPackage);
export const usePackageCustomerRecharge = makeMutation<any, any>(
  PackageCustomerRecharge
);

export const useAddPackageToWallet = makeMutation<any, any>(addPackageToWallet);

export const usePackageCustomerBuy = makeMutation<any, any>(
  PackageCustomerCreate
);

export const usePackagePaymentCreate = makeMutation<any, any>(
  packagePaymentCreate
);

export const usePackagePaymentConfirm = makeMutation<any, any>(
  packagePaymentConfirm
);
