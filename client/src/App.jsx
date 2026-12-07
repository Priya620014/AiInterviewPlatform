import {React,useEffect}  from 'react';
import {Route,Routes} from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Navbar from './components/Navbar';
import {useDispatch} from 'react-redux';
import InterviewPage from './pages/InterviewPage';
import InterviewReport from './pages/InterviewReport';
import InterviewHistory from './pages/InterviewHistory';
import Pricing from './pages/Pricing';

export const ServerUrl = "https://aiinterviewplatform-cl45.onrender.com/"
function App() {

  const dispatch = useDispatch()
  useEffect(()=>{
    const getUser = async() =>
    {
      try{
         const result= await axios.get(ServerUrl + "/api/user/current-user", {withCreddentials:true})
         dispatch(setUserData(result.data))
      }
      catch(error)
      {
        dispatch(setUserData(null));
      }
    }
  },[dispatch])
  return (
    
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/auth' element={<Auth/>}/>
        <Route path='/interview' element={<InterviewPage/>}/>
        <Route path='/history' element={<InterviewHistory/>}/>
        <Route path='/pricing' element={<Pricing/>}/>
        <Route path='/report/:id' element={<InterviewReport/>}/>

        




        
      </Routes>
    
  )
}

export default App


// import React, { useEffect } from 'react';
// import { Route, Routes } from 'react-router-dom';
// import axios from 'axios';
// import { useDispatch } from 'react-redux';
// import { setUserData } from './redux/userSlice'; // <-- Apne slice ka exact path yahan dalein
// import Home from './pages/Home';
// import Auth from './pages/Auth';

// export const ServerUrl = "http://localhost:8000";

// function App() {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const getUser = async () => {
//       try {
//         const result = await axios.get(ServerUrl + "/api/user/current-user", {
//           withCredentials: true,
//         });
//         dispatch(setUserData(result.data));
//       } catch (error) {
//         dispatch(setUserData(null));
//       }
//     };

//     getUser();
//   }, [dispatch]);

//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/auth" element={<Auth />} />
//     </Routes>
//   );
// }

// export default App;
