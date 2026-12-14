import { CircularProgress, Alert, Typography, Box } from '@mui/material';
import ProductItem from '../products/ProductItem'
import { useTranslation } from "react-i18next";
import useHome from '../hooks/GetHome';

export default function BestSellers() {
    const { t } = useTranslation();
    const {data: home, isLoading, error } = useHome();

    if (isLoading) return <CircularProgress />;
    if (error) return <Alert severity="error">Error loading products</Alert>;

    const bestSellers = home?.bestSellers ?? [];
    if (!bestSellers.length) return null;

    return <>
        <Box sx={{ py: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {t('home.deals')}
                </Typography>
                <Typography variant="caption" color="primary" sx={{ cursor: 'pointer' }}>
                    {t('product.viewAll')}
                </Typography>
            </Box>

            <Box sx={{
                display: 'flex', gap: 4, overflowX: 'auto', pb: 3,
                scrollSnapType: 'x mandatory',
                '&::-webkit-scrollbar': { height: '6px' },
                '&::-webkit-scrollbar-thumb': { bgcolor: 'primary.main', borderRadius: 3 },
            }}>
                {bestSellers.map((product) => (
                    <Box key={product.id} sx={{ flex: '0 0 250px', scrollSnapAlign: 'start' }}>
                        <ProductItem product={product} />
                    </Box>
                ))}
            </Box>
        </Box>
    </>
}