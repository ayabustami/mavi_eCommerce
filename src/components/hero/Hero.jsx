import { Box, Button, Typography } from '@mui/material'
import { Link } from 'react-router'
import heroImg from '../../assets/hero/hero.webp'

export default function Hero() {
  return (
    <Box
      sx={{ display: 'grid',  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, bgcolor: 'background.paper', borderRadius: 4, overflow: 'hidden', boxShadow: 1, mb: 6,}}>
      <Box sx={{ p: { xs: 4, md: 10 }, display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center' }}>
        <Typography variant="caption" color="primary">
          Curated 2024 Marketplace Launch
        </Typography>
        <Typography variant="h1">
          Mindfully Curated Living & Daily Essentials
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Discover premium quality essentials, handcrafted homeware, and everyday luxuries designed for modern living.
        </Typography>
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Button component={Link} to="/" variant="contained">
            Shop Now
          </Button>
          <Button variant="outlined" color="inherit">
            Browse Categories
          </Button>
        </Box>
        <Box sx={{ display: 'flex', gap: 10, borderTop: '1px solid', borderColor: 'divider', pt: 4 }}>
          <Box>
            <Typography variant="h3">4,200+</Typography>
            <Typography variant="caption" color="text.secondary">Curated Goods</Typography>
          </Box>
          <Box>
            <Typography variant="h3">100%</Typography>
            <Typography variant="caption" color="text.secondary">Verified Makers</Typography>
          </Box>
          <Box>
            <Typography variant="h3">30-Day</Typography>
            <Typography variant="caption" color="text.secondary">Mindful Returns</Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ display: { xs: 'none', md: 'block' }, p: 6 }}>
        <Box component="img"  src={heroImg} alt="Hero" sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 3 }}/>
      </Box>
    </Box>
  )
}