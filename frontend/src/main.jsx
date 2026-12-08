import React, { createContext, useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import axios from 'axios'
import App from './App.jsx'

const readTokenCookie = () => {
  const match = document.cookie.match(/(?:^|; )token=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
};

// keep a copy of the token so it survives the cookie being dropped on
// cross-site requests, and send it on every call
const token = readTokenCookie() || localStorage.getItem('token');
if (token) {
  localStorage.setItem('token', token);
  axios.defaults.headers.common['Authorization'] = token;
}
axios.defaults.withCredentials = true;

export const Context = createContext({isAuthorized : false});
const AppWrapper = () => {
  const [isAuthorized, setIsAuthorized] = useState(!!token);
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(
          'http://localhost:3000/api/v1/user/getUser'
        );
        setUser(data.user);
        setIsAuthorized(true);
      } catch (error) {
        setIsAuthorized(false);
      }
    };
    fetchUser();
  }, [isAuthorized]);

  return (
    <Context.Provider
      value={{
        isAuthorized,
        setIsAuthorized,
        user,
        setUser,
      }}>
      <App />
    </Context.Provider>
  );
};
  

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppWrapper />
  </React.StrictMode>,
)
