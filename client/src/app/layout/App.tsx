import { Box, CssBaseline, Container, Typography } from '@mui/material'
import NavBar from "./NavBar";
import { Outlet } from 'react-router';

function App() {

  return (
    <Box sx={{ bgcolor: "#eee" }}>
      <CssBaseline />

      <NavBar/>
    
      <Container maxWidth="xl" sx={{ mt: 3 }}>
        <Outlet />
      </Container>
    </Box>
  )
}

export default App
