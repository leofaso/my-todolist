
import React, {useEffect, useState} from 'react';
import './App.css';
import { AiOutlineDelete } from "react-icons/ai";
import { BsCheckLg } from "react-icons/bs";

function App() {


             // state file
  const [alltodos,setalltodos] = useState([]);
  const [newtitle,setnewtitle] = useState("");
  const [newdescription,setnewdescription] = useState("");
  const [iscompletescreen,setiscompletescreen] = useState(false);
  const [completedtodo,setcompletedtodo] = useState ([]);
 

             // function(actions) file
   const handleaddtodo =()=>{
    let newtodoitem ={
      title: newtitle,
      description: newdescription
    }
    let updatedtodoArr = [...alltodos,newtodoitem];
        setalltodos(updatedtodoArr);
        localStorage.setItem('todolist', JSON.stringify(updatedtodoArr));
   }

   const handledeletetodo =(index)=>{
    let reducetodo = [...alltodos];
      reducetodo.splice(index,1);
      setalltodos(reducetodo);
      localStorage.setItem('todolist', JSON.stringify(reducetodo));
   }

   const handlecompletetodo =(index)=>{
    let now = new Date();
    let completedon = now.getDate() + '-' + (now.getMonth() + 1) + '-' + now.getFullYear() + ' at ' + now.getHours() + '-' + now.getMinutes() + '-' + now.getSeconds();
    
    let filtereditem = {...alltodos[index], completedon}
    let updatedcompletetodo = [...completedtodo, filtereditem];
    setcompletedtodo(updatedcompletetodo);
    localStorage.setItem('completedtodo',JSON.stringify(updatedcompletetodo));
    handledeletetodo(index);
   }
    

    const handledeletecompletedtodo =(index)=>{
      let reducetodo = [...completedtodo];
      reducetodo.splice(index,1);
      setcompletedtodo(reducetodo);
      localStorage.setItem('completedtodo', JSON.stringify(reducetodo));

    } 
     useEffect(()=>{
      let savedtodo = JSON.parse(localStorage.getItem('todolist'));
      if (savedtodo){
        setalltodos(savedtodo)};
      let savedcompletedtodo = JSON.parse(localStorage.getItem('completedtodo'));
      if (savedcompletedtodo){
        setcompletedtodo(savedcompletedtodo)};
     }, [])
   
     



              // jsx file
  return (
    <div className="App">
    <h1>My-Todo-Lists</h1>
    <div className='todo-wrapper'>
      <div className='todo-input'>
        <div className='todo-input-item'>
          <label>Title:</label>
          <input type='text' value={newtitle} onChange={(e)=>setnewtitle(e.target.value)} placeholder="what's the task title?"/>
        </div>
        <div className='todo-input-item'>
          <label>Description:</label>
          <input type='text' value={newdescription} onChange={(e)=>setnewdescription(e.target.value)} placeholder="what's the task description?"/>
        </div>
        <div className='todo-input-item'>
          <button className='primaryBtn' type='button' onClick={handleaddtodo}>Add</button>
        </div>
      </div>
      <div className='btn-area'>
        <button className={`secondaryBtn ${!iscompletescreen ? "active" : ""}`}
                onClick={()=>setiscompletescreen(false)}>Todo</button>

        <button className={`secondaryBtn ${iscompletescreen ? "active" : ""}`}
                onClick={()=>setiscompletescreen(true)}>Completed</button>
      </div>
      <div>
        {iscompletescreen===false && alltodos.map((item,index)=>{
          return(
            <div className='todo-list-items' key={index}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <div>
               <AiOutlineDelete className='check-icon' onClick={()=>handledeletetodo(index)} title='delete?'/>
                <BsCheckLg className='check-icon' onClick={()=>handlecompletetodo(index)} title='completed?'/>
                
              </div>
            </div>

          )
        })}
        {iscompletescreen===true && completedtodo.map((item,index)=>{
          return(
          <div className='todo-list-items' key={index}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p><small>completedon: {item.completedon}</small></p>
            </div>
            <div>
              <AiOutlineDelete className='icon' onClick={()=>handledeletecompletedtodo(index)} title='delete?'/>
            </div>
          </div>
          )
        })}
      </div>
    </div>
    </div>
  );
}

export default App;
