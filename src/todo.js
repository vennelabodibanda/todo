import { useState } from "react"
import "./todo.css"
function Todo()
{
    let [todo,update]=useState([
        {
            "todovalue":"i want to learm java",
            "tid":1
        
        }

    ])
 let [inc,uinc]=useState(2)
    function Addme()
    {
      let tvalue=document.getElementById("data").value 
      update(
        [
            ...todo,
            {
                "todovalue":tvalue,
                "tid":inc
            }
        ]
      )
      uinc(++inc)
    }
    function Delete(delval)
    {
     console.log(delval)
     let newdata=todo.filter((e)=>
    {
        return(
            e.tid!=delval
        )
    })
    console.log(newdata)
    update(newdata)
    }
    return(
        <div id="container">
            <div id="search">
                 <input type="email" class="form-control" id="data" aria-describedby="emailHelp"></input>
                 <button className="btn btn-primary"onClick={()=>{Addme()}}>Add me</button>
            </div>
            <ul class="list-group">
                {
                    todo.map((e)=>
                    {
                        return(
                             <li class="list-group-item">
                                <p>{e.todovalue}</p>
                                <button className="btn btn-danger"onClick={()=>{Delete(e.tid)}}>❌</button>
                             </li>
                        )
                    })
                }
            </ul>
        </div>

    )
}
export default Todo