import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'

export const Loader = () => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
      <CircularProgress color="primary" />
    </Box>
  )
}
