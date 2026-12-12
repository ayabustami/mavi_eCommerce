import { ListItemButton ,ListItemIcon ,List, ListItemText, Divider, Paper, Button, Stack, Avatar, Box ,Typography } from '@mui/material'
import { Navigate, NavLink } from 'react-router'
import LogoutIcon from '@mui/icons-material/Logout';
import { UseAuthStore } from '../../store/UseAuthStore';
import useProfile from '../../components/hooks/GetProfile';
import { useTransition } from 'react';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import LockResetOutlinedIcon from '@mui/icons-material/LockResetOutlined';

const navLinkSx = {
    borderRadius: 2,
    mb: 1,
    py: 1.5,
    px: 3,
    flexShrink: 0,
    width: { xs: 'auto', md: '100%' },
    whiteSpace: 'nowrap',
    color: 'text.secondary',
    '&:hover': { color: 'primary.main', bgcolor: 'action.hover' },
    '&.active': {
        color: 'primary.main',
        bgcolor: 'action.selected',
        '& .MuiListItemText-primary': { fontWeight: 600 },
    },
}
export default function ProfileSideBar() {
    const logout = UseAuthStore((state) => state.logout);
    const { data } = useProfile()
    console.log(data)
    const { t } = useTransition()
   


   
   
    return <>
    <Paper sx={{ p: 4, borderRadius: 4 }}>

        <Stack direction="row" sx={{ alignItems: 'center', gap: 3 }}>
            <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main' }}>
                {data?.fullName?.slice(0, 2).toUpperCase()}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
                <Typography variant="h3" noWrap>{data?.fullName}</Typography>
                <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>{data?.email}</Typography>
            </Box>
        </Stack>
        <Divider sx={{ my: 4 }} />


            <List disablePadding sx={{ display: { xs: 'flex', md: 'block' }, gap: 1, overflowX: 'auto' }}>
                <ListItemButton component={NavLink} end sx={navLinkSx  } to="/profile">
                    <ListItemIcon><PermIdentityIcon   sx={{ color: 'text.secondary','.active &': {color: 'primary.main'}}} fontSize="medium"/></ListItemIcon>
                    <ListItemText primary="Personal Information"/>
                </ListItemButton>
                <ListItemButton component={NavLink} sx={navLinkSx} to="/profile/orders">
                    <ListItemIcon><Inventory2OutlinedIcon   sx={{ color: 'text.secondary','.active &': {color: 'primary.main'}}} fontSize="medium"/></ListItemIcon>
                    <ListItemText primary="My Order"/>
                </ListItemButton>
                <ListItemButton component={NavLink} sx={navLinkSx} to="/profile/addresses">
                    <ListItemIcon><FmdGoodOutlinedIcon   sx={{ color: 'text.secondary','.active &': {color: 'primary.main'}}} fontSize="medium"/></ListItemIcon>
                    <ListItemText primary="My Addresses"/>
                </ListItemButton>
                <ListItemButton component={NavLink} sx={navLinkSx} to="/profile/wishlist">
                    <ListItemIcon><FavoriteBorderOutlinedIcon   sx={{ color: 'text.secondary','.active &': {color: 'primary.main'}}} fontSize="medium"/></ListItemIcon>
                    <ListItemText primary="My Wishlist"/>
                </ListItemButton>
                <ListItemButton component={NavLink} sx={navLinkSx} to="/auth/reset-password">
                    <ListItemIcon><LockResetOutlinedIcon   sx={{ color: 'text.secondary','.active &': {color: 'primary.main'}}} fontSize="medium"/></ListItemIcon>
                    <ListItemText primary="Change Password"/>
                </ListItemButton>
                <Divider/>
                <Button  onClick={logout}  >
                    <LogoutIcon sx={{ mr: 1 }} />
                    <ListItemText primary="logout" />
                </Button>
            </List>
    </Paper>    
    </>
  
}
