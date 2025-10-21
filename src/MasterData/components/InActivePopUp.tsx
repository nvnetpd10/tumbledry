import React from 'react'
import { Box, Stack, Typography } from '@mui/material'
import { makeStyles } from '@material-ui/core'
import CustomDialogMui from '@saleor/components/CustomDialogMui/CustomDialogMui'
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui'
import { WarningCircle } from '@phosphor-icons/react'

interface InActivePopUpProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}

const useStyles = makeStyles({
  buttonStyling: {
    padding: '0.7rem 0.8rem !important',
    borderRadius: '12px !important',
    fontSize: '14px !important',
    fontFamily: 'Poppins !important',
    fontWeight: 600
  },
  cancelButton: {
    backgroundColor: '#fff !important',
    color: '#000 !important',
    fontSize: '14px !important',
    fontFamily: 'Poppins !important',
    fontWeight: 600,
    border: '1.5px solid #000 !important',
    '&:hover': {
      backgroundColor: '#f5f5f5 !important'
    }
  }
})

const InActivePopUp: React.FC<InActivePopUpProps> = ({
  open,
  onClose,
  onConfirm
}) => {
  const classes = useStyles()

  return (
    <CustomDialogMui
      open={open}
      handleClose={onClose}
      title={null}
      sx={{
        '& .MuiPaper-root': {
          borderRadius: '20px',
          border: '2px solid #E0E0E0',
          width: '548px',
          minHeight: '330px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px',
          fontFamily: 'Poppins',
          boxSizing: 'border-box',
          overflow: 'hidden'
        }
      }}
      actions={
        <Stack
          direction='row'
          spacing={2}
          justifyContent='center'
          sx={{ width: '100%' }}
        >
          <ButtonMui
            fullWidth
            variant='outlined'
            onClick={onClose}
            className={`${classes.buttonStyling} ${classes.cancelButton}`}
            sx={{ fontWeight: 600 }}
          >
            Cancel
          </ButtonMui>
          <ButtonMui
            fullWidth
            variant='contained'
            onClick={onConfirm}
            className={classes.buttonStyling}
            sx={{ background: '#E77A50', fontWeight: 600 }}
          >
            Yes
          </ButtonMui>
        </Stack>
      }
    >
      <Box
        display='flex'
        flexDirection='column'
        alignItems='center'
        justifyContent='center'
        flex={1}
        gap={1}
        textAlign='center'
        sx={{ overflowY: 'auto' }}
      >
        <WarningCircle size={75} color='#E77A50' weight='fill' />
        <Typography
          variant='h6'
          fontWeight={600}
          sx={{ fontFamily: 'Poppins', color: 'rgba(0, 0, 0, 1)' }}
        >
          Are you sure to Inactive this Service?{' '}
        </Typography>
        <Typography
          variant='body1'
          color='rgba(50, 49, 48, 1)'
          fontWeight={400}
          sx={{
            fontFamily: 'Poppins',
            px: 2,
            fontSize: '14px',
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Inactivation of this services will affect all stores , are you sure
          you want to Inactiviate this service
        </Typography>
      </Box>
    </CustomDialogMui>
  )
}

export default InActivePopUp
