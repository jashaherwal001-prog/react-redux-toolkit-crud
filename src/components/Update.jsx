import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { updateUser } from "../features/userDetailSlice";

function Update() {
    const {id}=useParams();
    const allUsers=useSelector((state)=>state.user.users);
    const [updateData,setUpdateData]=useState();
    const dispatch=useDispatch();

    useEffect(()=>{
        if(id){
            const singleUser=allUsers.filter((ele)=>ele.id === id)
            setUpdateData(singleUser[0]);
        }
    },[])
    console.log(updateData);
    const newData=(e)=>{
        setUpdateData({...updateData,[e.target.name]:e.target.value})
    };
    const handleUpdate=(e)=>{
        e.preventDefault();
        dispatch(updateUser(updateData));
        navigate("/read");
    }
  return (
    <div>
        <h1>Edit The Data</h1>
      <form action="" onSubmit={handleUpdate}>
        <div>
          <label htmlFor="sizesInputSmall" className="form-label">
            Name
          </label>
          <input
            className="form-control form-control-sm"
            name="name"
            type="text"
            id="sizesInputSmall"
            placeholder="enter Name"
            value={updateData && updateData.name}
            aria-label="Small input example"
              onChange={newData}
          />
        </div>
        /
        <div>
          <label htmlFor="sizesInputDefault" className="form-label">
            Email
          </label>
          <input
            className="form-control"
            type="text"
            name="email"
            id="sizesInputDefault"
            placeholder="Default input"
            aria-label="Default input example"
             value={updateData && updateData.email}
            //   onChange={getUserData}
            onChange={newData}
          />
        </div>
        <div>
          <label htmlFor="sizesInputLarge" className="form-label">
            Age
          </label>
          <input
            className="form-control form-control-lg"
            age="age"
            type="text"
            id="sizesInputLarge"
            placeholder="Large input"
            aria-label="Large input example"
            value={updateData && updateData.age}
            //   onChange={getUserData}
            onChange={newData}
          />
        </div>
        <div className="form-field">
          <input
            className="radio"
            name="gender"
            type="radio"
            id="radioLabel"
            checked={updateData && updateData.gender ==="Female"}
            // onChange={getUserData}
            onChange={newData}
          />
          <label htmlFor="radioLabel">Male</label>
        </div>
        <div className="form-field">
          <input
            className="radio"
            name="gender"
            type="radio"
            id="radioLabel2"
             checked={updateData && updateData.gender ==="Male"}
             onChange={newData}
          />
          <label htmlFor="radioLabel2">Female</label>
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Update;
