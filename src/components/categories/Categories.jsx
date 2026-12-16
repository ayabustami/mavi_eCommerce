import { CircularProgress, Alert, Typography, Box } from '@mui/material';
import CategoryItem from './CategoryItem';
import { useTranslation } from 'react-i18next';
import useHome from '../hooks/GetHome';

export default function Categories() {
    const { t } = useTranslation();
    const { home, isLoading, error } = useHome();
    if (isLoading) return <CircularProgress />;
    if (error) return <Alert severity="error">Error loading Categories</Alert>;

    return <>
        <Box sx={{ py: 3 }}>
            <Box sx={{ display: 'flex',  justifyContent: 'space-between',  alignItems: 'center',  mb: 2  }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {t('categories.shopBycategories')}
                </Typography>

                <Typography variant="caption" sx={{ cursor: 'pointer' }}> View All → </Typography>
            </Box>

            <Box  sx={{ display: { xs: 'flex', md: 'grid' }, gridTemplateColumns: { md: 'repeat(4, minmax(0, 1fr))' }, gap: 2, overflowX: { xs: 'auto', md: 'visible' },
            scrollSnapType: { xs: 'x mandatory', md: 'none' }, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none'}}}>
                            {home?.categories.map((category) => (
                                      <CategoryItem key={category.id} Category={category} />
                                      ))}
            </Box>
        </Box>
    
    </>
    }