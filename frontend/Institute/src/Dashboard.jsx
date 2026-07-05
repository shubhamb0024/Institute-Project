import {useState} from 'react';
import "./Dashboard.css";

function Dashboard({setPage,setUser}){

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    function dashboard(e){
        e.preventDefault();
        setUser({
            email,
            password
        });
        setPage("login");
    }
    return(
        <div>
            <div className="blur1"></div>
            <div className="blur2"></div>
            <div className="container vh-100 d-flex justify-content-center align-items-center">
                <div className="card special p-4 shadow" style={{width:"350px"}}>
                    <h3 className="text-center mb-3">Registration Page</h3>
                        Email : <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
                        Password : <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
                        <div className="d-flex gap-2 m-3">
                            <button className="btn btn-primary w-100 " onClick={dashboard}>Register</button>
                        </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;