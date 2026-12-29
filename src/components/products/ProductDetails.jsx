
import {  useNavigate, useParams } from 'react-router';
import useProductDetails from '../hooks/GetProductDetails';
import {Box, Grid, Typography, CircularProgress, Alert, Stack,Paper ,Chip,Rating ,Divider } from '@mui/material';
import UseAddToCart from '../hooks/UseAddToCart';
import { UseAuthStore } from '../../store/UseAuthStore'
import {  toast } from 'react-toastify';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Button from '@mui/material/Button';  
import { useState } from 'react'

import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import AutorenewIcon from '@mui/icons-material/Autorenew'
import { useTranslation } from 'react-i18next'
import ReviewsItem from './ReviewsItem';
import RelatedProducts from '../relatedProducts/RelatedProducts';


export default function ProductDetails() {

    const { id } = useParams();
    const { t } = useTranslation(); 
    const token = UseAuthStore((state)=>state.Token);
    const navigate = useNavigate();
    const { product, isLoading, error } = useProductDetails(id);
 
    const { mutate: addToCart, isPending } = UseAddToCart();
    const [quantity, setQuantity] = useState(1);
    const inStock=product.quantity >0;
    const total = (Number(product.price) * quantity).toFixed(2);

    console.log(product)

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
            
                addToCart({productId: id, count: quantity},{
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
            <Grid container spacing={6} sx={{  alignItems: 'stretch'}}>
                <Grid size={{ xs: 12, md: 7 }} sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ bgcolor: 'background.paper', borderRadius: 4, overflow: 'hidden' }} >
                        <Box component="img" src={product.image}  alt={product.name}
                            sx={{  width: '100%', height: { xs: 300, md: 480 }, objectFit: 'contain', p: 2 }} />
                    </Box>
                    <Box sx={{ flexGrow: 1, display: 'grid', alignItems: 'center',  gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, mt: 4, p: 4, bgcolor: 'background.paper', borderRadius: 3}}>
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
                <Grid size={{ xs: 12, md: 5 }}>
                    <Paper sx={{ p: 6, borderRadius: 4, height: '100%',flexDirection: 'column', display: 'flex' , justifyContent:"space-between"}}>
                        <Typography variant="h2" >{product.name}</Typography>
                    <Stack direction="row" sx= {{alignItems:"center",gap:1, mt:2 }}>
                        <Rating value={product.rate || 0} readOnly size="small" precision={0.5}/>
                        <Typography color="primary" variant="caption">
                            ({product.reviews?.length || 0} {t('product.reviews')})
                        </Typography>
                    </Stack>
                    <Typography variant="h2" color="primary" sx={{ mt: 3 }}>
                        ${product.price}
                    </Typography>
                    <Chip size="small" sx={{ mt: 2 ,alignSelf: 'flex-start'}} label={inStock ? t('product.inStock') : t('product.outOfStock')}
                            color={inStock  ?"success":"error"}>
                    </Chip>
                    <Typography variant="body2" sx={{color:"text.secondary",  mt:3}}>{product.description}</Typography>

                    <Box sx={{ mt: 'auto', pt: 4 }}>
                    <Divider sx={{ my: 4 }} />
                    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="caption" color="text.secondary">
                        {t('product.quantity')}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
                            <IconButton size="small" onClick={() => setQuantity(quantity - 1)} disabled={quantity <= 1}>
                                <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Typography sx={{ px: 2 }}>{quantity}</Typography>
                            <IconButton  size="small"   onClick={() => setQuantity(quantity + 1)}  disabled={quantity >= product.quantity}>
                                <AddIcon fontSize="small" />
                            </IconButton>
                            </Box>
                    </Stack>

                  {inStock && product.quantity <= 10 && ( 
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                        {t('product.onlyLeft', { count: product.quantity })}
                    </Typography>           
                    )}
                    <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                        <Button  variant="contained" size="large" disabled={!inStock || isPending} onClick={handleAddToCart}  startIcon={<ShoppingBagOutlinedIcon /> } sx={{ flex: 1,gap:2 }}>
                            {t('product.addToCart')} • ${total}
                        </Button>
                        <IconButton sx={{ border: 1, borderColor: 'divider', borderRadius: 2 }}>
                            <FavoriteBorderIcon />
                        </IconButton>
                    </Stack>
                    </Box>
                   </Paper>
                </Grid>


            </Grid>   
            <ReviewsItem  reviews={product.reviews } rate={product.rate} />
            <RelatedProducts categoryId={product.categoryId } currentId={product.id} />

         </Box>
    </Box>
                
        </>
        }