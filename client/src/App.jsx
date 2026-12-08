import { Routes, Route} from 'react-router-dom';
import Home from './pages/landing-page/Home';
import Page_One from './pages/landing-page/pages/Page_One';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}>
         <Route index element={<Page_One />}></Route>
      </Route>
    </Routes>
  )
}

export default App