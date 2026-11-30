import './App.css'
import CostumerList from './Components/CostumerList'
import './App.css'
import CssBaseline  from '@mui/material/CssBaseline'
import Container  from '@mui/material/Container'
import AppBar from '@mui/material/AppBar'
import ToolBar from '@mui/material/Toolbar'
import Typography  from '@mui/material/Typography'

function App() {

  return (
    <>
    <Container maxWidth="lg">

      <AppBar position='static' sx={{mb: 2}}>
        <ToolBar>
          <Typography variant='h6'>Personal Trainer</Typography>
        </ToolBar>
      </AppBar>

      <CostumerList>
        
      </CostumerList>

      <CssBaseline/>
    </Container>
    </>
  )
}

export default App
