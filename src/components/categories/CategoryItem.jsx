import { Box, Card, CardMedia, Typography } from '@mui/material'
import { Link } from 'react-router'
import categoryImg from  '../../assets/Category.jpg'
export default function CategoryItem({ Category }) {
  const {  name ,image  } = Category

  return <>
    <Link to={`/`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
       <Card sx={{ borderRadius: 4, boxShadow: '3px 3px 3px 3px rgba(1, 28, 64, 0.08)', transition: 'all 0.5s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(1, 28, 64, 0.10)' } }}>
          <Box sx={{ p: 5 }}>
            <CardMedia component="img" image={Category.image || categoryImg} alt={name || 'Category'}
              sx={{ objectFit: 'cover', aspectRatio: '1 / 1', borderRadius: 2 }} />
          </Box>

         <Box sx={{ px: 5, pb: 4 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{name}</Typography>
            <Typography variant="caption" color="error">ProductsCount</Typography>
        </Box>
      </Card>
      </Link>
  </>
}