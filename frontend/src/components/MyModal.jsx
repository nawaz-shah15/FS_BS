import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const MyModal = ({
  // setModalOpen
  handleGoBack,
  selectedId,
  getData
}) => {
  // const handleGoBack = () =>{
  //     setModalOpen(false)
  // }

const [firstName, setFirstName] = useState("")
const [lastName, setLastName] = useState("")
const [date, setDate] = useState("")
const [time, setTime] = useState("")
const [email, setEmail] = useState("")
const [phone, setPhone] = useState("")
// const [formData, setFormData] = useState({
//     "firstName": "",
//     "lastName": "",
//     "date": "",
//     "time": "",
//     "email": "",
//     "phone": ""
// })





/*  const handleSubmit = (e) =>{
    e.preventDefault()
    // setFormData({firstName, lastName, date, time, email, phone})
const updateAPI = async (id)=> {
    let res = await fetch(`http://localhost:4000/api/v1/reservation/${id}`, 
         {method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({firstName, lastName, email, date, time, phone},)
         })
    let result = await res.json()

    setFirstName("")
    setLastName("")
    setDate("")
    setTime("")
    setEmail("")
    setPhone("")  

}
updateAPI(selectedId)
getData()
handleGoBack()
} */



 const handleSubmit = async (e) =>{
    e.preventDefault()
    // setFormData({firstName, lastName, date, time, email, phone})
        
    await fetch(`http://localhost:4000/api/v1/reservation/${selectedId}`, 
         {method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({firstName, lastName, email, date, time, phone},)
         })
    // let result = await res.json()

    setFirstName("")
    setLastName("")
    setDate("")
    setTime("")
    setEmail("")
    setPhone("")  


await getData()
handleGoBack()
}





const showData = async (id) =>{
    if(id){
    let res = await fetch(`http://localhost:4000/api/v1/reservation/${id}`, {method: "GET"})
    let result = await res.json()
    setFirstName(result.data.firstName)
    setLastName(result.data.lastName)
    setDate(result.data.date)
    setTime(result.data.time)
    setEmail(result.data.email)
    setPhone(result.data.phone)    
    }
    
}

useEffect(()=>{
    showData(selectedId)
}, [selectedId])




  return (
    <div>
      <button className="my-btn" onClick={handleGoBack}>
        {" "}
        Go Back
      </button>
      <section className="reservation" id="reservation">
        <div className="container">
          <div className="banner">
            <div className="reservation_form_box">
              <h1>MAKE A RESERVATION</h1>
              <p>For Further Questions, Please Call</p>
              <form onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
                <div>
                  <input
                    type="date"
                    placeholder="Date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                  />
                  <input
                    type="time"
                    placeholder="Time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="email_tag"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                  />
                  <input
                    type="number"
                    placeholder="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                    // onClick={handleSubmit}
                >
                  UPDATE NOW{" "}
                  <span>
                    <HiOutlineArrowNarrowRight />
                  </span>
                </button>
              </form>
              {/* <h2>{formData.firstName}</h2>
              <h2>{formData.lastName}</h2>
              <h2>{formData.date}</h2>
              <h2>{formData.time}</h2>
              <h2>{formData.email}</h2>
              <h2>{formData.phone}</h2> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MyModal;
