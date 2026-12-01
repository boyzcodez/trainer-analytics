import './App.css'
import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router'
import CustomerList from './Components/CustomerList'
import TrainingList from './Components/TrainingList'
import CssBaseline from '@mui/material/CssBaseline'
import Container from '@mui/material/Container'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import MenuIcon from '@mui/icons-material/Menu'
import Calendar from './Components/Calendar'

function App() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const menuOpen = Boolean(anchorEl)

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  return (
    <BrowserRouter>
      <Container maxWidth="lg">
        <AppBar>
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              aria-label="open navigation menu"
              aria-controls={menuOpen ? 'nav-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={menuOpen ? 'true' : undefined}
              onClick={handleMenuOpen}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant='h6'>Personal Trainer</Typography>
            <Menu
              id="nav-menu"
              anchorEl={anchorEl}
              open={menuOpen}
              onClose={handleMenuClose}
            >
              <MenuItem component={Link} to="/" onClick={handleMenuClose}>Customers</MenuItem>
              <MenuItem component={Link} to="/trainings" onClick={handleMenuClose}>Trainings</MenuItem>
              <MenuItem component={Link} to="/calendar" onClick={handleMenuClose}>Calendar</MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>
        <Routes>
          <Route path="/" element={<CustomerList/>} />
          <Route path="/trainings" element={<TrainingList/>} />
          <Route path="/calendar" element={<Calendar/>}/>
        </Routes>
        <CssBaseline/>
      </Container>
    </BrowserRouter>
  )
}

export default App
