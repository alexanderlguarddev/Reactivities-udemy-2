import React from 'react';
import GroupIcon from '@mui/icons-material/Group';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  MenuItem,
  MenuList
} from '@mui/material';
import { NavLink } from 'react-router';
import MenuItemLink from '../shared/components/MenuItemLink';

type Props = {
}

export default function NavBar({  }:Props) {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundImage:
            'linear-gradient(135deg, #182a73 0%, #218aae 69%, #20a7ac 89%)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <GroupIcon fontSize="large" />
              <MenuList>
                <MenuItem component={NavLink} to='/'>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'white' }}>Reactivities</Typography> 
                </MenuItem>
              </MenuList>
            </Box>

            <MenuList
              sx={{
                display: 'flex',
                flexDirection: 'row',
                p: 0,
              }}
            >
              <MenuItemLink
                to='/activities'
              >
                Activities
              </MenuItemLink>

              <MenuItemLink 
                to='/createActivity'
              >
                Create Activity
              </MenuItemLink>
            </MenuList>

            <MenuList>
              <MenuItem>
                  UserMenu
              </MenuItem>
            </MenuList>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}