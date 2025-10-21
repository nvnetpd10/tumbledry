import placeholderImg from "@assets/images/placeholder255x255.png";

import { useLocation } from "react-router-dom";
import TablePagination from "@saleor/components/TablePagination";
import {
  Button,
  Card,
  CardContent,
  Container,
  IconButton,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableRow
} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { ListActions, ListProps, ListViews } from "@saleor/types";
import AssignmentIcon from "@material-ui/icons/Assignment";
import CardTitle from "@saleor/components/CardTitle";
import ImageTile from "@saleor/components/ImageTile";
import ImageUpload from "@saleor/components/ImageUpload";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import useNotifier from "@saleor/hooks/useNotifier";
import { commonMessages } from "@saleor/intl";
import { maybe, renderCollection } from "@saleor/misc";
import createMultiFileUploadHandler from "@saleor/utils/handlers/multiFileUploadHandler";
import React, { useState, useEffect } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { useCreateFileHostingMutation } from "./mutations";
import { useFileListingQuery } from "../queries";
import { FileListingVariables } from "../types/FileListing";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import {
  DEFAULT_INITIAL_PAGINATION_DATA,
  FileListColumns
} from "@saleor/config";
import useNavigator from "@saleor/hooks/useNavigator";
import { fileListUrl, FileListUrlQueryParams } from "../url";
import useListSettings from "@saleor/hooks/useListSettings";

const useStyles = makeStyles(
  theme => ({
    card: {
      marginTop: theme.spacing(2),
      [theme.breakpoints.down("sm")]: {
        marginTop: 0
      }
    },
    fileField: {
      display: "none"
    },
    icon: {
      color: "rgba(255, 255, 255, 0.54)"
    },
    image: {
      height: "100%",
      objectFit: "contain",
      userSelect: "none",
      width: "100%"
    },
    imageContainer: {
      "&:hover, &.dragged": {
        "& $imageOverlay": {
          display: "block"
        }
      },
      background: "#ffffff",
      border: "1px solid #eaeaea",
      borderRadius: theme.spacing(),
      height: 140,
      margin: "auto",
      overflow: "hidden",
      padding: theme.spacing(2),
      position: "relative",
      width: 140
    },
    imageGridContainer: {
      position: "relative"
    },
    imageOverlay: {
      background: "rgba(0, 0, 0, 0.6)",
      cursor: "move",
      display: "none",
      height: 140,
      left: 0,
      padding: theme.spacing(2),
      position: "absolute",
      top: 0,
      width: 140
    },
    table: {
      tableLayout: "fixed"
    },
    tableContainer: {
      overflowX: "scroll"
    },
    imageOverlayToolbar: {
      alignContent: "flex-end",
      display: "flex",
      position: "relative",
      right: -theme.spacing(3),
      top: -theme.spacing(2)
    },
    imageUpload: {
      height: "100%",
      left: 0,
      outline: 0,
      position: "absolute",
      top: 0,
      width: "100%"
    },
    imageUploadActive: {
      zIndex: 1
    },
    imageUploadIconActive: {
      display: "block"
    },
    root: {
      display: "grid",
      gridColumnGap: theme.spacing(2),
      gridRowGap: theme.spacing(2),
      gridTemplateColumns: "repeat(4, 1fr)",
      [theme.breakpoints.down("sm")]: {
        gridTemplateColumns: "repeat(3, 1fr)"
      },
      [theme.breakpoints.down("xs")]: {
        gridTemplateColumns: "repeat(2, 1fr)"
      }
    },
    rootDragActive: {
      opacity: 0.2
    }
  }),
  { name: "ProductImages" }
);

