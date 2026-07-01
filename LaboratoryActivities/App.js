import React from 'react';
import { useState } from 'react';
import './App.css';

function App() {

  const [displayName, setDisplayName] = useState("");
  const [displayCourse, setDisplayCourse] = useState("");
  const [displayDept, setDisplayDept] = useState("");
  const [displayPicture, setDisplayPicture] = useState("");
  const [displayID, setDisplayID] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [studentList, setStudentList] = useState([]);

  const confirmStudent = () => {
    const fname = document.getElementById('txtName').value;
    const course = document.getElementById('txtCourse').value;
    const dept = document.getElementById('txtDept').value;
    const picture = document.getElementById('txtPicture').value;
    const studentID = document.getElementById('txtID').value;

    setDisplayName(fname);
    setDisplayCourse(course);
    setDisplayDept(dept);
    setDisplayPicture(picture);
    setDisplayID(studentID);

    const student = {
      displayName: fname,
      displayCourse: course,
      displayDept: dept,
      displayPicture: picture,
      displayID: studentID
    };

    const newList = [...studentList, student];
    setStudentList(newList);
    setCurrentIndex(newList.length - 1);
  }

  const goLeft = () => {
    const newIndex = currentIndex - 1;
    if (newIndex >= 0) {
      setCurrentIndex(newIndex);
      setDisplayName(studentList[newIndex].displayName);
      setDisplayCourse(studentList[newIndex].displayCourse);
      setDisplayDept(studentList[newIndex].displayDept);
      setDisplayPicture(studentList[newIndex].displayPicture);
      setDisplayID(studentList[newIndex].displayID);
    }else{
      alert("No previous student.");
    }
  }

  const goRight = () => {
    const newIndex = currentIndex + 1;
    if (newIndex < studentList.length) {
      setCurrentIndex(newIndex);
      setDisplayName(studentList[newIndex].displayName);
      setDisplayCourse(studentList[newIndex].displayCourse);
      setDisplayDept(studentList[newIndex].displayDept);
      setDisplayPicture(studentList[newIndex].displayPicture);
      setDisplayID(studentList[newIndex].displayID);
    }else{
      alert("No next student.");
    }
  }

  return (
    <div style={{fontFamily: "Arial", minHeight: "50vh", padding: "20px"}}>

      <div style={{display: "flex", gap: "20px", marginTop: "20px"}}>

        <div style={{width: "50%", backgroundColor: "white", padding: "20px", border: "2px solid #ccc"}}>
          <h3 style={{color: "#000000"}}>Student Information</h3>
          <hr/>
          <br/>
          Full Name: <br/>
          <input id='txtName' style={{width: "90%", padding: "8px", marginBottom: "10px"}}/><br/>
          Course Year: <br/>
          <input id='txtCourse' style={{width: "90%", padding: "8px", marginBottom: "10px"}}/><br/>
          Department: <br/>
          <input id='txtDept' style={{width: "90%", padding: "8px", marginBottom: "10px"}}/><br/>
          Picture (URL Link): <br/>
          <input id='txtPicture' style={{width: "90%", padding: "8px", marginBottom: "10px"}}/><br/>
          Student ID: <br/>
          <input id='txtID' style={{width: "90%", padding: "8px", marginBottom: "20px"}}/><br/>

          <button onClick={()=> confirmStudent()}
            style={{padding: "20px 20px", backgroundColor: "#0c3047", color: "white", border: "none", cursor: "pointer", marginRight: "10px"}}>
            Confirm Student
          </button>
        </div>

        <div style={{width: "50%", backgroundColor: "white", padding: "20px", border: "2px solid #ccc"}}>
          <h3 style={{color: "#000000"}}>Student ID Card</h3>
          <hr/>
          <br/>

          <div style={{display: "flex", alignItems: "center", justifyContent: "center", gap: "15px"}}>

            <button onClick={()=> goLeft()}
              style={{background: "none", border: "2px solid red", borderRadius: "50%",
                      width: "45px", height: "45px", cursor: "pointer", color: "red",
                      fontSize: "18px"}}>
              ◀
            </button>

            <div style={{border: "2px solid #000000", textAlign: "center", flex: 1}}>
              <h2 style={{padding: "10px", color: "Black", marginBottom: "10px"}}>
                STUDENT ID
              </h2>

              <img src={displayPicture} alt="student"
                style={{width: "150px", height: "150px", border: "2px solid #000000", objectFit: "cover"}}/><br/><br/>

              <b style={{fontSize: "18px"}}>{displayName || "Student Name"}</b><br/><br/>
              Course: {displayCourse || "Course"}<br/>
              Department: {displayDept || "Department"}<br/><br/>

              <div style={{backgroundColor: "#f0f4f8", padding: "5px", marginBottom: "5px"}}>
                ID No: {displayID || "Student ID"}
              </div>

              <p style={{color: "gray", fontSize: "13px", marginBottom: "10px"}}>
                {studentList.length > 0 ? (currentIndex + 1) + " of " + studentList.length : "0 of 0"}
              </p>
            </div>

            <button onClick={()=> goRight()}
              style={{background: "none", border: "2px solid red", borderRadius: "50%",
                      width: "45px", height: "45px", cursor: "pointer", color: "red",
                      fontSize: "18px"}}>
              ▶
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;