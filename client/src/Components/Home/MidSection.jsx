import { Box, styled, Grid } from '@mui/material'

const Component = styled(Box)(({ theme }) => ({
  marginTop: '10px',
  [theme.breakpoints.down('sm')]: {
    marginTop: '5px',
  },
}))

const SectionImage = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
})

function MidSection() {
  return (
    <Component>
      <Grid container spacing={2}>
        <Grid item lg={2} md={2} sm={12} xs={12}>
          <Box sx={{ backgroundColor: '#fff', padding: '12px' }}>
            <SectionImage
              src="https://rukminim1.flixcart.com/flap/464/728/image/6220c1b6d15f558c.jpg?q=50"
              alt="Left Banner"
            />
          </Box>
        </Grid>
        <Grid item lg={10} md={10} sm={12} xs={12}>
          <Box sx={{ backgroundColor: '#fff', padding: '12px' }}>
            <SectionImage
              src="https://rukminim1.flixcart.com/flap/1680/728/image/9878195199b390d7.jpg?q=50"
              alt="Right Banner"
            />
          </Box>
        </Grid>
      </Grid>
    </Component>
  )
}

export default MidSection
