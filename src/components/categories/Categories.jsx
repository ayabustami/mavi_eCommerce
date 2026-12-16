import { CircularProgress, Alert, Typography, Box ,Link} from '@mui/material';
import CategoryItem from './CategoryItem';
import { useTranslation } from 'react-i18next';
import useHome from '../hooks/GetHome';
import { Link as CLink} from 'react-router';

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

                <Typography variant="caption" component={CLink} to='/categories'  color="primary"  sx={{ cursor: 'pointer' , textDecoration: 'none'}}> {t('categories.viewAll')} </Typography>
            </Box>

             <Box sx={{display: 'flex', gap: 4, overflowX: 'auto', pt: 1, pb: 3,
                                scrollSnapType: 'x mandatory',
                                '&::-webkit-scrollbar': { height: '6px' },
                                '&::-webkit-scrollbar-thumb': { bgcolor: 'primary.main', borderRadius: 3 },
                            }}>
                            {home?.categories.map((category) => (
                                <Box key={category.id} sx={{ flex: '0 0 250px', scrollSnapAlign: 'start' }}>
                                      <CategoryItem key={category.id} Category={category} />
                                      </Box>
                                      ))}
            </Box>
        </Box>
    
    </>
    }