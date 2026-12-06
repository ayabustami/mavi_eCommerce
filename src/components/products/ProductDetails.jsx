
import {  useNavigate, useParams } from 'react-router';
import useProductDetails from '../hooks/GetProductDetails';
import {Box,Paper, Grid, Typography, CircularProgress, Alert, Rating, Button, Divider, Chip, Stack } from '@mui/material';
import ReviewsItem from './ReviewsItem';
import UseAddToCart from '../hooks/UseAddToCart';
import { UseAuthStore } from '../../store/UseAuthStore'
import {  toast } from 'react-toastify';
import { useState } from 'react'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import AutorenewIcon from '@mui/icons-material/Autorenew'
import { useTranslation } from 'react-i18next'
import IconButton from '@mui/material/IconButton';

export default function ProductDetails() {

    const { id } = useParams();
    const { t } = useTranslation(); 
    const token = UseAuthStore((state)=>state.Token);
    const [quantity, setQuantity] = useState(1)
    const navigate = useNavigate();
    const { product, isLoading, error } = useProductDetails(id);
 
    const { mutate: addToCart, isPending } = UseAddToCart();

    

    if (isLoading) {
        return <>
            <Box display="flex" sx={{justifyContent: "center" , mt:10}}>
                <CircularProgress />
            </Box>
        </>
    }

    if (error) {
        return <>
            <Alert severity="error">
                {error.message}
            </Alert>
        </>
    }

    const handleAddToCart =()=>{
            if(!token){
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
                        toast.error(error.message || t('product.addedToCartError'));                    }
                });

        }
    if (!product) return null;

    return <>                   
    <Box sx={{bgcolor: 'background.default', pt:35, pb:10, px:{ xs: 2, md: 10 }}}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
            <Grid container spacing={6}>
                <Grid size={{ xs: 12, md: 7 }}>
                    <Box sx={{ bgcolor: 'background.paper', borderRadius: 4, overflow: 'hidden' }} >
                        <Box component="img" src={product.image}  alt={product.name}
                            sx={{  width: '100%', height: { xs: 300, md: 480 }, objectFit: 'contain', p: 2 }} />
                    </Box>
                    <Box sx={{ display: 'grid',  gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, mt: 4, p: 4, bgcolor: 'background.paper', borderRadius: 3}}>
                        <Stack sx={{ alignItems: 'center', textAlign: 'center', gap: 1 }}>
                            <LocalShippingOutlinedIcon/>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('product.freeShipping')}</Typography>
                            <Typography variant="caption" color="text.secondary">{ t('product.freeShippingText') }</Typography>
                        </Stack>
                        <Stack sx={{ alignItems: 'center', textAlign: 'center', gap: 1 }}>
                            <VerifiedOutlinedIcon/>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('product.authenticCraft')}</Typography>
                            <Typography variant="caption" color="text.secondary">{ t('product.authenticCraftText') }</Typography>
                        </Stack>
                        <Stack sx={{ alignItems: 'center', textAlign: 'center', gap: 1 }}>
                            <AutorenewIcon  color="primary"/>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('product.returns')}</Typography>
                            <Typography variant="caption" color="text.secondary">{ t('product.returnsText') }</Typography>
                        </Stack>
                    </Box>
                </Grid>

              
            </Grid>   
        </Box>
    </Box>
                
        </>
        }
