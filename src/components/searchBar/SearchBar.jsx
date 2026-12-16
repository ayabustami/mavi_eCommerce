import { Box, InputAdornment, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router'

export default function SearchBar() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const search = searchParams.get('search') || ''

    const handleSubmit = (e) => {
        e.preventDefault()
        const q = new FormData(e.currentTarget).get('search').trim()
        navigate(q ? `/shopAll?search=${encodeURIComponent(q)}` : '/shopAll')
    }

    return <>
                <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
                    <TextField key={search} name="search" defaultValue={search}
                        fullWidth size="small" placeholder={t('nav.searchPlaceholder')}
                        slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
                        sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'background.default' } }} />
                </Box>
            </>
}