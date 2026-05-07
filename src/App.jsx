// App.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RouterProvider } from "react-router-dom";
import "./assets/css/font.css";
import "./assets/css/reset.css";
import "./assets/css/styles.css";
import Loading from './components/Loading';
import { doGetAccountAction } from './redux/account/accountSlice';
import { router } from './routes';
import { callInfoUser } from './services/authServeices';
import ChatBox from './pages/chatbox/ChatBox'; // import chat box

function App() {
  const dispatch = useDispatch();
  const isLoading = useSelector(state => state.account.isLoading)
  const token = localStorage.getItem('access_token');

  useEffect(() => {
    const getAccout = async () => {
      if (["/login", "/register"].includes(window.location.pathname)) return;
      let res;
      if (token) {
        res = await callInfoUser(token);
      }
      console.log("res APP", res)
      if (res && res.data) {
        dispatch(doGetAccountAction(res.data))
      }
    }
    getAccout();
  }, []);

  const showApp = isLoading === false
    || ["/login", "/register", "/", "/forgot_password", "/reset_password", "/cmt", "/flightDetails", "/flightResult"].includes(window.location.pathname);

  return (
    <div>
      {showApp ? <RouterProvider router={router} /> : <Loading />}
      
      {/* Chat box luôn render ở góc dưới */}
      <ChatBox />
    </div>
  );
}

export default App;
