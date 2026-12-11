import { ListItemButton  ,List, ListItemText, Divider, Paper, Button } from '@mui/material'
import { NavLink } from 'react-router'
import LogoutIcon from '@mui/icons-material/Logout';
import { UseAuthStore } from '../../store/UseAuthStore';


export default function ProfileSideBar() {
    const logout = UseAuthStore((state) => state.logout);
    const navLinkSx = {
        color: 'primary.main',
        borderRadius:3,
        py: 1.75,
        px: 0.5,
        borderBottom: '2px solid transparent',
        '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
        '&.active, &.current': { color: 'text.primary', bgcolor: 'primary.light' , fontWeight: 800,},
    }
   
    return <>
    <div>PrifileSideBar</div>
    <Paper sx={{ p: 4 }}>
        <List >
            <ListItemButton component={NavLink}  end sx={navLinkSx  } to="/profile">
                <ListItemText primary="personal information"/>
            </ListItemButton>
            <ListItemButton component={NavLink} sx={navLinkSx} to="/profile/orders">
                <ListItemText primary="my order"/>
            </ListItemButton>
            <ListItemButton component={NavLink} sx={navLinkSx} to="/profile/addresses">
                <ListItemText primary="my addresses"/>
            </ListItemButton>
            <ListItemButton component={NavLink} sx={navLinkSx} to="/profile/wishlist">
                <ListItemText primary="my wishlist"/>
            </ListItemButton>
            <ListItemButton component={NavLink} sx={navLinkSx} to="/auth/reset-password">
                <ListItemText primary="change password"/>
            </ListItemButton>
            <Divider/>
            <Button  onClick={logout} >
                  <LogoutIcon sx={{ mr: 1 }} />
                <ListItemText primary="logout"/>
            </Button>
        </List>
    </Paper>
    </>
  
}
