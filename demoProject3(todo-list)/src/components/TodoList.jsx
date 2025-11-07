import React, { useState } from 'react'
import '../css/todo.css';

const TodoList = () => {
    let [items,setItems]= useState([
        {id:1,label:"Html&css",checked:true},
        {id:2,label:"Js",checked:true},
        {id:3,label:"Java",checked:false}

    ])

    let [newItem,setNewItem]=useState("");
    let [editing,setEditing]=useState(false);
    let [currentEleID,setCurrentEleID] = useState(null);


    let handleCheck= (id)=>{
       let newListItems= items.map((item)=>{
        return item.id === id ? {...item,checked : !item.checked  }: item 
       })
       setItems(newListItems);
    }

    let handleUpdate = (id)=>{
        let listItemm = items.find((item)=>{
            return item.id === id;
        })
        setNewItem(listItemm.label)
        setEditing(true);
        setCurrentEleID(id);
    }

    let handleAddorSaveItem= ()=>{
       if(editing){
          let newListItems = items.map((item)=>{
            return item.id === currentEleID ? {...item , label: newItem} :item;
          })
 
          setItems(newListItems);
          setCurrentEleID(null);
          setNewItem("");
          setEditing(false)
       }else{
          setItems([...items,{id:items.length+1,label: newItem,checked: false}]);
           setNewItem("");
       }

        
    }

    let handleDelete = (id)=>{
        let newItems= items.filter((item)=>{
            return item.id !== id;
        }).map((item,index)=>{
          return{...item,id: index+1}
        })
        setItems(newItems);

    }
  return (
    <div className='container'>
      <main>
        <div className='add'>
            <input type="text" value={newItem} placeholder='Add New Item' onChange={(e)=>{
            setNewItem(e.target.value);
            
            }}/>
            <button onClick={()=>{
                return handleAddorSaveItem();
            }}>{editing ? "Save":"Add" }</button>
        </div>
        <ul>
            {
                items.map((item)=>{
                    return(
                        <li key={item.id} className='item'>
                            <input type="checkBox" checked={item.checked} onChange={()=>{
                                    return handleCheck(item.id);
                                
                            }}/>
                             <label >{item.label}</label>
                             <button role='button ' onClick={()=>{
                                return handleUpdate(item.id);
                             }} >Update</button>
                            <button role='button' onClick={()=>{return handleDelete(item.id)}}>Delete</button>
                        </li>
                    )

                })
            }
        </ul>
       </main>
    </div>
  )
}

export default TodoList
