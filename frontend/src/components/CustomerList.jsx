import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import "./CustomerList.css";
import MyModal from "./MyModal";

const CustomerList = () => {
  const [user, setUser] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setselectedId] = useState(null)

  async function getData() {
    let res = await fetch("http://localhost:4000/api/v1/reservation");
    let result = await res.json();
    setUser(result.data);
  }
  console.log("user", user);
  useEffect(() => {
    getData();
  }, []);


  const handleGoBack = () => {
    setModalOpen(false);
  };

const handleDelete = (id, e) =>{
    e.stopPropagation()

    const deleteKaro = async (id) =>{
        try{
        let res = await fetch(`http://localhost:4000/api/v1/reservation/${id}`, {method: "DELETE"})
        let result = res.json()
        console.log(result)
        getData()
        }catch(err){
            console.log(err)
            
        }
    }
    deleteKaro(id)
}

 const handleUpdate = (id) =>{
    setselectedId(id)
    setModalOpen(true)
 }
 console.log(selectedId);
 
  return (
    <>
      {modalOpen ? (
        <MyModal
          // setModalOpen={setModalOpen}
          handleGoBack={handleGoBack}
          selectedId={selectedId}
          getData={getData}
        />
      ) : (
        <div className="container">
          <h2>List is here</h2>

          <table border={5} className="style-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Table Booked Date</th>
                <th>Table Booked Time</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Edit &nbsp; &nbsp; &nbsp;</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {user.map((item, ind) => {
                return (
                  <tr key={ind}>
                    <td>{item._id}</td>
                    <td>{item.firstName}</td>
                    <td>{item.lastName}</td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td><button onClick={(e)=>handleUpdate(item._id)}>Edit </button></td>
                    <td><button onClick={(e)=>handleDelete(item._id, e)}>Delete</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default CustomerList;
