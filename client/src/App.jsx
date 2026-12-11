import { Routes, Route } from "react-router-dom";
import Home from "./pages/landing-page/Home";
import Page_One from "./pages/landing-page/Home/Page_One";
import Directions from "./pages/landing-page/How_It_Works/Directions";
import Attenders from "./pages/landing-page/How_It_Works/Attenders";
import Organizers from "./pages/landing-page/How_It_Works/Organizers";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}>
        <Route index element={<Page_One />}></Route>
        <Route path="/how_it_works" element={<Directions />}>
          <Route index element={<Organizers />} />
          <Route path="attenders" element={<Attenders />} />
        </Route>
      </Route>

      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>
  );
}

export default App;
