import * as React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
// import { ListChecks as ListChecksIcon } from '@phosphor-icons/react/dist/ssr/ListChecks';
// import type { Metadata } from '@/types/metadata';
// import { config } from '@/config';
import { Summary } from '../../../home/components/Summary/Summary';
import { ListChecks as ListChecksIcon } from '@phosphor-icons/react';
import { User as UserIcon } from "@phosphor-icons/react";
// import { Check as CheckIcon } from "@material-ui/icons";
import { Check as CheckIcon} from '@phosphor-icons/react';
import { Warning } from '@phosphor-icons/react';


// const metadata = { title: `Overview | Dashboard | ${config.site.name}` } satisfies Metadata;

export function Tiles(): React.JSX.Element {
  return (
    <React.Fragment>
      <Box
        sx={{
          maxWidth: 'var(--Content-maxWidth)',
          m: 'var(--Content-margin)',
          p: 'var(--Content-padding)',
          width: 'var(--Content-width)',
        }}
      >
        <Stack spacing={4} sx={{marginTop:"15px"}}>
          
          <Grid container spacing={2}>
            <Grid md={3} xs={12}>
            <Summary amount={314848} diff={15} icon={UserIcon} title="Customer Recieve CB" trend="up" />
            </Grid>
            <Grid md={3} xs={12}>
            <Summary amount={248430} diff={5} icon={ListChecksIcon} title="Customers Having CB" trend="down" />
            </Grid>
            <Grid md={3} xs={12}>
            <Summary amount={833214} diff={12} icon={CheckIcon} title="Total CB Earned" trend="up" />
            </Grid>
            <Grid md={3} xs={12}>
            <Summary amount={283831} diff={12} icon={Warning} title="Total CB Burned" trend="up" />
            </Grid>
            <Grid md={8} xs={12}>
            </Grid>
            
          </Grid>
        </Stack>
      </Box>
    </React.Fragment>
  );
}
