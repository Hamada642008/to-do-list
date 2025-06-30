import { useState } from "react"
export default function To_do_list(){
let [task,settask] = useState([])
function addtask() {
    let newtask = document.getElementById('task').value;
    if (!newtask) {
        alert('enter your task')
    } else {
        settask([...task,{text: newtask,status:false}])
        document.getElementById('task').value = ''
    }
}
function deletetask(index) {
    settask(task.filter((_,i)=> i!==index))
}

function donetask(index) {
    settask(task.map((item,i)=> i==index ? {...item,status:!item.status}: item))
}

    return(
        <>
            <div className="container text-center d-flex flex-column justify-content-center vh-100">
                <h1>To-do list</h1>
                <div>
                    <input type="text" className="form-control w-75 d-inline me-3" id="task" placeholder="Add new task" />
                    <button className="btn btn-success" onClick={addtask}>Add task</button>
                </div>
                <div className="bg-white text-dark text-start p-2 rounded mt-2">
                    <h3>Tasks:</h3>
                    <ul className="">{task.map((item,index)=> 
                        <li className={`m-1 p-2 rounded  fs-5 d-flex justify-content-between align-items-center ${item.status ? 'bg-success-subtle':'bg-dark-subtle'}`} key={index}>
                            {item.text} 
                            <div className="d-flex gap-2">
                                <button className="btn btn-danger" onClick={()=>deletetask(index)}>Delete</button>
                                <button className="btn btn-success" onClick={()=>donetask(index)}>Done</button>
                            </div>
                        </li>) }
                    </ul>
                </div>
            </div>
        </>
    )
}