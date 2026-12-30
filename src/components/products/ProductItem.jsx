import { Box, Button, Card, CardMedia, Chip, IconButton, Typography, Rating } from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import {  Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import {UseAuthStore} from '../../store/UseAuthStore'
import UseAddToCart from '../hooks/UseAddToCart'
import { toast } from 'react-toastify'


export default function ProductItem({ product }) {
  const { id, image, name, price, rate, discount, finalPrice } = product
  const { t } = useTranslation()
  const navigate = useNavigate()
  const token = UseAuthStore((state) => state.Token)
  const { mutate: addToCart, isPending } = UseAddToCart()
  const outOfStock = product.quantity === 0
  const handleAddToCart =()=>{
              if(!token){
                  console.log(token);
                  toast.info(t('product.loginFirst'))
                  navigate('/auth/login');
                  return;
              }
              
                  addToCart({productId: id, count: 1},{
                      onSuccess :()=>{
                          toast.success(t('product.addedToCart'));
                      },
                      onError:(error)=>{
                          console.log(error.message);
                          toast.error(error.message || t('product.addedToCartError'));                    }
                  });

          }
  return <>
  <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 4, border: 1, borderColor: 'divider', boxShadow: 'none', transition: 'all 0.3s ease',
      '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(1, 28, 64, 0.10)' } }}>

    <Box sx={{ position: 'relative', p: 3 }}>
      <Link to={`/products/${id}`} style={{ textDecoration: 'none' }}>
          <CardMedia component="img" image={image} alt={name || 'Product'} sx={{ height: { xs: 130, md: 190 }, objectFit: 'contain' }} />
      </Link>   
      {discount > 0 && (
          <Chip size="small" color="error" label={`-${discount}%`} sx={{ position: 'absolute', top: 12, left: 12, fontWeight: 600 }} />
        )} 
      <IconButton aria-label="Add to wishlist" size="small" sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'background.paper', '&:hover': { bgcolor: 'background.paper' } }}>
        <FavoriteBorderIcon fontSize="small" />
      </IconButton>
    </Box>
    <Box sx={{ p: 2 }}>
      <Typography variant="body2" color="text.primary"  sx={{  overflow: 'hidden', minHeight: 40, color: 'text.primary', textDecoration: 'none', fontWeight: 600 }}>
         {name}
      </Typography>
      {rate > 0 && <Rating value={rate} readOnly size="small" precision={0.5} />}
      <Typography variant="body1" sx={{ fontWeight: 700, mt: 0.5, color: 'primary.main' }}>
          ${Number(finalPrice ?? price).toFixed(2)}
          {discount > 0 && (
            <Typography component="span" variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through', ml: 1, fontWeight: 400 }}>
              ${Number(price).toFixed(2)}
            </Typography>
          )}
      </Typography>
    </Box>
    <Box sx={{ p: 3 }}>
        <Button fullWidth size="small" startIcon={<ShoppingBagOutlinedIcon />} onClick={handleAddToCart} disabled={isPending || outOfStock}
          sx={{ borderRadius: 2, py: 1, color: 'primary.light', bgcolor:'primary.main',fontSize: { xs: '0.8rem', md: '1rem' } ,'&:hover': { bgcolor: 'primary.main' } }}>
          {outOfStock ? t('product.outOfStock') : t('product.addToCart')}
        </Button>
      </Box>

    
  </Card>

  </>
}