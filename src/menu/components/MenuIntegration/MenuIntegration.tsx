import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import makeStyles from "@material-ui/core/styles/makeStyles";
import CardMenu from "@saleor/components/CardMenu";
import ColumnPicker, {
  ColumnPickerChoice
} from "@saleor/components/ColumnPicker";
import {
  GridAttributes_availableInGrid_edges_node,
  GridAttributes_grid_edges_node
} from "@saleor/products/types/GridAttributes";

import productReviewsAll from "@saleor/menu/queries";
import gql from "graphql-tag";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";











// import { useMutation } from "@apollo/react-hooks";
// import { Button, Card, CardActions, CardContent } from "@material-ui/core";
// import CardTitle from "@saleor/components/CardTitle";
// import ReviewItem from "@saleor/products/components/ProductReviews/ReviewItem";
// import { useProductReviewsQuery } from "@saleor/products/queries";
// import gql from "graphql-tag";
// import React from "react";
// import { FormattedMessage } from "react-intl";

// // import ReviewItem from "./ReviewItem";

// export interface ProductReviewsProps {
//   productId: string;
// }

// const ProductReviews: React.FC<ProductReviewsProps> = ({ productId }) => {
//   const { data, refetch } = useProductReviewsQuery({
//     variables: {
//       product: productId
//     }
//   });

//   const editReviewMutation = gql`
//     mutation ProductReviewEdit($id: ID!, $input: ProductReviewInput) {
//       productReviewEdit(id: $id, input: $input) {
//         productReview {
//           id
//         }
//         errors {
//           message
//         }
//       }
//     }
//   `;
//   const deleteReviewMutation = gql`
//     mutation ProductReviewDelete($id: ID!) {
//       productReviewDelete(id: $id) {
//         errors {
//           message
//         }
//       }
//     }
//   `;
//   const updateAdminReplyMutation = gql`
//     mutation ProductReviewUpdateReply($id: ID!, $reply: String!) {
//       productReviewUpdateReply(id: $id, reply: $reply) {
//         productReview {
//           id
//         }
//         errors {
//           message
//         }
//       }
//     }
//   `;
//   const [updateAdminReply] = useMutation(updateAdminReplyMutation);

//   const [editReview] = useMutation(editReviewMutation);
//   const [deleteReview] = useMutation(deleteReviewMutation);
//   const [viewAll, setViewAll] = React.useState(false);

//   if (data && data.productReviews) {
//     data.productReviews.edges.sort((a, b) => {
//       if (
//         new Date(a?.node?.created).getTime() -
//           new Date(b?.node?.created).getTime() >
//         0
//       ) {
//         return -1;
//       }
//       return 1;
//     });
//   }

//   return (
//     <Card>
//       <CardTitle title="Reviews" />
//       <CardContent>
//         {data &&
//           data.productReviews?.edges
//             ?.filter((item, index) => {
//               if (viewAll) {
//                 return item;
//               }
//               return index < 2;
//             })
//             .map(edge => (
//               <ReviewItem
//                 reviewNode={edge.node}
//                 editReview={editReview}
//                 updateAdminReply={updateAdminReply}
//                 deleteReview={deleteReview}
//                 refetch={refetch}
//                 key={edge.node.id}
//               />
//             ))}
//         <CardActions>
//           <Button
//             color="primary"
//             data-test="addField"
//             onClick={() => setViewAll(!viewAll)}
//           >
//             {viewAll ? (
//               <FormattedMessage
//                 defaultMessage="View Less"
//                 description="view less review,button"
//               />
//             ) : (
//               <FormattedMessage
//                 defaultMessage="View All"
//                 description="view all review,button"
//               />
//             )}
//           </Button>
//         </CardActions>
//       </CardContent>
//     </Card>
//   );
// };

// ProductReviews.displayName = "ProductReviews";
// export default ProductReviews;

// import React from "react";
// import { sectionNames } from "@saleor/intl";
// import Button from "@material-ui/core/Button";
// import { FormattedMessage } from "react-intl";

// import PageHeader from "@saleor/components/PageHeader";
// import { useIntl } from "react-intl";
// import { Card, Typography } from "@material-ui/core";
// import Container from "@saleor/components/Container";

// // import chainIcon from "./assets/chain.png";
// import { useShopMeta } from "@saleor/shopMeta/queries";
// import { getMetaDataValue } from "@saleor/misc";

// function MenuIntegration() {
//   const intl = useIntl();
//   const headingTitle = {
//     fontSize: "1rem",
//     padding: "10px",

//     fontWeight: "bold",
//     textDecoration: "none"
//   };
//   const heading = {
//     fontSize: "1rem",
//     padding: "10px"
//   };

//   const secondaryCard = {
//     margin: "10px"
//   };
//   const { data } = useShopMeta({
//     displayLoader: true
//   });

//   let metaData: any = data?.shopmeta?.edges[0]?.node?.metadata;

//   const result =
//     getMetaDataValue(metaData, "bookmark") &&
//     JSON.parse(getMetaDataValue(metaData, "bookmark"));

//   return (
//     <div>
//       <Container>
//         <PageHeader title={intl.formatMessage(sectionNames.menu)}></PageHeader>

//         <Card>
//           <Typography
//             style={{
//               textAlign: "center",
//               justifyContent: "center",
//               color: "#3D3D3D",
//               fontSize: "1.5rem",
//               padding: "10px"
//             }}
//           >
//             Important Links
//           </Typography>

//           <br />
//           {result &&
//             result?.map((item, index) => {
//               return (
//                 <>
//                   <Card key={index} style={secondaryCard}>
//                     <a
//                       style={{ textDecoration: "none" }}
//                       href={item?.link}
//                       target="_blank"
//                     >
//                       <Typography style={headingTitle}>
//                         {item?.title}
//                       </Typography>
//                     </a>

//                     <br />
//                     <a href={item?.link} target="_blank">
//                       <Button
//                         color="primary"
//                         data-test="addField"
//                         style={{ float: "right" }}
//                       >
//                         <FormattedMessage
//                           defaultMessage="Link"
//                           description="Important Link,button"
//                         />
//                       </Button>
//                     </a>
//                     <br />
//                     <Typography style={heading}>{item?.description}</Typography>
//                   </Card>
//                 </>
//               );
//             })}
//         </Card>
//       </Container>
//     </div>
//   );
// }

// export default MenuIntegration;
