import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchUser } from '../features/userDetailSlice';

function Navbar() {
  const users=useSelector((state)=>state.user.users);
  const dispatch=useDispatch();
  const [searchData,setSearchData]=useState("");
  useEffect(()=>{
    dispatch(searchUser(searchData));
  },[searchData])
  return (
    <nav className="navbar navbar-expand bg-dark" data-bs-theme="dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Dark navbar</a>

        <div className="d-flex flex-grow-1 align-items-center justify-content-between gap-3">
          <ul className="navbar-nav flex-row gap-3 me-auto mb-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <Link  to="/" className="nav-link" >Create</Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/read">read({users.length})</a>
            </li>
          </ul>

          <form className="d-flex gap-2" role="search">
            <input
              className="form-control form-control-sm"
              type="search"
              placeholder="Search"
              aria-label="Search"
              onChange={(e)=>{setSearchData(e.target.value)}}
            />
            <button className="btn btn-outline-light btn-sm" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;