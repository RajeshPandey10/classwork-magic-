
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PostDetails from "./componetns/PageDetails";
import Post from "./componetns/Pages";
import Login from "./componetns/auth/Login";
import { Register } from "./componetns/auth/Register";


const App = () => {
 
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Post />} />
        <Route path="/posts/:id" element={<PostDetails />} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
      </Routes>
    </BrowserRouter>
    </>
  );
};

export default App;
