
import { Box, InputAdornment, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useTranslation } from "react-i18next";

export default function SearchBar() {
    const {t} = useTranslation();
    return <>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <TextField fullWidth size="small" placeholder={t('nav.searchPlaceholder')}  slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
                sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'background.default' } }}/>
        </Box>
    </>
}