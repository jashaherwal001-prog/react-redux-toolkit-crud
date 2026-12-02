import React, { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, showUser } from "../features/userDetailSlice";
import { Link } from "react-router-dom";
import Modal from "./Modal";

function Read() {
  const dispatch = useDispatch();
  const { users, loading, searchData } = useSelector((state) => state.user);
  const [id, setId] = useState();
  const [showpopup, setShowPopup] = useState(false);
  useEffect(() => {
    dispatch(showUser());
  }, []);
  console.log(users);
  if (loading) {
    <h1>Loading...</h1>;
  }
  return (
    <>
      {showpopup && (
        <Modal
          id={id}
          setId={setId}
          showpopup={showpopup}
          setShowPopup={setShowPopup}
        />
      )}
      <h1>All data</h1>
      {users &&
        users
          .filter((ele) => {
            if (searchData.length === 0) {
              return ele;
            }
            return (ele.name.toLowerCase().includes(searchData.toLowerCase())||
            ele.email.toLowerCase().includes(searchData.toLowerCase()
          ));
          })

          .map((ele) => {
            return (
              <div key={ele.id}>
                <div className="card">
                  <h5 className="card-header">{ele.name}</h5>
                  <div className="card-body">
                    <h4 className="card-title">{ele.email}</h4>
                    <p className="card-text">{ele.age}</p>
                    <button
                      className="btn-solid theme-primary"
                      onClick={() => [setId(ele.id), setShowPopup(true)]}
                    >
                      view
                    </button>
                    <Link
                      to={`/edit/${ele.id}`}
                      className="btn-solid theme-primary"
                    >
                      update
                    </Link>
                    <Link
                      to="/read"
                      onClick={() => dispatch(deleteUser(ele.id))}
                      className="btn-solid theme-primary"
                    >
                      delete
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
    </>
  );
}

export default Read;
