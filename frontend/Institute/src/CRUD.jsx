import {useState} from 'react';
import axios from 'axios';


function CRUD({setPage}){

    const [id,setId] = useState("");
    const [name,setName] = useState("");
    const [students,setStudents] = useState([]);


    function insert(e){
        e.preventDefault();
        axios.post(`http://localhost:5000/students`,
            {id,name})
            .then((res)=>{
                alert(res.data);
            }).catch((err)=>{
                console.log(err);
            });
    }
    function display(e){
        e.preventDefault();
        axios.get(`http://localhost:5000/students`)
            .then((res)=>{
                setStudents(res.data);
            }).catch((err)=>{
                console.log(err);
            });
    }
    function update(e){
        e.preventDefault();
        axios.put(`http://localhost:5000/students/${id}`,{name})
            .then((res)=>{
                alert(res.data);
            }).catch((err)=>{
                console.log(err);
            });
    }
    function deletee(e){
        e.preventDefault();
        axios.delete(`http://localhost:5000/students/${id}`)
                .then((res)=>{
                alert(res.data);
            }).catch((err)=>{
                console.log(err);
            });
    }

    return(
        <div>
            <div className="blur1"></div>
            <div className="blur2"></div>
            <div className="container vh-100 d-flex justify-content-center align-items-center">
                <div className="card special p-4 shadow" style={{width:"350px"}}>
                    <h3 className="text-center mb-3">CRUD</h3>
                        ID : <input type="number" value={id} onChange={(e)=>{setId(e.target.value)}}/>
                        Name : <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}}/>
                        <div className="d-flex gap-2 m-3">
                            <button className="btn btn-primary w-50 " onClick={insert}>Insert</button>
                            <button className="btn btn-primary w-50 " onClick={display}>Display</button>

                        </div>
                        <div className="d-flex gap-2 m-3">
                            <button className="btn btn-primary w-50 " onClick={update}>Update</button>
                            <button className="btn btn-primary w-50 " onClick={deletee}>Delete</button>
                        </div>
                        {
                            students.map((student)=>{
                                return(
                                <p key={student.id}>
                                    {student.id} - {student.name}
                                </p>
                                );
                            })
                        }
                </div>
            </div>
        </div>
    );
}

export default CRUD;