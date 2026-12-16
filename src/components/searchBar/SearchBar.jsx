
import {  InputAdornment, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useTranslation } from "react-i18next";
import { useNavigate } from 'react-router';
import { useState } from 'react';

export default function SearchBar() {
    const navigate = useNavigate()
    const [query, setQuery] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const q = query.trim()
        navigate(q ? `/shopAll?search=${encodeURIComponent(q)}` : '/shop')
    }
    const {t} = useTranslation();
    return <>
        <form  onSubmit={handleSubmit} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <TextField  value={query} onChange={(e) => setQuery(e.target.value)}
         fullWidth size="small" placeholder={t('nav.searchPlaceholder')}  slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
                sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'background.default' } }}/>
        </form>
    </>
}