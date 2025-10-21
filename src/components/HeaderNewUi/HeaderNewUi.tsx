import React from "react";
import {
  Typography,
  Grid,
  makeStyles,
  MenuItem,
} from "@material-ui/core";
import Select from '@mui/material/Select';

import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

const useStyles = makeStyles(theme => ({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "nowrap"
  },
  item: {
    alignItems: "center"
  },
  button: {
    marginLeft: theme.spacing(2)
  },
  select: {
    maxWidth: "100%",
    width: 120
  },
  title:{
    fontFamily: 'Inter',
    fontSize: '35.56px',
    fontWeight: 500,
    lineHeight: '42.67px',
    textAlign: 'left',
  }
}));

function HeaderNewUi({title,description,dropDown}) {
  
  const classes = useStyles();

  return (
    <Grid className={classes.container} spacing={3} alignItems="flex-start">
      <Grid item xs={12} sm="auto">
        <Grid container direction="row" spacing={2} className={classes.item}>
          <Grid item></Grid>
          <Grid item>
            <Grid
              container
              direction="row"
              spacing={2}
              className={classes.item}
              classes={{ container: classes.container }}
            >
              <Grid item>
                <Typography className={classes.title}>{title}</Typography>
              </Grid>
              <Grid item></Grid>
            </Grid>
            <Typography color="textSecondary" variant="body1" style={{marginTop:"8px"}}>
              {description}
            </Typography>
          </Grid>
        </Grid>
      </Grid>
      {
        dropDown === "yes"?(<Grid item>
          <Select
            variant="outlined"
            value={"asc"}
            onChange={e => console.log(e.target.value)}
            className={classes.select}
            style={{ maxWidth: '100%', width: '133.33px',
              height: '46.67px', 
              borderRadius: '8.89px 8.89px 8.89px 8.89px',
              borderStyle: '1px solid #635BFF ', 
              backgroundColor:"#635BFF",
              color:"white"
            }} 
            
          >
            <MenuItem value="desc">Newest</MenuItem>
            <MenuItem value="asc">Oldest</MenuItem>
          </Select>
        </Grid>): null
      }
    </Grid>
  );
}

export default HeaderNewUi;