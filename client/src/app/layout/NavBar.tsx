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
  MenuList,
  LinearProgress
} from '@mui/material';
import { NavLink } from 'react-router';
import MenuItemLink from '../shared/components/MenuItemLink';
import { useStore } from '../../lib/hooks/useStore';
import { Observer } from 'mobx-react-lite';

type Props = {
}

export default function NavBar({  }:Props) {

  const { uiStore } = useStore()

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundImage:
            'linear-gradient(135deg, #182a73 0%, #218aae 69%, #20a7ac 89%)',
            position: 'relative'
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

              <MenuItemLink 
                to='/counter'
              >
                Counter
              </MenuItemLink>
            </MenuList>

            <MenuList>
              <MenuItem>
                  UserMenu
              </MenuItem>
            </MenuList>
          </Toolbar>
        </Container>

        <Observer>
              {() => uiStore.isLoading? (<LinearProgress color='secondary' sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4 }} />) : null}
        </Observer>
      </AppBar>
    </Box>
  );
}