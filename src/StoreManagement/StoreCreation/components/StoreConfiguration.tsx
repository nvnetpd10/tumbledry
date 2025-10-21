import {
  Box,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  Switch,
  styled,
  Typography,
  Chip,
  Button,
  Tooltip
} from '@mui/material'
import React from 'react'
import InputTextMui from '@saleor/components/InputTextMui'
import CustomTimePicker from '@saleor/components/CustomTimePicker/CustomTimePicker'
import moment from 'moment-timezone'
import CustomSelectNew from '@saleor/components/CustomSelect/CustomSelectNew'
import CustomDatePicker from '@saleor/components/CustomDatePicker/CustomDatePicker'
import { CalendarBlank, Plus, XCircle, Info } from '@phosphor-icons/react'
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui'
import { useState} from 'react'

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

const StoreConfiguration = () => {
  const services = [
    { key: 'Cleaning', value: 'Cleaning' },
    { key: 'All Laundry', value: 'All Laundry' },
    { key: 'Steam Iron', value: 'Steam Iron' },
    { key: 'Shoes', value: 'Shoes' },
    { key: 'Carpet', value: 'Carpet' },
    { key: 'Curtains', value: 'Curtains' }
  ]

  const defaultFormState = {
    openingTime: moment(),
    closingTime: moment(),
    firstPickupSlot: moment(),
    lastPickupSlot: moment(),
    pickupSlotsDuration: '10hrs',
    slotsPickupCount: '',
    lastPickupSlotCount: '',
    pickupSlot: '8am - 9pm',
    lastDeliveryTime: moment(),
    invoicePrefix: 'T',
    weekOffAllowed: '1',
    consecutiveHolidaysAllowed: '2',
    weekOffDay: ['Tue'],
    dateOfHoliday: moment(),
    reason: 'Public Holiday',
    services: [],
    activePackage: 'T1',
    firstSlotFromOpening: ' ',
    packages: {
      T1: [],
      T2: [],
      T3: [],
      T4: [],
      T5: []
    },
    // 🔹 Store Config
    storeContact: '',
    callCentreCoco: '',
    callCentreFofo: '',
    // 🔹 Discount Config
    firstCustomerDiscount: '',
    discountMaxPercent: '',
    discountMaxFlat: '',
    // 🔹 Package Config
    isPopularPackage: false,
    // 🔹 File Uploads
    servicesFile: null
  }

  const [formData, setFormData] = React.useState(defaultFormState)

 

  // Handle services selection change
  const handleServicesChange = event => {
    const selectedValues = event.target.value as string[]

    setFormData(prev => {
      const existingServices = prev.services

      // Keep only services that are still selected
      const keptServices = existingServices.filter(s =>
        selectedValues.includes(s.value)
      )

      // Add new services that are selected but not in keptServices
      const newServices = selectedValues
        .filter(val => !keptServices.some(s => s.value === val))
        .map(val => ({
          key: val,
          value: val
        }))

      return {
        ...prev,
        services: [...keptServices, ...newServices]
      }
    })
  }

  const handleReset = () => {
    // Reset form data to default state
    setFormData(defaultFormState)

    // Reset any file input elements
    const fileInputs = document.querySelectorAll('input[type="file"]')
    fileInputs.forEach(input => {
      input.value = ''
    })

    console.log('Form has been reset to default values')
  }

  return (
    <Stack spacing={3}>
      {/* Pickup Configuration */}
      <Box gap={2} sx={{ display: 'flex', flexDirection: 'column' }}>
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 500,
            fontSize: 16,
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Pickup Configuration
        </Typography>
        <Grid container spacing={2}>
          {/* Store Closing / Operational Hour */}
          <Grid item md={6} xs={12}>
            <InputTextMui
              label='Store Closing / Operational Hour'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.operationalHour || ''}
              valueType='number-positive-no-decimal'
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                }
              }}
              endAdornment={
                <Typography
                  sx={{
                    color: 'black',
                    fontFamily: 'Poppins',
                    fontWeight: 600,
                    fontSize: 16
                  }}
                >
                  hrs
                </Typography>
              }
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  operationalHour: e.target.value
                }))
              }
            />
          </Grid>

          {/* First Slot time from Opening Hour */}
          <Grid item md={6} xs={12}>
            <CustomSelectNew
              label='First Slot time from Opening Hour'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.firstSlotFromOpening}
              options={[
                { key: '30mins', value: '30mins' },
                { key: '1hr', value: '1hr' },
                { key: '1.5hrs', value: '1.5hrs' }
              ]}
              isRadio
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiSelect-select': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiMenuItem-root': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16
                }
              }}
              handleChange={e =>
                setFormData(prev => ({
                  ...prev,
                  firstSlotFromOpening: e.target.value
                }))
              }
            />
          </Grid>

          {/* First Pickup Slot */}
          <Grid item md={6} xs={12}>
            <CustomTimePicker
              label='First Pickup Slot'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              inputFormat='hh:mm a'
              value={formData.firstPickupSlot}
              sx={{ height: 56 }}
              onChange={e =>
                setFormData(prev => ({ ...prev, firstPickupSlot: e }))
              }
            />
          </Grid>

          {/* Last Pickup Slot */}
          <Grid item md={6} xs={12}>
            <InputTextMui
              label='Last Pickup Slot'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.lastPickupSlotCount}
              valueType='number-positive-no-decimal'
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                }
              }}
              endAdornment={
                <InputAdornment position='end'>
                  <Typography
                    fontWeight={600}
                    color='black'
                    sx={{ fontFamily: 'Poppins', fontSize: 16 }}
                  >
                    Per Runner
                  </Typography>
                </InputAdornment>
              }
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  lastPickupSlotCount: e.target.value
                }))
              }
            />
          </Grid>

          {/* Pickup Slots Duration */}
          <Grid item md={6} xs={12}>
            <CustomSelectNew
              label='Pickup Slots Duration (in hrs)'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.pickupSlotsDuration}
              options={[
                { key: '1 hr', value: '1 hr' },
                { key: '2 hrs', value: '2 hrs' },
                { key: '3 hrs', value: '3 hrs' }
              ]}
              isRadio
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiSelect-select': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiMenuItem-root': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16
                }
              }}
              handleChange={e =>
                setFormData(prev => ({
                  ...prev,
                  pickupSlotsDuration: e.target.value
                }))
              }
            />
          </Grid>

          {/* No of Pickup in {X}hr Slots */}
          <Grid item md={6} xs={12}>
            <InputTextMui
              label={
                <Typography
                  component='span'
                  sx={{
                    fontFamily: 'Poppins',
                    fontWeight: 400,
                    fontSize: 16,
                    color: 'rgba(0, 0, 0, 1)'
                  }}
                >
                  No of Pickup in{' '}
                  <Typography
                    component='span'
                    sx={{
                      fontFamily: 'Poppins',
                      fontWeight: 600,
                      fontSize: 16
                    }}
                  >
                    {formData.pickupSlotsDuration}
                  </Typography>{' '}
                  Slots
                </Typography>
              }
              value={formData.slotsPickupCount}
              valueType='number-positive-no-decimal'
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                }
              }}
              endAdornment={
                <InputAdornment position='end'>
                  <Typography
                    fontWeight={600}
                    color='black'
                    sx={{ fontFamily: 'Poppins', fontSize: 16 }}
                  >
                    Per Runner
                  </Typography>
                </InputAdornment>
              }
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  slotsPickupCount: e.target.value
                }))
              }
            />
          </Grid>
        </Grid>
      </Box>

      {/* Holiday Configuration */}
      <Box
        gap={2}
        sx={{ display: 'flex', flexDirection: 'column', mt: '2rem' }}
      >
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 500,
            fontSize: 16,
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Holiday Configuration
        </Typography>
        <Grid container spacing={2}>
          <Grid item md={6} xs={12}>
            <CustomSelectNew
              label='Week-off allowed in a week'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.weekOffAllowed}
              options={[
                { key: '1', value: '1' },
                { key: '2', value: '2' },
                { key: '3', value: '3' },
                { key: '4', value: '4' }
              ]}
              isRadio
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiSelect-select': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiMenuItem-root': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16
                }
              }}
              handleChange={e =>
                setFormData(prev => ({
                  ...prev,
                  weekOffAllowed: e.target.value
                }))
              }
            />
          </Grid>
          <Grid item md={6} xs={12}>
            <CustomSelectNew
              label='No. of Holidays allowed in Consecutive'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.consecutiveHolidaysAllowed}
              options={[
                { key: '1', value: '1' },
                { key: '2', value: '2' },
                { key: '3', value: '3' }
              ]}
              isRadio
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiSelect-select': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                },
                '& .MuiMenuItem-root': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16
                }
              }}
              handleChange={e =>
                setFormData(prev => ({
                  ...prev,
                  consecutiveHolidaysAllowed: e.target.value
                }))
              }
            />
          </Grid>
        </Grid>
      </Box>

      {/* Service Configuration */}
      <Box
        gap={2}
        sx={{ display: 'flex', flexDirection: 'column', mt: '2rem' }}
      >
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 500,
            fontSize: 16,
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Service Configuration
        </Typography>

        <Grid spacing={2}>
          {/* Services Select */}
          <CustomSelectNew
            label='Services'
            options={services}
            labelProps={{
              color: 'rgba(0, 0, 0, 1)',
              fontFamily: 'Poppins',
              fontSize: '16px',
              fontWeight: 400
            }}
            value={formData.services.map(service => service.value)}
            // searchable
            infiniteScroll
            isCheckbox
            multiSelect
            handleChange={handleServicesChange}
            fullWidth
            renderValue={selected => (
              <Box
                sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5 }}
                onClick={e => e.stopPropagation()}
              >
                {selected.map(val => {
                  const match = services.find(s => s.value === val)
                  return (
                    <Chip
                      key={val}
                      label={match?.key || val}
                      sx={{
                        borderRadius: '12px',
                        background: '#fff',
                        border: '1.6px solid rgba(209, 209, 209, 1)',
                        fontSize: '14px',
                        fontWeight: 400,
                        fontFamily: 'Poppins !important',
                        pointerEvents: 'auto',
                        color: '#000', 
                        '& .MuiChip-label': {
                          paddingRight: '25px'
                        },
                        '& .MuiChip-deleteIcon': {
                          color: '#212636',
                          WebkitTapHighlightColor: 'transparent',
                          marginLeft: 'auto',
                          '&:hover': {
                            backgroundColor: 'transparent'
                          }
                        }
                      }}
                      deleteIcon={
                        <XCircle
                          size={20}
                          onMouseDown={e => {
                            e.preventDefault()
                            e.stopPropagation()
                          }}
                        />
                      }
                      onDelete={e => {
                        e.preventDefault()
                        e.stopPropagation()

                        const currentSelectedValues = formData.services.map(
                          s => s.value
                        )

                        const newSelectedValues = currentSelectedValues.filter(
                          value => value !== val
                        )

                        const changeEvent = {
                          target: {
                            value: newSelectedValues
                          }
                        } as React.ChangeEvent<{ value: unknown }>

                        handleServicesChange(changeEvent)
                      }}
                    />
                  )
                })}
              </Box>
            )}
          />
        </Grid>
      </Box>

      {/* Add Tier Category */}
      <Box gap={2} sx={{ display: 'flex', flexDirection: 'column', mt: 4 }}>
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 400,
            fontSize: 16,
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Add Tier Category
        </Typography>

        {/* Upload Section for Services */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: formData.servicesFile
              ? 'space-between'
              : 'flex-end',
            borderRadius: '12px',
            border: '1px solid #D1D1D1',
            height: '52px',
            py: '2px',
            px: 1,
            gap: 1,
            width: '100%',
            boxShadow: '0px 0px 0px 0px !important',
            '&:hover': {
              border: '1px solid rgba(231, 122, 80, 1)'
            }
          }}
        >
          {formData.servicesFile ? (
            <>
              <Typography
                sx={{
                  fontSize: 14,
                  color: '#333',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: '70%'
                }}
              >
                {formData.servicesFile.name}
              </Typography>
              <IconButton
                size='small'
                onClick={() =>
                  setFormData(prev => ({ ...prev, servicesFile: null }))
                }
                sx={{
                  color: '#E77A50',
                  textTransform: 'none',
                  fontSize: '16px',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  fontFamily: 'poppins'
                }}
              >
                View Sample File
              </IconButton>
            </>
          ) : (
            <Button
              component='label'
              sx={{
                color: '#E77A50',
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: 600,
                fontFamily: 'poppins'
              }}
            >
              UPLOAD
              <input
                hidden
                accept='.csv, .xlsx, .xls'
                type='file'
                onChange={e => {
                  const file = e.target.files?.[0]
                  if (file) {
                    const allowedExtensions = ['csv', 'xlsx', 'xls']
                    const fileExtension = file.name
                      .split('.')
                      .pop()
                      ?.toLowerCase()

                    if (
                      fileExtension &&
                      allowedExtensions.includes(fileExtension)
                    ) {
                      setFormData(prev => ({ ...prev, servicesFile: file }))
                    } else {
                      alert('Only .csv, .xlsx, and .xls files are allowed!')
                      e.target.value = '' // clear invalid file
                    }
                  }
                }}
              />
            </Button>
          )}
        </Box>
      </Box>

      {/* Store Configuration */}
      <Box gap={2} sx={{ display: 'flex', flexDirection: 'column', mt: 4 }}>
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 500,
            fontSize: 16,
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Store Configuration
        </Typography>

        <Grid container sx={{ display: 'flex', gap: 4 }}>
          <Grid item sx={{ flex: '0 0 47%' }}>
            <InputTextMui
              label='Store Contact no. / Store front end no.'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.storeContact || '- -'}
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                }
              }}
              onChange={e =>
                setFormData(prev => ({ ...prev, storeContact: e.target.value }))
              }
            />
          </Grid>

          <Grid item sx={{ flex: '0 0 23%' }}>
            <InputTextMui
              label='Call Centre Number (COCO)'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.callCentreCoco}
              valueType='number-positive-no-decimal' // ✅ Added this to restrict to numbers only
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                }
              }}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  callCentreCoco: e.target.value
                }))
              }
            />
          </Grid>

          <Grid item sx={{ flex: '0 0 23.5%' }}>
            <InputTextMui
              label='Call Centre Number (FOFO)'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.callCentreFofo}
              valueType='number-positive-no-decimal' // ✅ Added this to restrict to numbers only
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
                }
              }}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  callCentreFofo: e.target.value
                }))
              }
            />
          </Grid>
        </Grid>
      </Box>

      {/* Discount Configuration */}
      <Box gap={2} sx={{ display: 'flex', flexDirection: 'column', mt: 4 }}>
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 500,
            fontSize: 16,
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Discount Configuration
        </Typography>
        <Grid container sx={{ display: 'flex', gap: 4 }}>
          <Grid item sx={{ flex: '0 0 100%' }}>
            <InputTextMui
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Discount for First Customer (in %)
                  <Tooltip
                    title='Cannot be less than 20%'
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
                          height: '30px !important',
                          display: 'flex',
                          alignItems: 'center',
                          whiteSpace: 'nowrap',
                          '& .MuiTooltip-arrow': {
                            color: '#FFBFA6 !important'
                          }
                        }
                      }
                    }}
                  >
                    <IconButton sx={{ padding: 0, mb: 0.4 }}>
                      <Info size={20} color='#343330' />
                    </IconButton>
                  </Tooltip>
                </Box>
              }
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.firstCustomerDiscount}
              valueType='number-positive-no-decimal'
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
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
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  firstCustomerDiscount: e.target.value
                }))
              }
            />
          </Grid>

          <Grid item sx={{ flex: '0 0 48.2%' }}>
            <InputTextMui
              label='Discount Max Limit (in %)'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.discountMaxPercent}
              valueType='number-positive-no-decimal'
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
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
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  discountMaxPercent: e.target.value
                }))
              }
            />
          </Grid>

          <Grid item sx={{ flex: '0 0 48.5%' }}>
            <InputTextMui
              label='Discount Max Limit (Flat)'
              labelProps={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: 16,
                color: 'rgba(0, 0, 0, 1)'
              }}
              value={formData.discountMaxFlat}
              valueType='number-positive-no-decimal'
              sx={{
                height: 56,
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  color: '#000'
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
                  ₹
                </Typography>
              }
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  discountMaxFlat: e.target.value
                }))
              }
            />
          </Grid>
        </Grid>
      </Box>

      {/* Package Configuration */}
      <Box gap={2} sx={{ display: 'flex', flexDirection: 'column', mt: 4 }}>
        <Typography
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 500,
            fontSize: 16,
            color: 'rgba(0, 0, 0, 1)'
          }}
        >
          Package Configuration
        </Typography>

        <Stack direction='row' spacing={2}>
          {['T1', 'T2', 'T3', 'T4', 'T5'].map(tab => {
            const isSelected = formData.activePackage === tab
            return (
              <ButtonMui
                key={tab}
                fullWidth
                sx={{
                  fontFamily: 'Poppins',
                  fontWeight: 400,
                  fontSize: 16,
                  height: 49,
                  borderRadius: '12px',
                  textTransform: 'none',
                  color: 'rgba(0, 0, 0, 1)',
                  ...(isSelected
                    ? {
                        backgroundColor: 'rgba(231,122,80,0.1)',
                        border: '1px solid rgba(231,122,80,1)'
                      }
                    : {
                        backgroundColor: '#fff',
                        border: '2px solid #ccc'
                      }),
                  '&:hover': {
                    backgroundColor: isSelected
                      ? 'rgba(231,122,80,0.15)'
                      : '#f5f5f5'
                  }
                }}
                onClick={() =>
                  setFormData(prev => ({
                    ...prev,
                    activePackage: tab,
                    isPopularPackage: false // Turn OFF toggle when switching tabs
                  }))
                }
              >
                {tab}
              </ButtonMui>
            )
          })}
        </Stack>

        {/* Toggle */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
          <Typography sx={{ fontFamily: 'Poppins', fontSize: 16 }}>
            Default / Popular Packages
          </Typography>
          <AntSwitch
            checked={formData.isPopularPackage || false}
            onChange={(_, checked) => {
              setFormData(prev => ({
                ...prev,
                isPopularPackage: checked,
                packages: {
                  ...prev.packages,
                  [prev.activePackage]: checked
                    ? [
                        'Default Package 2000',
                        'Default Package 5000',
                        'Default Package 10000'
                      ]
                    : []
                }
              }))
            }}
          />
        </Box>

        {/* Packages - Only show when toggle is ON */}
        {formData.isPopularPackage && (
          <Box sx={{ mt: 2 }}>
            {(formData.packages?.[formData.activePackage] || []).map(
              (pkg, idx) => (
                <Box key={idx} sx={{ mb: 2 }}>
                  <Typography
                    sx={{
                      fontFamily: 'Poppins',
                      fontWeight: 400,
                      fontSize: 16,
                      mb: 1
                    }}
                  >
                    Package #{idx + 1}
                  </Typography>
                  <InputTextMui
                    placeholder='Enter package name'
                    placeholderProps={{ fontFamily: 'Poppins' }}
                    value={pkg}
                    sx={{
                      height: 56,
                      '& .MuiInputBase-input': {
                        fontFamily: 'Poppins',
                        fontWeight: 400,
                        fontSize: 16,
                        color: '#000'
                      }
                    }}
                    onChange={e => {
                      const updated = [
                        ...formData.packages[formData.activePackage]
                      ]
                      updated[idx] = e.target.value
                      setFormData(prev => ({
                        ...prev,
                        packages: {
                          ...prev.packages,
                          [prev.activePackage]: updated
                        }
                      }))
                    }}
                  />
                </Box>
              )
            )}
          </Box>
        )}

        {/* Add Package Button - Always show */}
        <ButtonMui
          buttonType='tertiary'
          startIcon={<Plus size={18} />}
          sx={{
            width: 'fit-content',
            border: '1px solid rgba(231, 122, 80, 1)',
            color: 'rgba(231, 122, 80, 1) !important',
            borderRadius: '8px',
            mt: 1,
            fontFamily: 'Poppins',
            fontWeight: '600 !important', // ✅ added
            fontSize: '14 !important', // ✅ added
            backgroundColor: 'rgba(231, 122, 80, 0.1)',
            '&:hover': {
              backgroundColor: 'rgba(231, 122, 80, 0.15)'
            }
          }}
          onClick={() => {
            setFormData(prev => {
              const active = prev.activePackage || 'T1'
              return {
                ...prev,
                packages: {
                  ...prev.packages,
                  [active]: [...(prev.packages?.[active] || []), '']
                },
                activePackage: active
              }
            })
          }}
        >
          Add Package
        </ButtonMui>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          mt: 4,
          justifyContent: 'flex-end'
        }}
      >
        <ButtonMui
          buttonType='tertiary'
          onClick={handleReset}
          sx={{
            fontFamily: 'Poppins',
            fontWeight: '600 !important', // ✅ added
            fontSize: '14 !important'
          }}
        >
          Reset
        </ButtonMui>

        <ButtonMui
          buttonType='primary'
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 600, // ✅ added
            fontSize: 14 // ✅ added
          }}
        >
          Save
        </ButtonMui>
      </Box>
    </Stack>
  )
}

export default StoreConfiguration
