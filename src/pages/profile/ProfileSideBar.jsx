import { ListItemButton , Box ,List, ListItemText, Divider, Paper } from '@mui/material'

export default function ProfileSideBar() {
  return <>
    <div>PrifileSideBar</div>
    <Paper>
        <List>
            <ListItemButton>
                <ListItemText primary="personal information"/>
            </ListItemButton>
            <ListItemButton>
                <ListItemText primary="my order"/>
            </ListItemButton>
            <ListItemButton>
                <ListItemText primary="my addresses"/>
            </ListItemButton>
            <ListItemButton>
                <ListItemText primary="my wishlist"/>
            </ListItemButton>
            <ListItemButton>
                <ListItemText primary="change password"/>
            </ListItemButton>
            <Divider/>
            <ListItemButton>
                <ListItemText primary="logout"/>
            </ListItemButton>
        </List>
    </Paper>
    </>
  
}