const numberOfColumns = 2;
interface FileUploadProps extends ListProps, ListActions {
  onChange: Function;
  params: FileListUrlQueryParams;
}
const FileUpload: React.FC<FileUploadProps> = (props, { params }) => {
  const { onChange } = props;
  const [, setImagesToUpload] = React.useState<any[]>([]);
  const classes = useStyles({});
  const intl = useIntl();
  const search = useLocation().search;
  const after = new URLSearchParams(search).get("after");
  const before = new URLSearchParams(search).get("before");

  const upload = React.useRef(null);
  const [images, setImages] = useState([]);
  const [initialState, setInitialState] = useState({ after: "", before: "" });

  const [uploadingImg, setUploadingImg] = useState("");
  const navigate = useNavigator();

  const notify = useNotifier();

  const paginate = usePaginator();

  const { updateListSettings, settings } = useListSettings<FileListColumns>(
    ListViews.FILE_LIST
  );

  const paginationState = createPaginationState(
    settings?.rowNumber,
    initialState
  );

  const queryVariables = React.useMemo<FileListingVariables>(
    () => ({
      ...paginationState
    }),
    [initialState, settings?.rowNumber]
  );

  const { data, loading, refetch } = useFileListingQuery({
    displayLoader: true,
    variables: queryVariables
  });

  useEffect(() => {
    setInitialState({ after: after, before: before });
  }, [after, before]);
  // React.useEffect(
  //   () =>
  //     navigate(
  //       fileListUrl({
  //         // ...params,
  //         ...initialState,
  //         ...DEFAULT_INITIAL_PAGINATION_DATA
  //       }),
  //       true
  //     ),
  //   [settings.rowNumber]
  // );

  const [
    createFileHosting,
    createFileHostingOpts
  ] = useCreateFileHostingMutation({
    onCompleted: data => {
      setImages(prev => [...prev, data.createHostingFile.hosting]);
    }
  });

  const onImageUpload: any = async (file: File) => {
    setUploadingImg(URL.createObjectURL(file));
    await createFileHosting({
      variables: { input: { image: file, name: file.name } }
    });
    refetch();
  };

  useEffect(() => {
    const images =
      data?.hostings && data?.hostings.edges.map(item => item.node);
    setImages(images);
  }, [data]);

  const handleImageUpload = createMultiFileUploadHandler(onImageUpload, {
    onAfterUpload: () =>
      setImagesToUpload(prevImagesToUpload => prevImagesToUpload.slice(1)),
    onStart: files => {
      Array.from(files).forEach((file, fileIndex) => {
        const reader = new FileReader();
        reader.onload = event => {
          setImagesToUpload(prevImagesToUpload => [
            ...prevImagesToUpload,
            {
              __typename: "ProductImage",
              alt: "",
              id: "",
              sortOrder: fileIndex,
              url: event.target.result as string
            }
          ]);
        };
        reader.readAsDataURL(file);
      });
    }
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.hostings.pageInfo),
    paginationState,
    initialState
  );
  const onNextPage = loadNextPage;

  const onPreviousPage = loadPreviousPage;

  return (
    <Container>
      {/* {createFileHostingOpts?.loading && <Skeleton />} */}
      {/* {createFileHostingOpts?.loading && <div>Uploading...</div>} */}

      <Card className={classes.card}>
        <CardTitle
          title={
            <>Images {createFileHostingOpts?.loading && <>Uploading...</>}</>
          }
          toolbar={
            <>
              <Button
                onClick={() => upload.current.click()}
                // disabled={loading}
                disabled={false}
                variant="text"
                color="primary"
                data-test="button-upload-image"
              >
                {intl.formatMessage(commonMessages.uploadImage)}
              </Button>

              <input
                className={classes.fileField}
                id="fileUpload"
                onChange={event => {
                  setUploadingImg(URL.createObjectURL(event.target.files[0]));
                  handleImageUpload(event.target.files);
                }}
                multiple
                type="file"
                ref={upload}
                accept="image/*,application/pdf,text/xml"
              />
            </>
          }
        />
        <br />

        <ResponsiveTable className={classes.table}>
          <TableFooter>
            <TableRow>
              <TablePagination
                colSpan={numberOfColumns}
                settings={settings}
                hasNextPage={
                  pageInfo && !loading ? pageInfo.hasNextPage : false
                }
                onNextPage={onNextPage}
                onUpdateListSettings={updateListSettings}
                hasPreviousPage={
                  pageInfo && !loading ? pageInfo.hasPreviousPage : false
                }
                onPreviousPage={onPreviousPage}
              />
            </TableRow>
          </TableFooter>
        </ResponsiveTable>

        <div className={classes.imageGridContainer}>
          {images === undefined ? (
            <CardContent>
              <div className={classes.root}>
                <div className={classes.imageContainer}>
                  <img className={classes.image} src={placeholderImg} />
                </div>
              </div>
            </CardContent>
          ) : images.length > 0 ? (
            <>
              {createFileHostingOpts?.loading && (
                <img
                  src={uploadingImg}
                  width="250px"
                  style={{ margin: "1rem" }}
                />
              )}
              <ImageUpload
                className={classes.imageUpload}
                isActiveClassName={classes.imageUploadActive}
                disableClick={true}
                hideUploadIcon={true}
                iconContainerActiveClassName={classes.imageUploadIconActive}
                onImageUpload={handleImageUpload}
              >
                {() => (
                  <CardContent>
                    <ResponsiveTable>
                      <TableHead>
                        <TableCellHeader>
                          <FormattedMessage
                            defaultMessage="Image"
                            description="image"
                          />
                        </TableCellHeader>
                        <TableCellHeader colSpan={3}>
                          <FormattedMessage
                            defaultMessage="URL"
                            description="url of image"
                          />
                        </TableCellHeader>
                        <TableCellHeader>
                          <FormattedMessage
                            defaultMessage="Copy URL"
                            description="copy url of image"
                          />
                        </TableCellHeader>
                      </TableHead>

                      <TableBody>
                        {renderCollection(
                          images,
                          image => (
                            <TableRow
                              hover={!!image}
                              key={image ? image.id : "skeleton"}
                            >
                              <TableCell>
                                {maybe(() => image.image) ? (
                                  <>
                                    {" "}
                                    <ImageTile
                                      image={{ url: image.imageUrl }}
                                    // onImageEdit={() => {}}
                                    // onImageDelete={() => {}}
                                    />{" "}
                                  </>
                                ) : (
                                  <Skeleton />
                                )}
                              </TableCell>

                              <TableCell colSpan={3}>
                                {maybe(() => image.imageUrl) ? (
                                  <>{image.imageUrl} </>
                                ) : (
                                  <Skeleton />
                                )}
                              </TableCell>
                              <TableCell>
                                <IconButton
                                  color="primary"
                                  onClick={() => {
                                    navigator.clipboard.writeText(
                                      image.imageUrl
                                    );
                                    notify({
                                      status: "success",
                                      text: "Copied"
                                    });
                                  }}
                                >
                                  <AssignmentIcon />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ),
                          () => (
                            <TableRow>
                              <TableCell colSpan={numberOfColumns}>
                                <FormattedMessage defaultMessage="No orders found" />
                              </TableCell>
                            </TableRow>
                          )
                        )}
                      </TableBody>
                    </ResponsiveTable>
                  </CardContent>
                )}
              </ImageUpload>
            </>
          ) : createFileHostingOpts?.loading ? (
            <img src={uploadingImg} width="250px" style={{ margin: "1rem" }} />
          ) : (
            <ImageUpload onImageUpload={handleImageUpload} />
          )}
        </div>
        <ResponsiveTable className={classes.table}>
          <TableFooter>
            <TableRow>
              <TablePagination
                colSpan={numberOfColumns}
                settings={settings}
                hasNextPage={
                  pageInfo && !loading ? pageInfo.hasNextPage : false
                }
                onNextPage={onNextPage}
                onUpdateListSettings={updateListSettings}
                hasPreviousPage={
                  pageInfo && !loading ? pageInfo.hasPreviousPage : false
                }
                onPreviousPage={onPreviousPage}
              />
            </TableRow>
          </TableFooter>
        </ResponsiveTable>
      </Card>
    </Container>
  );
};

FileUpload.displayName = "FileUpload";
export default FileUpload;
