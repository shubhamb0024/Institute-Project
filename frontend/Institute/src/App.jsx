  import {useState} from 'react';
  import Dashboard from './Dashboard.jsx';
  import Login from './Login.jsx';
  import CRUD from './CRUD.jsx';


  function App(){

    const [page,setPage] = useState("register");
    const [user,setUser] = useState({
      email: "",
      password : ""
    });

    return(
      <div>
        {
          page==='register'
          ?
          <Dashboard setPage={setPage} setUser={setUser}/>
          :
          page ==='login'
          ?
          <Login user={user} setPage={setPage} />
          :
          <CRUD/>
        }
      </div>
    );
  }

  export default App;