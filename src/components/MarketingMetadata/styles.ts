import makeStyles from "@material-ui/core/styles/makeStyles";

const useStyles = makeStyles(
  theme => {
    const colAction: React.CSSProperties = {
      textAlign: "right",
      width: 130
    };
    const colName: React.CSSProperties = {
      width: 220
    };
    const input: React.CSSProperties = {
      padding: theme.spacing(0.5, 2)
    };
    return {
      cardContainer:{
        marginBottom: "2rem"
      },
      colAction: {
        "&:last-child": {
          ...colAction,
          paddingRight: theme.spacing()
        }
      },
      colActionHeader: {
        ...colAction
      },
      colName: {
        ...colName,
        // verticalAlign: "top"
      },
      colNameHeader: {
        ...colName
      },
      colValue: {
        padding: theme.spacing("auto", 0)
      },
      content: {
        paddingBottom: 0,
        paddingTop: theme.spacing()
      },
      emptyContainer: {
        borderBottom: `1px solid ${theme.palette.divider}`,
        paddingBottom: theme.spacing(4),
        paddingTop: theme.spacing(3),
        textAlign: "center"
      },
      emptyImage: {
        display: "block",
        marginBottom: theme.spacing(2)
      },
      // inputMore: {
      //   ...input,
      //   "& textarea": {
      //     minHeight: "100% !important"
      //   }
      // },
      input: {
        ...input,
        "& textarea": {
          transition: "all 0.2s linear"
        }
      },
      svgBtn: {
        padding: theme.spacing(0.75),
        "& svg": {
          fontSize: "1.25rem"
        }
      },
      more: {
        transform: "rotate(90deg)",
        transition: "all 0.2s linear"
      },
      less: {
        transform: "rotate(-90deg)",
        transition: "all 0.2s linear"
      },
      inputLess: {
        ...input,
        "& textarea": {
          transition: "all 0.2s linear",
          height: "7.5rem !important"
        }
      },
      nameInput: {
        padding: `13px 16px`
      },
      table: {
        tableLayout: "fixed"
      },
      togglable: {
        alignItems: "center",
        display: "flex",
        justifyContent: "end"
      },
      inputTitle:{
        display: "flex",
        alignItems: "center",
        cursor: 'auto',
      },
      warningPixelMatchMessage:{
        "color": "orange",
        "marginTop": "1rem",
        "display": "flex",
        "alignItems": "center",
      },
      warningPixelMatchMessageIcon:{
        "height": 24,
        "marginRight": 3
      }
    };
  },
  {
    name: "Metadata"
  }
);

export default useStyles;
