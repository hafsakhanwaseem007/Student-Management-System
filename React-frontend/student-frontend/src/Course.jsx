import { useEffect, useState } from "react";
import "./Course.css";
import api from './api/axios';
import { useNavigate } from "react-router-dom";
function Course(){
const [course,Setcourse] = useState([]);
const [course_name, Setcourse_name] = useState("");
const [description, Setdescription] = useState("");
const [duration, Setduration] = useState("");
const [editId,SeteditId] = useState(null);
const [success, Setsuccess] = useState("");
const [errorMessage, SeterrorMessage] = useState("");
const [loading, Setloading] = useState(false);



const navigate=useNavigate();

   const getCourse=()=>{
    api.get("/index")
    .then((response)=>{
        console.log(response.data.data);
        Setcourse(response.data.data);
    }).catch((error)=>{
        console.log(error.response?.data);
    })
   }

   useEffect(()=>{
getCourse();
   },[]);

const resetform=()=>{
    SeteditId(null);
    Setcourse_name("");
    Setdescription("");
    Setduration("");
}

const handlesubmit=(e)=>{

e.preventDefault();

Setsuccess("");
SeterrorMessage("");
Setloading(true);
const courseData={
    course_name,
    description,
    duration
};

if(editId){
    Setloading(true);
    api.put(`/update/${editId}`,courseData)
    .then(()=>{
        Setsuccess("Course updated successfully!");
        getCourse();
        resetform();
    }).catch((error)=>{
       SeterrorMessage(
    error.response?.data?.message || "Something went wrong!"
)
}).finally(()=>{
Setloading(false);
});

}else{
api.post("/coursecreate",courseData).then(()=>{
    Setsuccess("course Added successfully");
    getCourse();
    resetform();
}).then(()=>{
        Setsuccess("Course added successfully!");
        getCourse();
        resetform();
    })
.catch((error)=>{
  SeterrorMessage(
    error.response?.data?.message || "Something went wrong!"
)
}).finally(()=>{
        Setloading(false);
    });    
}
   }

// course delete 


   const deleteCourse=(id)=>{
    Setsuccess("");
    SeterrorMessage("");
    
if(window.confirm("Are You Sure To Delete Course")){
    api.delete(`/delete/${id}`)
    .then(()=>{
getCourse();
Setsuccess("course deleted successfylly");
    }).catch((error)=>{
        SeterrorMessage(error.response?.data?.message || "Something went wrong");
    })
}
   }
    return (
    <div className="course-page">

<button onClick={() => navigate("/dashboard")}>
    Back to Dashboard
</button>
        <h1 className="course-heading">Course Management</h1>

        {success && <p className="course-success">{success}</p>}
        {errorMessage && <p className="course-error">{errorMessage}</p>}

        <form className="course-form" onSubmit={handlesubmit}>
            <h2>{editId ? "Update Course" : "Add New Course"}</h2>

            <input
                type="text"
                placeholder="Course Name"
                value={course_name}
                onChange={(e) => Setcourse_name(e.target.value)}
            />

            <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => Setdescription(e.target.value)}
            />

            <input
                type="text"
                placeholder="Duration"
                value={duration}
                onChange={(e) => Setduration(e.target.value)}
            />

            <button className="course-submit" type="submit" disabled={loading}>
                {loading ? "Please wait..." : editId ? "Update Course" : "Add Course"}
            </button>
        </form>

        <h2 className="all-courses-heading">All Courses</h2>

        <div className="course-list">
            {course.map((courses) => (
                <div className="course-card" key={courses.id}>
                    <h3>{courses.course_name}</h3>
                    <p>{courses.description}</p>
                    <p><strong>Duration:</strong> {courses.duration}</p>

                    <button
                        className="course-edit"
                        onClick={() => {
                            SeteditId(courses.id);
                            Setcourse_name(courses.course_name);
                            Setdescription(courses.description);
                            Setduration(courses.duration);
                        }}
                    >
                        Edit
                    </button>

                    <button
                        className="course-delete"
                        onClick={() => deleteCourse(courses.id)}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    </div>
);
}

export default Course;