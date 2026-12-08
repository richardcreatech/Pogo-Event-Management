import { Routes, Route} from 'react-router-dom';
import Home from './pages/landing-page/Home';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}>
         <Route index element={<h1>diofoyeodyoied</h1>}></Route>
      </Route>
    </Routes>
  )
}

export default App