import React, { useState, useMemo, useEffect } from 'react'
import {
  Box,
  Stack,
  Typography,
  TextField,
  CircularProgress,
  InputAdornment,
  Checkbox
} from '@mui/material'
import debounce from 'lodash/debounce'
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui'
import CustomDialogMui from '@saleor/components/CustomDialogMui/CustomDialogMui'
import { makeStyles } from '@material-ui/core'
import { useStoreListDetailedQuery } from '../../_CommonComponents/NavbarNewUi/queriesStoreList'
import { MagnifyingGlass as MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass'

interface Store {
  id: string
  clientCode: string
  clientName: string
  storeAddress?: {
    city?: string
    postalCode?: string
    streetAddress1?: string
    streetAddress2?: string
    countryArea?: string
  }
}

interface OpenDialogProps {
  enable: boolean
  title?: string | null
  message?: string | null
  dialog: string | null
  submit?: () => void
  closeDialog?: () => void
  props?: Record<string, any>
}

interface SelectStorePopUpProps {
  openDialog: OpenDialogProps
  setOpenDialog: React.Dispatch<React.SetStateAction<OpenDialogProps>>
  handleClose: () => void
  setSelectedStores: React.Dispatch<React.SetStateAction<Store[]>>
  selectedStores: Store[]
}

const useStyles = makeStyles({
  buttonStyling: {
    padding: '0.5rem 0.1rem !important',
    borderRadius: '0.7rem !important',
    fontSize: '14px !important',
    fontFamily: 'Poppins !important'
  }
})

const SelectStorePopUp: React.FC<SelectStorePopUpProps> = ({
  openDialog,
  handleClose,
  setSelectedStores,
  selectedStores
}) => {
  const classes = useStyles()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStoreIds, setSelectedStoreIds] = useState<string[]>([])

  // ✅ Restore selected ids when reopening
  useEffect(() => {
    if (openDialog.enable) {
      setSearchTerm('')
      setSelectedStoreIds(selectedStores.map(s => s.id))
    }
  }, [openDialog.enable, selectedStores])

  // ✅ Debounced search logic
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value)
      }, 500),
    []
  )

  const {
    data: storeListing,
    loading,
    error
  } = useStoreListDetailedQuery({
    displayLoader: true,
    variables: {
      first: 100, // always fetch 100
      filter: searchTerm ? { search: searchTerm } : {}
    }
  })

  const stores: Store[] =
    storeListing?.clients?.edges?.map((e: any) => ({
      id: e.node.id,
      clientCode: e.node.clientCode,
      clientName: e.node.clientName,
      storeAddress: e.node.storeAddress
    })) || []

  // ✅ Merge fetched stores with already selected ones (ensures they always appear)
  const mergedStores = useMemo(() => {
    const map = new Map<string, Store>()
    ;[...stores, ...selectedStores].forEach(s => map.set(s.id, s))
    return Array.from(map.values())
  }, [stores, selectedStores])

  // ✅ Apply filtering
  const filteredStores = useMemo(() => {
    if (!searchTerm || !searchTerm.trim()) return mergedStores

    const normalize = (s = '') =>
      s
        .toString()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim()

    const tokens = normalize(searchTerm).split(/\s+/).filter(Boolean)
    if (tokens.length === 0) return mergedStores

    return mergedStores.filter(store => {
      const searchable = [
        `${store.clientCode} '-' ${store.clientName}`,
        store.storeAddress?.streetAddress1,
        store.storeAddress?.streetAddress2,
        store.storeAddress?.city,
        store.storeAddress?.postalCode,
        store.storeAddress?.countryArea
      ]
        .filter(Boolean)
        .join(' ')

      const normalizedSearchable = normalize(searchable)
      return tokens.every(t => normalizedSearchable.includes(t))
    })
  }, [searchTerm, mergedStores])

  // ✅ Always put selected stores on top
  const sortedStores = useMemo(() => {
    return [...filteredStores].sort((a, b) => {
      const aSelected = selectedStoreIds.includes(a.id)
      const bSelected = selectedStoreIds.includes(b.id)
      if (aSelected && !bSelected) return -1
      if (!aSelected && bSelected) return 1
      return 0
    })
  }, [filteredStores, selectedStoreIds])

  const handleSubmit = () => {
    const selected = mergedStores.filter(s => selectedStoreIds.includes(s.id))
    setSelectedStores(selected)
    handleClose()
  }

  return (
    <CustomDialogMui
      open={openDialog?.enable}
      title={
        <Typography 
  fontSize={20} 
  fontFamily='Poppins' 
  fontWeight={600} 
  sx={{ color: 'rgba(0,0,0,1)' }}
>
  Select Store
</Typography>

      }
      handleClose={handleClose}
      actions={
        <Stack direction='row' spacing={2} sx={{ mt: 2, mb: 1 }}>
          <ButtonMui
            variant='outlined'
            onClick={handleClose}
            className={classes.buttonStyling}
            sx={{
              backgroundColor: 'white',
              color: 'black',
              border: '1px solid black',
              minWidth: '90px',
              '&:hover': { backgroundColor: '#fff', border: '1px solid black' , color: 'rgba(0,0,0,1)' }
            }}
          >
            Cancel
          </ButtonMui>

          <ButtonMui
            variant='contained'
            onClick={handleSubmit}
            className={classes.buttonStyling}
            sx={{ minWidth: '90px' }}
          >
            Save
          </ButtonMui>
        </Stack>
      }
      sx={{
        '& .MuiPaper-root': {
          borderRadius: '20px',
          border: '2px solid #E7E7E7',
          minWidth: { md: '27rem' },
          maxWidth: '40rem',
          display: 'flex',
          flexDirection: 'column'
        },
        '& .MuiDialogTitle-root': { marginBottom: '0.25rem' },
        '& .MuiDialogContent-root': {
          paddingTop: '0.5rem',
          paddingBottom: '1rem'
        },
        '& .MuiListItem-root': { paddingLeft: 1, paddingRight: 0 }
      }}
    >
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 0, pb: 2 }}>
        <TextField
          placeholder='Search Store by Code, name, address'
          variant='outlined'
          fullWidth
          onChange={e => debouncedSearch(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position='end'>
                <MagnifyingGlassIcon width={20} height={20} />
              </InputAdornment>
            )
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
              height: 40,
              fontSize: '14px',
              fontWeight: 400,
              marginBottom: 1,
              fontFamily: 'Poppins !important',
              '& fieldset': { borderColor: 'black' },
              '&:hover fieldset': { borderColor: '#E77A50' },
              '&.Mui-focused fieldset': { borderColor: 'black' }
            }
          }}
        />

        <Box sx={{ flex: 1, width: '100%', overflowY: 'auto', borderRadius: '8px' }}>
          {loading ? (
            <Box display='flex' justifyContent='center' alignItems='center' minHeight='200px'>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography color='error' textAlign='center' p={3}>
              Error loading stores
            </Typography>
          ) : filteredStores.length === 0 ? (
            <Box display='flex' alignItems='center' justifyContent='center' minHeight='200px' py={4}>
              <Typography color='text.secondary'>No stores available</Typography>
            </Box>
          ) : (
            <Stack spacing={1}>
              {/* ✅ No Store option */}
              {!searchTerm && (
                <>
                  <Stack direction='row' justifyContent='space-between' alignItems='center'>
                    <Box>
                      <Typography fontSize='14px' fontWeight={600} fontFamily='Poppins' sx={{ color: 'rgba(0,0,0,1)' }}>
                        No Store
                      </Typography>
                      <Typography fontSize='12px' color='text.secondary'>
                        No store will be selected
                      </Typography>
                    </Box>
                    <Checkbox
                      checked={selectedStoreIds.length === 0}
                      onChange={() => setSelectedStoreIds([])}
                      sx={{
                        color: '#B0B0B0',
                        '&.Mui-checked': { color: 'rgba(231,122,80,1)' }
                      }}
                    />
                  </Stack>

                  <Stack direction='row' justifyContent='space-between' alignItems='center'>
                    <Box>
                      <Typography fontSize='14px' fontWeight={600} fontFamily='Poppins' sx={{ color: 'rgba(0,0,0,1)' }}>
                        All Stores
                      </Typography>
                      <Typography fontSize='12px' color='text.secondary'>
                        Will be Applicable For All Stores
                      </Typography>
                    </Box>
                    <Checkbox
                      checked={selectedStoreIds.length === mergedStores.length && mergedStores.length > 0}
                      onChange={() =>
                        setSelectedStoreIds(
                          selectedStoreIds.length === mergedStores.length && mergedStores.length > 0
                            ? []
                            : mergedStores.map(s => s.id)
                        )
                      }
                      sx={{
                        color: '#B0B0B0',
                        '&.Mui-checked': { color: 'rgba(231,122,80,1)' }
                      }}
                    />
                  </Stack>
                </>
              )}

              {/* ✅ Individual Stores */}
              {sortedStores.map(store => {
                const address = store.storeAddress
                  ? `${store.storeAddress.streetAddress1 || ''} ${store.storeAddress.streetAddress2 || ''}, ${store.storeAddress.city || ''}, ${store.storeAddress.postalCode || ''}, ${store.storeAddress.countryArea || ''}`
                  : 'No address available'

                return (
                  <Stack key={store.id} direction='row' justifyContent='space-between' alignItems='center'>
                    <Box>
                      <Typography fontWeight={600} fontSize='14px' fontFamily='Poppins' sx={{ color: 'rgba(0,0,0,1)' }}>
                        {store.clientCode} – {store.clientName}
                      </Typography>
                      <Typography fontSize='12px' color='text.secondary'>
                        {address}
                      </Typography>
                    </Box>
                    <Checkbox
                      checked={selectedStoreIds.includes(store.id)}
                      onChange={() =>
                        setSelectedStoreIds(prev =>
                          prev.includes(store.id)
                            ? prev.filter(id => id !== store.id)
                            : [...prev, store.id]
                        )
                      }
                      sx={{
                        color: '#B0B0B0',
                        '&.Mui-checked': { color: 'rgba(231,122,80,1)' }
                      }}
                    />
                  </Stack>
                )
              })}
            </Stack>
          )}
        </Box>
      </Box>
    </CustomDialogMui>
  )
}

export default SelectStorePopUp
