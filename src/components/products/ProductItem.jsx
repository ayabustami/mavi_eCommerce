import { Box, Button, Card, CardMedia, IconButton, Typography, Rating } from '@mui/material'
import { Link } from 'react-router'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import {UseAuthStore} from '../../store/UseAuthStore'
import UseAddToCart from '../hooks/UseAddToCart'
import { toast } from 'react-toastify'


export default function ProductItem({ product }) {
  const { id, image, name, price, rate } = product
  const { t } = useTranslation()
  const navigate = useNavigate()
  const token = UseAuthStore((state) => state.Token)
  const { mutate: addToCart, isPending } = UseAddToCart()
  const handleAddToCart =()=>{
              if(!token){
                  console.log(token);
                  toast.info(t('product.loginFirst'))
                  navigate('/auth/login');
                  return;
              }
              
                  addToCart(id,{
                      onSuccess :()=>{
                          toast.success(t('product.addedToCart'));
                      },
                      onError:(error)=>{
                          console.log(error.message);
                          toast.error(error.message || t('product.errorAddingToCart'));                    }
                  });

          }
  return <>
  <Card sx={{ borderRadius: 4, boxShadow: '3px 3px 3px 3px rgba(1, 28, 64, 0.08)' , transition: 'all 0.5s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 24px rgba(1, 28, 64, 0.10)'}}}>
    <Link to={`/products/${id}`} style={{ textDecoration: 'none' }}>
        <Box sx={{ position: 'relative' ,padding:5}}>
          <CardMedia component="img" image={image} alt={name || 'Product'} sx={{ objectFit: 'cover' }} />
          <IconButton aria-label="Add to wishlist" size="small" sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'background.paper', '&:hover': { bgcolor: 'background.paper' } }}>
            <FavoriteBorderIcon fontSize="small" />
          </IconButton>
        </Box>
        <Box sx={{ p: 2 }}>
          <Typography variant="body2" color="text.primary" sx={{ fontWeight: 500 }}>
            {name}
          </Typography>

          <Rating value={rate || 0} readOnly size="small"  precision={.5} />

          <Typography variant="body1" color="text.primary" sx={{ fontWeight: 600, mt: 0.5 }}>
            ${Number(price).toFixed(2)}
          </Typography>

         
        </Box> 
    </Link>
    <Box sx={{ px: 2 }}>
           <Button   startIcon={<ShoppingBagOutlinedIcon />} onClick={handleAddToCart} disabled={isPending} sx={{  width:'90%',display:'flex',mx:'auto',justifyContent: 'center',borderRadius:3 , my: 3, p:2 , bgcolor: 'background.paper', color: 'primary.main',boxShadow: '3px 3px 3px 3px rgba(1, 28, 64, 0.08)', '&:hover': { bgcolor: 'background.paper',boxShadow: 'none' } }} >
            {t('product.addToCart')}
          </Button>
    </Box>
  </Card>

  </>
}