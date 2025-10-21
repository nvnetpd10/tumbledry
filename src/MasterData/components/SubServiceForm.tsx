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
  Checkbox,
  Button,
  IconButton,
  Tooltip,
  Chip
} from '@mui/material'
import { XCircle } from '@phosphor-icons/react'
import { UploadSimple } from '@phosphor-icons/react/dist/ssr/UploadSimple'
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui'
import CustomSelect from '@saleor/components/CustomSelect/CustomSelect'
import CustomSelectNew from '@saleor/components/CustomSelect/CustomSelectNew'
import InputTextMui from '@saleor/components/InputTextMui/InputTextMui'
import MultiSelect from '@saleor/components/MultiSelect/MultiSelect'
import useFormValidate from '@saleor/hooks/useFormValidate'
import useNotifier from '@saleor/hooks/useNotifier'
import React, { FC, useState , useEffect } from 'react'
import { useIntl } from 'react-intl'
import { useHistory } from 'react-router'

import { useCreateService, useUpdateService } from '../AddNewService/mutations'
import { storeInfoRoute } from '../constants'
import InActivePopUp from './InActivePopUp'
import { Info } from '@phosphor-icons/react'
import SelectStorePopUp from './SelectStorePopUp'

const ThumbnailInput = styled(OutlinedInput)(({ theme }) => ({
  padding: 0,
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

type data =
  | string
  | {
      key: string
      value: string
    }
interface subServiceTypes {
  serviceType: string
  parentServiceIds: string[]
  name: string
  unitId: string
  serviceCode: string
  tat: string
  tatExpress: string
  serviceRate: string
  thumbnail: File | null | data | Blob | MediaSource
  clientIds: string[]
  id?: string
}
interface subServiceFormProps {
  storeList: data[]
  services: data[]
  measurementUnits: data[]
  type: string
  close?: () => void
  formData?: subServiceTypes
  serviceListRefetch?: () => void
  setFormData: any
  serviceId: any
}

const SubServiceForm: FC<subServiceFormProps> = ({
  storeList,
  services,
  measurementUnits,
  serviceId,
  formData,
  setFormData,
  selectedStores,
  setSelectedStores,
  handleStoreChange,
  handleStoreSearchChange,
  storeListQueryObject
}) => {
  const theme = useTheme()
  const history = useHistory()
  const intl = useIntl()
  const notify = useNotifier()
  const [inactivePopupOpen, setInactivePopupOpen] = useState(false)

  const [openDialog, setOpenDialog] = useState<{
    enable: boolean
    dialog: string
  }>({
    enable: false,
    dialog: ''
  })
  const { errors, validate } = useFormValidate(formData, [
    { key: 'serviceType', title: 'Service Type' },
    {
      key: 'parentServiceIds',
      title: 'Primary Service'
    },
    {
      key: 'name',
      title: 'Sub Service Name'
    },
    {
      key: 'serviceCode',
      title: 'Sub Service Code'
    },
    { key: 'tat', title: 'TAT' },
    {
      key: 'unitId',
      title: 'Measurement Unit'
    },
    {
      key: 'discountMaxPercent',
      title: 'Express Service TAT'
    },
    {
      key: 'serviceCharge',
      title: 'Express Service Rate'
    },
    { key: 'thumbnail', title: 'Thumbnail' }
    // {
    //   key: "clientIds",
    //   title: "Store Availibility"
    // }
  ])

  useEffect(() => {
  if (!serviceId) { // creating a new sub-service
    setSelectedStores([]) // reset the selected stores
    setFormData(prev => ({ ...prev, clientIds: [] })) // reset clientIds
  }
}, [serviceId, setSelectedStores, setFormData])

  const [createSubService, { loading: createSubServiceLoading }] =
    useCreateService({
      onCompleted: (data: any) => {
        if (data?.serviceCreate?.serviceErrors?.length > 0) {
          notify({
            status: 'error',
            text: intl.formatMessage({
              defaultMessage: data?.serviceCreate?.serviceErrors[0].message,
              description: 'add subService error',
              id: 'add_subService_error'
            })
          })
        } else {
          notify({
            status: 'success',
            text: intl.formatMessage({
              defaultMessage: 'Sub-Service Created Successfully',
              description: 'subService created',
              id: 'subService_success'
            })
          })
          history.push(storeInfoRoute)
        }
      }
    })

  const [updateSubService, { loading: updateSubServiceLoading }] =
    useUpdateService({
      onCompleted: (data: any) => {
        if (data?.serviceUpdate?.serviceError?.length > 0) {
          notify({
            status: 'error',
            text: intl.formatMessage({
              defaultMessage: data?.serviceUpdate?.serviceErrors[0].message,
              description: 'update subService error',
              id: 'update_subService_error'
            })
          })
        } else {
          notify({
            status: 'success',
            text: intl.formatMessage({
              defaultMessage: 'Sub-Service Updated Successfully',
              description: 'subService updated',
              id: 'subService_updated'
            })
          })
          history.push(storeInfoRoute)
        }
      }
    })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length === 0) {
      if (serviceId) {
        const {
          id,
          name,
          unitId,
          serviceType,
          thumbnail,
          parentServiceIds,
          ...subServiceData
        } = formData
        if (subServiceData?.clientIds?.includes('All')) {
          subServiceData.clientIds = []
        }
        updateSubService({
          variables: {
            updateServiceId: id,
            updateServiceInput: {
              ...(selectedStores.length > 0 &&
              !selectedStores.some(
                store => store.value === 'All Store Selected'
              )
                ? { clientIds: selectedStores.map(store => store.value) }
                : { clientIds: [] }),
              ...subServiceData
            }
          }
        })
      } else {
        const { id, parentServiceIds, ...subServiceData } = formData
        // if (subServiceData?.clientIds?.includes("All")) {
        //   subServiceData.clientIds = [];
        // }
        createSubService({
          variables: {
            serviceCreateInput: {
              parentServiceIds: [parentServiceIds],
              ...(selectedStores.length > 0 &&
              !selectedStores.some(
                store => store.value === 'All Store Selected'
              )
                ? { clientIds: selectedStores.map(store => store.value) }
                : {}),
              ...subServiceData
            }
          }
        })
      }
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg')) {
      setFormData(prevData => ({
        ...prevData,
        thumbnail: file // this one is for upload
      }))
    } else {
      alert('Please upload a PNG or JPEG file.')
      event.target.value = '' // Reset the input
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        {/* ================= PRIMARY SERVICE ================= */}
        <Grid item xs={12}>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              mb: 0.5
            }}
          >
            Select Primary Service
          </Typography>
          <CustomSelect
            fullWidth
            options={services}
            placeholder='---'
            value={formData?.parentServiceIds}
            onChange={e => {
              errors.parentServiceIds = ''
              setFormData(prevData => ({
                ...prevData,
                parentServiceIds: e.target.value
              }))
            }}
            disabled={serviceId}
            sx={{
              boxShadow: 'none !important', // removes any shadow
              '& .MuiOutlinedInput-notchedOutline': {
                border: '1px solid #0000001A', // keep only border if needed
                boxShadow: 'none'
              }
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  boxShadow: 'none', // removes dropdown shadow
                  border: '1px solid #0000001A'
                }
              }
            }}
          />

          {errors?.parentServiceIds && (
            <Typography color='error'>{errors?.parentServiceIds}</Typography>
          )}
        </Grid>

        {/* ================= SUB-SERVICE NAME ================= */}
        <Grid item xs={12}>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              mb: 0.5
            }}
          >
            Sub-Service Name
          </Typography>
          <InputTextMui
            onChange={event => {
              errors.name = ''
              setFormData(prevData => ({
                ...prevData,
                name: event.target.value
              }))
            }}
            disabled={serviceId}
            value={formData?.name}
            placeholder='Enter'
            variant='outlined'
            fullWidth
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
          {errors.name && <Typography color='error'>{errors?.name}</Typography>}
        </Grid>

        {/* ================= MEASUREMENT UNIT ================= */}
        <Grid item xs={12}>
          <Box sx={{ width: '100%' }}>
            <FormControl sx={{ width: '100%' }}>
              <FormLabel id='demo-row-radio-buttons-group-label'>
                <Typography
                  sx={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'rgba(0, 0, 0, 1)',
                    fontFamily: 'Poppins !important'
                  }}
                >
                  Measurement Unit
                </Typography>
              </FormLabel>

              <RadioGroup
                row
                aria-labelledby='demo-row-radio-buttons-group-label'
                name='row-radio-buttons-group'
                value={formData?.unitId ?? ''}
                onChange={event => {
                  errors.unitId = ''
                  setFormData(prevData => ({
                    ...prevData,
                    unitId: event.target.value
                  }))
                }}
                sx={{ width: '100%' }}
              >
                {measurementUnits?.map((item: any) => (
                  <FormControlLabel
                    key={item.value}
                    value={item?.value}
                    sx={{ color: '#6C757D' }}
                    control={
                      <Radio
                        sx={{
                          color: '#D9D9D9',
                          '&.Mui-checked': {
                            color: 'rgba(231, 122, 80, 1)',
                            '& span > svg:first-of-type': {
                              fill: '#D9D9D9 !important'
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
                    disabled={serviceId}
                  />
                ))}
              </RadioGroup>
            </FormControl>
            {errors.unitId ? (
              <Typography
                color='error'
                
              >
                {errors?.unitId}
              </Typography>
            ) : (
              <></>
            )}
          </Box>
        </Grid>

        {/* ================= SUB-SERVICE CODE & TAT ================= */}
        <Grid item xs={12} sm={6}>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              mb: 0.5
            }}
          >
            Sub-Service Code
          </Typography>
          <InputTextMui
            onChange={event => {
              errors.serviceCode = ''
              setFormData(prevData => ({
                ...prevData,
                serviceCode: event.target.value
              }))
            }}
            disabled={serviceId}
            value={formData?.serviceCode}
            placeholder='Enter'
            variant='outlined'
            fullWidth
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
          {errors.serviceCode && (
            <Typography color='error'>{errors?.serviceCode}</Typography>
          )}
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              mb: 0.5
            }}
          >
            TAT (Turn-Around Time)
          </Typography>
          <InputTextMui
            placeholder='Enter'
            variant='outlined'
            fullWidth
            onChange={event => {
              errors.tat = ''
              const newValue = event.target.value.replace(/\D/g, '')
              setFormData(prevData => ({
                ...prevData,
                tat: newValue
              }))
            }}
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
          {errors.tat && <Typography color='error'>{errors.tat}</Typography>}
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              mb: 0.5
            }}
          >
            Express Service Rate (in % of bill value)
          </Typography>
          <InputTextMui
            placeholder='Enter'
            variant='outlined'
            fullWidth
            onChange={event => {
              errors.serviceCharge = ''
              const newValue = event.target.value.replace(/\D/g, '')
              setFormData(prevData => ({
                ...prevData,
                serviceCharge: newValue
              }))
            }}
            value={formData?.serviceCharge}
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
          {errors.serviceCharge && (
            <Typography color='error'>{errors.serviceCharge}</Typography>
          )}
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              mb: 0.5
            }}
          >
            Express Service TAT ( Turn-Around Time )
          </Typography>
          <InputTextMui
            placeholder='Enter'
            variant='outlined'
            fullWidth
            value={formData?.discountMaxPercent}
            onChange={event =>
              setFormData(prevData => ({
                ...prevData,
                discountMaxPercent: event.target.value.replace(/\D/g, '')
              }))
            }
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
          {errors.discountMaxPercent && (
            <Typography color='error'>{errors.discountMaxPercent}</Typography>
          )}
        </Grid>

        {/* ================= THUMBNAIL UPLOAD ================= */}
        <Grid item xs={12}>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              mb: 0.5
            }}
          >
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
                mt: 1
              }}
            >
              <img
                src={
                  serviceId && typeof formData.thumbnail === 'string'
                    ? formData.thumbnail
                    : formData.thumbnail instanceof File
                    ? URL.createObjectURL(formData.thumbnail)
                    : undefined
                }
                alt='Thumbnail Preview'
                style={{ maxWidth: 200, maxHeight: 200, borderRadius: 4 }}
              />
              <Box
                sx={{ cursor: serviceId ? 'not-allowed' : 'pointer', mt: 0.5 }}
                onClick={() => {
                  if (type !== 'edit') {
                    setFormData(prev => ({ ...prev, thumbnail: null }))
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
                '&:hover': {
                  '& .thumbnail-input': {
                    boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.15)',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: theme.palette.primary.main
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
                  left: 0,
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
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ width: '100%' }}>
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

        <Grid sx={{ mt: -1}} item xs={12}>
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
            label={
              <Typography
                sx={{
                  fontFamily: 'Poppins',
                  fontSize: 14,
                  fontWeight: 400,
                  color: 'black'
                }}
              >
                Active
              </Typography>
            }
          />
        </Grid>

        {/* ================= ACTION BUTTONS ================= */}
        <Grid item xs={12}>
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
              onClick={handleSubmit}
              disabled={
                serviceId ? updateSubServiceLoading : createSubServiceLoading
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
              onClick={() => history.push(storeInfoRoute)}
              disabled={
                serviceId ? updateSubServiceLoading : createSubServiceLoading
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
        </Grid>
      </Grid>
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
    </form>
  )
}

export default SubServiceForm
