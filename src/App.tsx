import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router'
import CostumerList from './Components/CostumerList'
import TrainingList from './Components/TrainingList'
import CssBaseline from '@mui/material/CssBaseline'
import Container from '@mui/material/Container'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

function App() {

  return (
    <BrowserRouter>
      <Container maxWidth="lg">
        <AppBar>
          <Toolbar>
            <Typography variant='h6' sx={{ mr: 4 }}>Personal Trainer</Typography>
            <Button color="inherit" component={Link} to="/">Customers</Button>
            <Button color="inherit" component={Link} to="/trainings">Trainings</Button>
          </Toolbar>
        </AppBar>
        <Routes>
          <Route path="/" element={<CostumerList/>} />
          <Route path="/trainings" element={<TrainingList/>} />
        </Routes>
        <CssBaseline/>
      </Container>
    </BrowserRouter>
  )
}

export default App
