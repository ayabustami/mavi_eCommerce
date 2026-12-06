
import { Box, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useTranslation } from "react-i18next";

export default function SearchBar() {
    const {t} = useTranslation();
    return <>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <TextField fullWidth size="small" placeholder={t('nav.searchPlaceholder')}  sx={{ bgcolor: 'rgba(241, 251, 255, 0.85)' } }/>
            <SearchIcon fontSize="small" />
        </Box>
    </>
}