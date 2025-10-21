import { useMutation } from "@apollo/react-hooks";
import {
  Avatar,
  Button,
  Container,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import EditIcon from "@material-ui/icons/Edit";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
import PageHeader from "@saleor/components/PageHeader";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import useNotifier from "@saleor/hooks/useNotifier";
import useTheme from "@saleor/hooks/useTheme";
import gql from "graphql-tag";
import React from "react";
import { FormattedMessage } from "react-intl";
import { useHistory } from "react-router";

import { editBannerMutation, TypedBannersQuery } from "./queries";

function Content() {
  const history = useHistory();
  const notify = useNotifier();
  // const onAdd = () => {
  //   history.push("/content/banners/add");
  // };
  const { isDark } = useTheme();
  const deleteBannerMutation = gql`
    mutation bannerdelete($id: ID!) {
      bannerDelete(id: $id) {
        ok
      }
    }
  `;
  // @ts-ignore
  const [bannerDelete, { data }] = useMutation(deleteBannerMutation);
  const [editBanner] = useMutation(editBannerMutation);
  const deleteBanner = (id, refetch) => {
    bannerDelete({
      variables: {
        id
      }
    })
      // @ts-ignore
      .then(res => {
        // @ts-ignore
        notify({
          status: "success",
          text: "Banner deleted successfully"
        });
        refetch();
      })
      // @ts-ignore
      .catch(err => {
        // @ts-ignore
        notify({
          status: "error",
          text: "Something went wrong. Please try again"
        });
      });
  };

  const handleEdit = banner => {
    history.push(`banners/edit`, {
      banner
    });
  };

  const handleEnableChange = (e, banner, refetch) => {
    editBanner({
      variables: {
        id: banner?.id,
        input: {
          isEnabled: e.target.value,
          link: banner.link,
          name: banner.name,
          position: banner.position,
          text: banner.text,
          type: banner?.type?.substring(banner?.type?.indexOf("_") + 1)
        }
      }
    })
      .then(() => {
        refetch();
      })
      .catch(() => {
        notify({
          status: "error",
          text: "Something went wrong! Please try again."
        });
      });
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%"
      }}
    >
      <TypedBannersQuery displayLoader>
        {({ data, refetch }) => {
          if (!data) {
            return <p></p>;
          } else {
            return (
              <Container>
                <PageHeader title={"Banners"}>
                  <Button onClick={onAdd} variant="contained" color="primary">
                    <FormattedMessage
                      defaultMessage="Add Banner"
                      description="banner"
                    />
                  </Button>
                </PageHeader>
                <div
                  style={{
                    background: isDark ? "#2E2F31" : "white",
                    borderRadius: 5
                  }}
                >
                  <ResponsiveTable>
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Link</TableCell>
                        <TableCell>Position</TableCell>
                        <TableCell>Image</TableCell>
                        <TableCell>Image mobile</TableCell>
                        <TableCell>Enabled</TableCell>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {/* @ts-ignore */}
                      {data?.banners?.edges?.map(edge => {
                        const {
                          node: {
                            id,
                            link,
                            name,
                            position,
                            imageUrl,
                            imageMobileUrl,
                            isEnabled
                          }
                        } = edge;
                        return (
                          <TableRow key={id}>
                            <TableCell>{name}</TableCell>
                            <TableCell>{link}</TableCell>
                            <TableCell>{position}</TableCell>
                            <TableCell>
                              <div>
                                <Avatar src={imageUrl} variant="rounded" />
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <Avatar
                                  src={imageMobileUrl}
                                  variant="rounded"
                                />
                              </div>
                            </TableCell>
                            <TableCell>
                              <ControlledCheckbox
                                name="enabled"
                                checked={isEnabled}
                                onChange={e =>
                                  handleEnableChange(e, edge.node, refetch)
                                }
                              />
                            </TableCell>
                            <TableCell>
                              <div>
                                <EditIcon
                                  style={{
                                    cursor: "pointer"
                                  }}
                                  onClick={() => {
                                    handleEdit(edge?.node);
                                  }}
                                />
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <DeleteIcon
                                  style={{
                                    cursor: "pointer"
                                  }}
                                  onClick={() => {
                                    deleteBanner(id, refetch);
                                  }}
                                />
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </ResponsiveTable>
                </div>
              </Container>
            );
          }
        }}
      </TypedBannersQuery>
    </div>
  );
}

export default Content;
