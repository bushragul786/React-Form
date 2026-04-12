
import { useState } from "react";
 import { useEffect } from "react";
  import "./Form.css";
 import form from "../assets/form.avif";
function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    CNIC:"",
    gender:""
  });
   const [submitted ,setSubmitted] = useState(null);
   useEffect(() => {
      console.log(Form)
   }, [Form])

  const [submittedData, setSubmittedData] = useState(null);

  // input handle
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit handle
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData); 
      alert("✅ Your form submitted successfully!")

  };

  return (
   <div
  className="container-fluid d-flex flex-column align-items-center justify-content-center"
  style={{
    backgroundImage: `url(${form})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",   
    width: "100%",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed"
  }}
>
      {/* Form */}

   
      <div className="form-card p-4  m-2 bg-transparent">
        <h2 className="p-2 m-2 text-success shadow-sm">REGISTRATION  FORM</h2>

         
         {/* Full Name */}
         <form onSubmit={handleSubmit}>
            <label className="label d-flex gap-3  align-items-center text-success fs-5 "> Name:
               <input type="text" className="form-select mb-3 p-2 " name="fullName" placeholder="Enter Name" required onChange={handleChange} />
            </label>
            <br /> 

            {/* Email */}
            
               <label className="label d-flex gap-3  align-items-center text-success fs-5"> Email:
                  <input type="email" className="form-select mb-3 p-2" name="email" placeholder="Email" required onChange={handleChange} />
            </label>
            <br /> 

            {/* Phone */}
            <label className="label d-flex gap-3  align-items-center text-success fs-5"> Phone:
               <input type="number" className="form-select mb-3 p-2" name="phone" placeholder="Phone Number" required onChange={handleChange} />
            </label>
            <br />

            {/* CNIC */}
            <label className="label d-flex gap-3  align-items-center text-success fs-5"> CNIC:
               <input type="text" className="form-select mb-3 p-2  " name="nice" placeholder="CNIC" required onChange={handleChange} />
            </label>
            <br />

            {/* Course */}
            <label className="label d-flex gap-3  align-items-center text-success fs-5"> Course:
               <select className="form-select mb-3" name="course" onChange={handleChange} required>
                  <option value="">Select Course</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Graphic Designing">Graphic Designing</option>
                  <option value="AI">Artificial Intelligence</option>
               </select>
            </label>
            <br /> 

            {/* Gender */}
            <div  className="text-white mb-2  "></div>
            <label className="label  gap-3  align-items-center text-success fs-5">Gender:
         
               <input type="radio" className="ms-2 text-light fs-5" name="gender" value="Male" onChange={handleChange} />Male
            </label>

            <label className="label  gap-2  align-items-center  text-success fs-5" >
               <input type="radio" className="ms-2 text-light" name="gender" value="Female" onChange={handleChange} />Female

            </label>
            <br /> <br />
            


          <button className="btn  w-100 text-light text-bg-primary border-0 my-btn ">
            Submit
          </button>
        </form>
      </div>

      {/* 👇 Data Show UI */}
      {submittedData && (
        <div className="card p-3 d-flex flex column shadow">
          <h4>Submitted Data</h4>
          <p><b>fullName:</b> {submittedData.fullName}</p>
          <p><b>Email:</b> {submittedData.email}</p>
          <p><b>Phone:</b> {submittedData.phone}</p>
            <p><b>Course:</b> {submittedData.course}</p>
            <p><b>Gender:</b> {submittedData.gender}</p>
        </div>
      )}

    </div>
  );
}

export default Form;