import { useTheme } from '@material-ui/core'
import {
  Box,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  OutlinedInput,
  Radio,
  RadioGroup,
  Stack,
  styled,
  Typography,
  Switch,
  Button,
  Checkbox,
  Tooltip,
  IconButton,
  Chip
} from '@mui/material'
import { UploadSimple, XCircle } from '@phosphor-icons/react'
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui'
import CustomSelectNew from '@saleor/components/CustomSelect/CustomSelectNew'
import InputTextMui from '@saleor/components/InputTextMui/InputTextMui'
import MultiSelect from '@saleor/components/MultiSelect/MultiSelect'
import CustomSelect from '@saleor/components/CustomSelect/CustomSelect'
import useFormValidate from '@saleor/hooks/useFormValidate'
import useNotifier from '@saleor/hooks/useNotifier'
import { fill } from 'lodash'
import React, { FC, useState, useEffect } from 'react'
import { useIntl } from 'react-intl'
import { useHistory } from 'react-router'
import ControlledCheckbox from '@saleor/components/ControlledCheckbox'
import { useCreateService, useUpdateService } from '../AddNewService/mutations'
import { storeInfoRoute } from '../constants'
import InActivePopUp from './InActivePopUp'
import { Info } from '@phosphor-icons/react'
import SelectStorePopUp from './SelectStorePopUp'

const ThumbnailInput = styled(OutlinedInput)(({ theme }) => ({
  padding: 0,
  width: '100%',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(220, 223, 228, 1)'
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main
  },
  '&.MuiOutlinedInput-root': {
    borderRadius: '8px',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    padding: '0 12px',
    height: '48px'
  },
  '&.Mui-focused': {
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.2)'
  },
  '& input': {
    cursor: 'pointer'
  }
}))

// Custom styled switch component for Active toggle
const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 24,
  padding: 0,
  display: 'flex',
  '& .MuiSwitch-switchBase': {
    padding: '2px 0 0 2px',
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(17px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: '#E87928',
        opacity: 1
      }
    }
  },
  '& .MuiSwitch-thumb': {
    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1)',
    width: 20,
    height: 20,
    borderRadius: 11,
    backgroundColor: '#fff'
  },
  '& .MuiSwitch-track': {
    borderRadius: 13,
    backgroundColor: '#cbd1d8',
    opacity: 1,
    boxSizing: 'border-box',
    transition: 'background-color 500ms'
  }
}))

const standardTextStyle = {
  fontFamily: 'Poppins, sans-serif',
  fontSize: '16px',
  fontWeight: 400,
  color: 'rgba(0, 0, 0, 1)'
}

const labelStyle = {
  fontFamily: 'Poppins, sans-serif',
  fontSize: '16px !important',
  fontWeight: '400 !important',
  color: 'rgba(0, 0, 0, 1)',
  marginBottom: '5px'
}

type data =
  | string
  | {
      key: string
      value: string
    }

interface primaryServiceTypes {
  serviceType: string
  unitId: string
  name: string
  serviceCode: string
  services?: any[]
  tat: string
  tatExpress: string
  serviceRate: string
  thumbnail: File | null | data | Blob | MediaSource
  clientIds: string[]
  id?: string
  serviceCategory?: 'Base' | 'Reference'
  isActive?: boolean
}

interface primaryServiceFormProps {
  storeList: data[]
  measurementUnits: data[]
  services?: any[]
  type: string
  close?: () => void
  formData?: primaryServiceTypes
  serviceListRefetch?: () => void
  serviceId?: any
  setFormData: any
  selectedStores: []
  setSelectedStores: () => void
  handleStoreChange: () => void
  handleStoreSearchChange: () => void
  storeListQueryObject: any
}

