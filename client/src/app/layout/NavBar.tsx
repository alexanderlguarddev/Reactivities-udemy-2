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

type Props = {
  openForm: () => void;
}

export default function NavBar({ openForm }:Props) {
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
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                Reactivities
              </Typography>
            </Box>

            <MenuList
              sx={{
                display: 'flex',
                flexDirection: 'row',
                p: 0,
              }}
            >
              <MenuItem
                sx={{
                  fontSize: '1.2rem',
                  textTransform: 'uppercase',
                  fontWeight: 'bold',
                }}
              >
                Activities
              </MenuItem>

              <MenuItem
                sx={{
                  fontSize: '1.2rem',
                  textTransform: 'uppercase',
                  fontWeight: 'bold',
                }}
              >
                About
              </MenuItem>

              <MenuItem
                sx={{
                  fontSize: '1.2rem',
                  textTransform: 'uppercase',
                  fontWeight: 'bold',
                }}
              >
                Contact
              </MenuItem>
            </MenuList>

            <Button
              size="large"
              variant="contained"
              color="warning"
              onClick={openForm}
            >
              Create Activity
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}