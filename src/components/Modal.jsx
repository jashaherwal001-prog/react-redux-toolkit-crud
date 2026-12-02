import React from 'react'
import "./Modal.css"
import { useSelector } from 'react-redux';
function Modal({id,showpopup,setShowPopup,}) {
    const allusers=useSelector((state)=>state.user.users);
    const singleUser=allusers.filter((ele)=>ele.id===id);
    console.log(singleUser);
  return (
    <div className="modalBackground">
      <div className="modalContainer">
        <button onClick={()=>{setShowPopup(false)}}>close</button>
        <h1>{singleUser[0].name}</h1>
        <h1>{singleUser[0].age}</h1>
        <h1>{singleUser[0].gender}</h1>
        <h1>{singleUser[0].email}</h1>

      </div>
    </div>
  )
}

export default Modal