const PrimaryServiceForm: FC<primaryServiceFormProps> = ({
  storeList,
  measurementUnits,
  formData,
  services,
  serviceId,
  setFormData,
  selectedStores,
  setSelectedStores,
  handleStoreChange,
  handleStoreSearchChange,
  storeListQueryObject
}) => {
  const intl = useIntl()
  const theme = useTheme()
  const notify = useNotifier()
  const history = useHistory()
  const [inactivePopupOpen, setInactivePopupOpen] = useState(false)

  const [openDialog, setOpenDialog] = useState<{
    enable: boolean
    dialog: string
  }>({
    enable: false,
    dialog: ''
  })
  const { errors, validate } = useFormValidate(formData, [
    {
      key: 'unitId',
      title: 'Measurement Unit'
    },
    { key: 'name', title: 'Service Name' },
    { key: 'serviceCode', title: 'Service Code' },
    { key: 'tat', title: 'TAT' },
    {
      key: 'tatExpress',
      title: 'Express Service TAT'
    },
    {
      key: 'serviceRate',
      title: 'Express Service Rate'
    },
    {
      key: 'thumbnail',
      title: 'Thumbnail'
    }
  ])

  useEffect(() => {
    // Set default values only if they're not already set (for new services)
    if (!serviceId && formData) {
      setFormData(prev => ({
        ...prev,
        serviceCategory: prev.serviceCategory || 'Base', // Default to 'Base'
        unitId: prev.unitId || measurementUnits?.[0]?.value || '' // Default to first measurement unit
      }))
    }
  }, [measurementUnits, serviceId])

  useEffect(() => {
    if (!serviceId) {
      // creating a new sub-service
      setSelectedStores([]) // reset the selected stores
      setFormData(prev => ({ ...prev, clientIds: [] })) // reset clientIds
    }
  }, [serviceId, setSelectedStores, setFormData])

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg')) {
      setFormData(prevData => ({
        ...prevData,
        thumbnail: file
      }))
    } else {
      alert('Please upload a PNG or JPEG file.')
      event.target.value = ''
    }
  }

  const [createPrimaryService, { loading: createPrimaryServiceLoading }] =
    useCreateService({
      onCompleted: (data: any) => {
        if (data?.serviceCreate?.serviceErrors?.length > 0) {
          notify({
            status: 'error',
            text: intl.formatMessage({
              defaultMessage: data?.serviceCreate?.serviceErrors[0].message,
              description: 'primary service error',
              id: 'primary_service_error'
            })
          })
        } else {
          notify({
            status: 'success',
            text: intl.formatMessage({
              defaultMessage: 'Primary Service Created Successfully',
              description: 'primary service created',
              id: 'primary_service_success'
            })
          })
          history.push(storeInfoRoute)
        }
      }
    })

  const [updatePrimaryService, { loading: updatePrimaryServiceLoading }] =
    useUpdateService({
      onCompleted: (data: any) => {
        if (data?.serviceUpdate?.serviceError?.length > 0) {
          notify({
            status: 'error',
            text: intl.formatMessage({
              defaultMessage: data?.serviceUpdate?.serviceErrors[0].message,
              description: 'primary service error',
              id: 'primary_service_error'
            })
          })
        } else {
          notify({
            status: 'success',
            text: intl.formatMessage({
              defaultMessage: 'Primary Service Updated Successfully',
              description: 'primary service created',
              id: 'primary_service_success'
            })
          })
          history.push(storeInfoRoute)
        }
      }
    })

  const handlePrimaryService = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object?.keys(validationErrors)?.length === 0) {
      if (serviceId) {
        const {
          thumbnail,
          id,
          serviceType,
          name,
          clientIds,
          serviceCode,
          ...primaryServiceData
        } = formData

        const payload = {
          ...primaryServiceData,
          clientIds: selectedStores.map(store => store.value),
          storeDataWithId: formData.storeDataWithId
        }

        updatePrimaryService({
          variables: {
            updateServiceId: id,
            updateServiceInput: payload
          }
        })
      } else {
        const { id, ...primaryServiceData } = formData

        const payload = {
          ...primaryServiceData,
          clientIds: selectedStores.map(store => store.value),
          storeDataWithId: formData.storeDataWithId
        }

        createPrimaryService({
          variables: {
            serviceCreateInput: payload
          }
        })
      }
    }
  }

  return (
    <Box sx={{ width: '100%', padding: 0, margin: 0 }}>
      <form onSubmit={handlePrimaryService} style={{ width: '100%' }}>
        <Stack sx={{ width: '100%' }}>
          {/* MEASUREMENT UNIT SECTION - Radio buttons for unit selection */}

          <Box sx={{ width: '100%' }}>
            <FormControl sx={{ width: '100%' }}>
              <FormLabel id='demo-row-radio-buttons-group-label'>
                <Typography
                  sx={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'rgba(0, 0, 0, 1)',
                    fontFamily: 'Poppins'
                  }}
                >
                  Measurement Unit
                </Typography>
              </FormLabel>

              <RadioGroup
                row
                aria-labelledby='demo-row-radio-buttons-group-label'
                name='row-radio-buttons-group'
                value={formData?.unitId ?? 'Per Panel'}
                onChange={event => {
                  errors.unitId = ''
                  setFormData(prevData => ({
                    ...prevData,
                    unitId: event.target.value
                  }))
                }}
                sx={{ width: '100%' }}
              >
                {measurementUnits
                  ?.filter(
                    item =>
                      item.key !== 'Per Weight' &&
                      item.key !== 'Length x Breadth'
                  ) // hide unwanted units
                  .map((item: any) => (
                    <FormControlLabel
                      key={item.value}
                      value={item?.value}
                      sx={{ color: '#6C757D' }}
                      control={
                        <Radio
                          sx={{
                            color: 'rgba(217, 217, 217, 1)',
                            '&.Mui-checked': {
                              color: 'rgba(231, 122, 80, 1)',
                              '& span > svg:first-of-type': {
                                fill: '#D9D9D9 !important'
                              }
                            },
                            // Reduce border width of radio button
                            '& .MuiSvgIcon-root': {
                              '& circle': {
                                strokeWidth: 0.4 // Default is usually 2, reduce to 1 or 0.5
                              }
                            }
                          }}
                        />
                      }
                      label={
                        <Typography
                          sx={{
                            color: 'rgba(0, 0, 0, 1)',
                            fontSize: '14px',
                            fontWeight: 500,
                            fontFamily: 'Poppins'
                          }}
                        >
                          {item?.key}
                        </Typography>
                      }
                    />
                  ))}
              </RadioGroup>
            </FormControl>
            {errors.unitId ? (
              <Typography color='red'>{errors?.unitId}</Typography>
            ) : (
              <></>
            )}
          </Box>

          <Box sx={{ width: '100%' }}>
            <Grid container spacing={2} sx={{ width: '100%', margin: 0 }}>
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  paddingLeft: '0 !important',
                  paddingRight: '8px !important'
                }}
              >
                <Typography sx={labelStyle}>Service Name</Typography>
                <InputTextMui
                  onChange={event => {
                    errors.name = ''
                    setFormData(prevData => ({
                      ...prevData,
                      name: event.target.value
                    }))
                  }}
                  placeholder='Enter'
                  variant='outlined'
                  fullWidth
                  disabled={serviceId}
                  value={formData?.name}
                  sx={{
                    width: '100%',
                    marginRight: 0,
                    borderRadius: '8px',
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      '::placeholder': {
                        color: 'rgba(102, 102, 102, 1) !important'
                      }
                    }
                  }}
                />
                {errors?.name ? (
                  <Typography color='error'>{errors?.name}</Typography>
                ) : null}
              </Grid>
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  paddingLeft: '8px !important',
                  paddingRight: '0 !important'
                }}
              >
                <Typography sx={labelStyle}>TAT (Turn-Around Time)</Typography>
                <InputTextMui
                  onChange={event => {
                    errors.tat = ''
                    const newValue = event.target.value.replace(/\D/g, '')
                    setFormData(prevData => ({
                      ...prevData,
                      tat: newValue
                    }))
                  }}
                  placeholder='Enter'
                  variant='outlined'
                  fullWidth
                  value={formData?.tat}
                  sx={{
                    width: '100%',
                    marginRight: 0,
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      '::placeholder': {
                        color: 'rgba(102, 102, 102, 1) !important'
                      }
                    }
                  }}
                  endAdornment={
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontWeight: 600,
                        fontSize: 16,
                        color: 'rgba(0, 0, 0, 1)'
                      }}
                    >
                      Days
                    </Typography>
                  }
                />
                {errors?.tat ? (
                  <Typography color='error'>{errors?.tat}</Typography>
                ) : null}
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ width: '100%' }}>
            <Grid container spacing={2} sx={{ width: '100%', margin: 0 }}>
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  paddingLeft: '0 !important',
                  paddingRight: '8px !important'
                }}
              >
                <Typography sx={labelStyle}>Service Code</Typography>
                <InputTextMui
                  onChange={event => {
                    errors.serviceCode = null
                    setFormData(prevData => ({
                      ...prevData,
                      serviceCode: event.target.value
                    }))
                  }}
                  placeholder='Enter'
                  variant='outlined'
                  fullWidth
                  disabled={serviceId}
                  value={formData?.serviceCode}
                  sx={{
                    width: '100%',
                    marginRight: 0,
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      '::placeholder': {
                        color: 'rgba(102, 102, 102, 1) !important'
                      }
                    }
                  }}
                />
                {errors?.serviceCode ? (
                  <Typography color='error'>{errors?.serviceCode}</Typography>
                ) : null}
              </Grid>
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  paddingLeft: '8px !important',
                  paddingRight: '0 !important'
                }}
              >
                <Typography sx={labelStyle}>Service SAC Code</Typography>
                <InputTextMui
                  onChange={event => {
                    errors.sacCode = ''
                    const newValue = event.target.value.replace(/\D/g, '')
                    setFormData(prevData => ({
                      ...prevData,
                      sacCode: newValue
                    }))
                  }}
                  placeholder='Enter'
                  variant='outlined'
                  fullWidth
                  value={formData?.sacCode}
                  sx={{
                    width: '100%',
                    marginRight: 0,
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      '::placeholder': {
                        color: 'rgba(102, 102, 102, 1) !important'
                      }
                    }
                  }}
                  endAdornment={
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontWeight: 600,
                        fontSize: 16,
                        color: 'rgba(0, 0, 0, 1)'
                      }}
                    >
                      Days
                    </Typography>
                  }
                />
                {errors?.sacCode ? (
                  <Typography color='error'>{errors?.sacCode}</Typography>
                ) : null}
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ width: '100%' }}>
            <Grid container spacing={2} sx={{ width: '100%', margin: 0 }}>
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  paddingLeft: '0 !important',
                  paddingRight: '8px !important'
                }}
              >
                <Typography sx={labelStyle}>
                  Express Service Rate (in % of bill value)
                </Typography>
                <InputTextMui
                  onChange={event => {
                    errors.serviceRate = ''
                    const newValue = event.target.value.replace(/\D/g, '')
                    setFormData(prevData => ({
                      ...prevData,
                      serviceRate: newValue
                    }))
                  }}
                  placeholder='Enter'
                  variant='outlined'
                  fullWidth
                  value={formData?.serviceRate}
                  sx={{
                    width: '100%',
                    marginRight: 0,
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      '::placeholder': {
                        color: 'rgba(102, 102, 102, 1) !important'
                      }
                    }
                  }}
                  endAdornment={
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontWeight: 600,
                        fontSize: 16,
                        color: 'rgba(0, 0, 0, 1)'
                      }}
                    >
                      %
                    </Typography>
                  }
                />

                {errors?.serviceRate ? (
                  <Typography color='error'>{errors?.serviceRate}</Typography>
                ) : null}
              </Grid>
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  paddingLeft: '8px !important',
                  paddingRight: '0 !important'
                }}
              >
                <Typography sx={labelStyle}>
                  Express Service TAT (Turn-Around Time)
                </Typography>
                <InputTextMui
                  onChange={event => {
                    errors.tatExpress = ''
                    const newValue = event.target.value.replace(/\D/g, '')
                    setFormData(prevData => ({
                      ...prevData,
                      tatExpress: newValue
                    }))
                  }}
                  placeholder='Enter'
                  variant='outlined'
                  fullWidth
                  value={formData?.tatExpress}
                  sx={{
                    width: '100%',
                    marginRight: 0,
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      '::placeholder': {
                        color: 'rgba(102, 102, 102, 1) !important'
                      }
                    }
                  }}
                  endAdornment={
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontWeight: 600,
                        fontSize: 16,
                        color: 'rgba(0, 0, 0, 1)'
                      }}
                    >
                      Days
                    </Typography>
                  }
                />
                {errors?.tatExpress ? (
                  <Typography color='error'>{errors?.tatExpress}</Typography>
                ) : null}
              </Grid>
            </Grid>
          </Box>

          {/* THUMBNAIL UPLOAD SECTION - Image upload with preview */}

          <Box sx={{ mt: 2, width: '100%' }}>
            <Typography sx={labelStyle}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                Attach Thumbnail
                <Tooltip
                  title={
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          marginBottom: '4px',
                          fontSize: '14px',
                          fontFamily: 'Poppins'
                        }}
                      >
                        INSTRUCTIONS:
                      </div>
                      <div>1. image should be in 200*200</div>
                      <div>2. max size 1Mb</div>
                      <div>3. Should be in .png format only</div>
                    </div>
                  }
                  arrow
                  placement='right'
                  slotProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: 'rgba(255, 191, 166, 1) !important',
                        color: 'rgba(0, 0, 0, 1) !important',
                        fontSize: '14px !important',
                        fontWeight: '400 !important',
                        fontFamily: 'Poppins, sans-serif !important',
                        width: 'auto !important',
                        maxWidth: 'none !important',
                        minHeight: '80px !important',
                        padding: '12px 16px !important',
                        display: 'flex',
                        alignItems: 'flex-start',
                        whiteSpace: 'nowrap',
                        '& .MuiTooltip-arrow': {
                          color: '#FFBFA6 !important'
                        }
                      }
                    }
                  }}
                >
                  <IconButton sx={{ padding: 0, mb: 0.5 }}>
                    <Info size={22} color='#343330' />
                  </IconButton>
                </Tooltip>
              </Box>
            </Typography>

            {formData.thumbnail ? (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  mt: 1,
                  width: '100%'
                }}
              >
                <img
                  src={
                    serviceId && typeof formData?.thumbnail === 'string'
                      ? formData.thumbnail
                      : formData.thumbnail instanceof File
                      ? URL.createObjectURL(formData.thumbnail)
                      : undefined
                  }
                  alt='Thumbnail Preview'
                  style={{ maxWidth: 200, maxHeight: 200, borderRadius: 4 }}
                />
                <Box
                  sx={{
                    cursor: serviceId ? 'not-allowed' : 'pointer',
                    mt: 0.5
                  }}
                  onClick={() => {
                    if (!serviceId) {
                      setFormData(prev => ({
                        ...prev,
                        thumbnail: null
                      }))
                    }
                  }}
                >
                  <XCircle size={22} />
                </Box>
              </Box>
            ) : (
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  '&:hover': {
                    '& .thumbnail-input': {
                      boxShadow: 'none !important',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: theme.palette.primary.main,
                        boxShadow: 'none !important'
                      }
                    }
                  }
                }}
              >
                <ThumbnailInput
                  className='thumbnail-input'
                  fullWidth
                  readOnly
                  notched={false}
                  value='Attach in Png  Format'
                  endAdornment={<UploadSimple size={22} weight='bold' />}
                  sx={{
                    width: '100%',
                    boxShadow: 'none !important',
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: '1px solid #E0E0E0 !important',
                      boxShadow: 'none !important'
                    },
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: 400,
                      color: 'rgba(102, 102, 102, 1) !important',
                      paddingLeft: '8px !important', // Add this to shift text left
                      '::placeholder': {
                        color: 'rgba(102, 102, 102, 1) !important'
                      }
                    }
                  }}
                />
                <input
                  type='file'
                  accept='image/png, image/jpeg'
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 4,
                    width: '100%',
                    height: '100%',
                    opacity: 0,
                    cursor: 'pointer'
                  }}
                  onChange={event => {
                    handleImageUpload(event)
                    errors.thumbnail = ''
                  }}
                />
              </Box>
            )}

            {errors.thumbnail && (
              <Typography color='error'>{errors.thumbnail}</Typography>
            )}
          </Box>

          {/* SERVICE TYPE SELECTION - Toggle between Base and Reference */}

          <Box sx={{ mt: 2, width: '100%' }}>
            <Typography
              sx={{
                fontSize: '16px !important',
                fontWeight: '400 !important',
                color: 'rgba(0, 0, 0, 1)',
                fontFamily: 'Poppins'
              }}
            >
              Service Type
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1, mb: 2 }}>
              {['Base', 'Reference'].map(type => {
                const isSelected =
                  (formData?.serviceCategory || 'Base') === type
                return (
                  <Button
                    key={type}
                    variant='outlined'
                    sx={{
                      width: '250px',
                      height: '48px',
                      px: '12px',
                      py: '8px',
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      fontSize: '16px',
                      textTransform: 'none',
                      borderRadius: '8px',
                      border: isSelected
                        ? '1px solid rgba(231,122,80,1)'
                        : '1px solid rgba(0,0,0,0.5)',
                      backgroundColor: isSelected
                        ? 'rgba(231,122,80,0.12)'
                        : '#fff',
                      color: 'rgba(0,0,0,1)',
                      '&:hover': {
                        backgroundColor: isSelected
                          ? 'rgba(231,122,80,0.18)'
                          : 'rgba(0,0,0,0.04)',
                        borderColor: isSelected
                          ? 'rgba(231,122,80,1)'
                          : 'rgba(0,0,0,0.5)'
                      }
                    }}
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        serviceCategory: type as 'Base' | 'Reference'
                      }))
                    }
                  >
                    {type}
                  </Button>
                )
              })}
            </Box>

            {/* Show extra inputs only if Reference is selected */}
            {formData?.serviceCategory === 'Reference' && (
              <Box sx={{ mt: -2, width: '100%' }}>
                <Grid container spacing={2} sx={{ width: '100%', margin: 0 }}>
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    sx={{
                      paddingLeft: '0 !important',
                      paddingRight: '8px !important'
                    }}
                  >
                    <Typography sx={labelStyle}>
                      Base service{' '}
                      <span style={{ color: 'rgba(255, 0, 0, 1)' }}>*</span>
                    </Typography>
                    <CustomSelectNew
                      fullWidth
                      options={services || []}
                      value={formData?.baseService || ''}
                      placeholder='---'
                      handleChange={(e: any) => {
                        errors.baseService = ''
                        setFormData(prevData => ({
                          ...prevData,
                          baseService: e.target.value
                        }))
                      }}
                      disabled={serviceId}
                      sx={{
                        '& .MuiInputBase-input': {
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: '16px !important',
                          fontWeight: '400 !important',
                          color: 'rgba(0, 0, 0, 1) !important'
                        },
                        '& .MuiSelect-select': {
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: '16px !important',
                          fontWeight: '400 !important',
                          color: 'rgba(0, 0, 0, 1) !important'
                        }
                      }}
                      MenuProps={{
                        PaperProps: {
                          sx: {
                            boxShadow: 'none',
                            border: '1px solid #0000001A'
                          }
                        }
                      }}
                    />

                    {errors?.baseService ? (
                      <Typography color='error'>
                        {errors?.baseService}
                      </Typography>
                    ) : null}
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    sm={6}
                    sx={{
                      paddingLeft: '8px !important',
                      paddingRight: '0 !important'
                    }}
                  >
                    <Typography sx={labelStyle}>
                      Base Service Multiplier (in %){' '}
                      <span style={{ color: 'rgba(255, 0, 0, 1)' }}>*</span>
                    </Typography>
                    <InputTextMui
                      onChange={event => {
                        errors.baseServiceMultiplier = ''
                        const newValue = event.target.value.replace(
                          /[^\d.]/g,
                          ''
                        ) // Allow digits and decimal point
                        setFormData(prevData => ({
                          ...prevData,
                          baseServiceMultiplier: newValue
                        }))
                      }}
                      placeholder='Enter multiplier (120)'
                      variant='outlined'
                      fullWidth
                      value={formData?.baseServiceMultiplier || ''}
                      sx={{
                        width: '100%',
                        marginRight: 0,
                        '& .MuiInputBase-input': {
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: '16px',
                          fontWeight: 400,
                          '::placeholder': {
                            color: 'rgba(102, 102, 102, 1) !important'
                          }
                        }
                      }}
                    />
                    <Typography
                      variant='body1'
                      sx={{
                        fontSize: '12px',
                        textAlign: 'start',
                        fontWeight: 500,
                        marginTop: '0.5rem'
                      }}
                    >
                      Eg: Price of Laundry is rs 100 then price of this service
                      is rs 120{' '}
                    </Typography>
                    {errors?.baseServiceMultiplier ? (
                      <Typography color='error'>
                        {errors?.baseServiceMultiplier}
                      </Typography>
                    ) : null}
                  </Grid>
                </Grid>
              </Box>
            )}
          </Box>

          <Grid item xs={12}>
            <Box sx={{ mt: 2, width: '100%' }}>
              <Typography
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '16px !important',
                  fontWeight: '400 !important',
                  color: 'rgba(0, 0, 0, 1)',
                  mb: '0.4rem'
                }}
              >
                Store Availability
              </Typography>

              <Box
                sx={{
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  backgroundColor: '#fff',
                  width: '100%'
                }}
              >
                <Stack
                  direction='row'
                  justifyContent='space-between'
                  alignItems='center'
                  sx={{ width: '100%' }}
                >
                  {/* Display summary as a single Chip */}
                  <Box>
                    {(() => {
                      const validStores = selectedStores.filter(
                        (s: any) => s?.id && s?.clientCode && s?.clientName
                      )

                      const chipLabel =
                        validStores.length === 0
                          ? 'No store selected'
                          : validStores.length === storeList?.length
                          ? 'All stores selected'
                          : `${validStores.length} store(s) selected`

                      return (
                        <Chip
                          label={chipLabel}
                          sx={{
                            borderRadius: '12px',
                            background: '#fff',
                            border: '1.6px solid rgba(209, 209, 209, 1)',
                            fontSize: '14px',
                            fontWeight: 400,
                            fontFamily: 'Poppins !important',
                            color: '#000'
                          }}
                        />
                      )
                    })()}
                  </Box>

                  {/* Add button */}
                  <Button
                    variant='contained'
                    sx={{
                      backgroundColor: '#fff',
                      color: '#E77A50',
                      textTransform: 'none',
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      fontSize: '16px',
                      padding: '4px 12px',
                      border: 'none',
                      boxShadow: 'none',
                      '&:hover': {
                        backgroundColor: '#fff',
                        boxShadow: 'none',
                        border: 'none'
                      }
                    }}
                    onClick={() =>
                      setOpenDialog({ enable: true, dialog: 'storeList' })
                    }
                  >
                    ADD
                  </Button>
                </Stack>
              </Box>
            </Box>
          </Grid>

          <Box sx={{ mt: 1, width: '100%' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData?.isActive ?? true}
                  onChange={event => {
                    if (!event.target.checked) {
                      // user trying to deactivate → open confirmation popup
                      setInactivePopupOpen(true)
                    } else {
                      // directly activate
                      setFormData(prev => ({ ...prev, isActive: true }))
                    }
                  }}
                  sx={{
                    color: '#B0B0B0',
                    '&.Mui-checked': {
                      color: 'rgba(231,122,80,1)'
                    }
                  }}
                />
              }
              label={<Typography sx={standardTextStyle}>Active</Typography>}
            />
          </Box>
        </Stack>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row-reverse',
            mt: 2,
            mb: 2,
            gap: 2,
            width: '100%'
          }}
        >
          <ButtonMui
            buttonType='primary'
            onClick={handlePrimaryService}
            disabled={
              serviceId
                ? updatePrimaryServiceLoading
                : createPrimaryServiceLoading
            }
            sx={{
              width: '5.25rem',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '14px',
              fontWeight: 700
            }}
          >
            {serviceId ? 'Update' : 'Save'}
          </ButtonMui>
          <ButtonMui
            buttonType='secondary'
            onClick={() => {
              history.push(storeInfoRoute)
            }}
            disabled={
              serviceId
                ? updatePrimaryServiceLoading
                : createPrimaryServiceLoading
            }
            sx={{
              background: '#fff',
              border: '1px solid rgba(0, 0, 0, 1)',
              borderRadius: '0.7rem',
              color: 'rgba(0, 0, 0, 1)',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '14px',
              fontWeight: 700
            }}
          >
            Cancel
          </ButtonMui>
        </Box>
      </form>

      <SelectStorePopUp
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        selectedStores={selectedStores}
        setSelectedStores={setSelectedStores}
        queryObject={storeListQueryObject}
        handleClose={() => setOpenDialog(prev => ({ ...prev, enable: false }))}
      />

      <InActivePopUp
        open={inactivePopupOpen}
        onClose={() => setInactivePopupOpen(false)}
        onConfirm={() => {
          setFormData(prev => ({ ...prev, isActive: false })) // deactivate confirmed
          setInactivePopupOpen(false)
        }}
      />
    </Box>
  )
}

export default PrimaryServiceForm
