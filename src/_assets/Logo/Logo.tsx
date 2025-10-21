import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CaretDown } from '@phosphor-icons/react/dist/ssr/CaretDown';
import { usePopover } from '../hooks/usePopover';
import { workspaces,WorkspacesPopover } from './LogoPopover';
import Logow from "@assets/images/FinalLogo.png";
import useNavigator from "@saleor/hooks/useNavigator";


export function Logo(): React.JSX.Element {
  const popover = usePopover<HTMLDivElement>();
  const workspace = workspaces[0];
  const navigate = useNavigator();


  return (
    <React.Fragment>
      <Stack
      onClick={() => navigate("/")}
        direction="row"
        // onClick={popover.handleOpen}
        ref={popover.anchorRef}
        spacing={2}
        sx={{
          alignItems: 'center',
          border: '1px solid #DCDFE4',
          borderRadius: '12px',
          cursor: 'pointer',
          p: '4px 8px',
          m: "20px 10px 5px 7px"
        }}
      >
        <Avatar src={Logow} variant="rounded" />
        <Box sx={{ flex: '1 1 auto' }}>
          {/* <Typography color="var(--Workspaces-title-color)" variant="caption">
            Workspace
          </Typography> */}
          <Typography color="#212636" fontSize="1rem" fontWeight={500} fontFamily="Inter" >
            {workspace.name}
          </Typography>
        </Box>
        {/* <CaretDown color="var(--Workspaces-expand-color)" fontSize="var(--icon-fontSize-sm)" /> */}
      </Stack>
      <WorkspacesPopover
        anchorEl={popover.anchorRef.current}
        onChange={popover.handleClose}
        onClose={popover.handleClose}
        open={popover.open}
      />
    </React.Fragment>
  );
}
