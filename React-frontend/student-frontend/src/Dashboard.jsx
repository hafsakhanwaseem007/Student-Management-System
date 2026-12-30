import { useState, useEffect } from "react";
import api from "./api/axios";
import "./Dashboard.css";


import { useNavigate } from "react-router-dom";
function Dashboard({ onLogout }) {
const [studentDetails, SetstudentDetails] = useState(null);
    const [editId, SeteditId] = useState(null);
    const [std, Setstd] = useState([]);

    const [success, Setsuccess] = useState("");

const [errors, Seterrors] = useState({});

    const [name, Setname] = useState("");
    const [email, Setemail] = useState("");
    const [age, Setage] = useState("");
    const [phone, Setphone] = useState("");

    const [errorMessage, SeterrorMessage] = useState("");

    const [search,Setsearch] = useState("");

    const [currentPage,SetcurrentPage] = useState(1);
    const [lastPage, SetlastPage] = useState(1);
    const [loading, Setloading] = useState(false);

   const [selectedCourses, SetselectedCourses] = useState({});

const totalAssignments = Object.values(selectedCourses).reduce(
    (total, courseIds) => total + courseIds.length,
    0
);
    const [courses, Setcourses] = useState([]);


    const [totalStudents, SettotalStudents] = useState(0);


const navigate=useNavigate();

const viewStudents = (id) => {
    api.get(`/show/${id}`)
        .then((response) => {
            console.log("Student Details:", response.data.data);
            SetstudentDetails(response.data.data);
        })
        .catch((error) => {
            console.log(error.response?.data);
        });
};
const getCourse=()=>{
    api.get("/index")
    .then((response)=>{
        Setcourses(response.data.data);
        console.log(response.data.data);
    }).catch((error)=>{
            console.log(error.response?.data);
    })
}


const removeCourse=(studentId,courseId)=>{

api.post(`/removeCourse/${studentId}`,{
    course_id:courseId
})
.then((response)=>{
    console.log(response.data);
    getPagination(currentPage);
})
.catch((error)=>{
    console.log(error.response?.data);
})
};

const assignCourse = (studentId) => {
    api.post(`/students/${studentId}/assign-courses`, {
        course_id: selectedCourses[studentId] || []
    })
    .then((response) => {
        console.log(response.data);

        SetselectedCourses({
            ...selectedCourses,
            [studentId]: []
        });

        getPagination(currentPage);
    })
    .catch((error) => {
        console.log(error.response?.data);
    });
};

    const getPagination=(page = 1) => {
        
      api.get(`/pagination?page=${page}&per_page=5`)
      .then((response)=>{
           console.log("Student Data:", response.data.data.data);
             console.log("FULL RESPONSE:", response.data);

            console.log("STUDENTS:", response.data.data.data);
        Setstd(response.data.data.data);
        SettotalStudents(response.data.data.total);
        SetcurrentPage(response.data.data.current_page);
         SetlastPage(response.data.data.last_page);
      })  .catch((error)=>{
            console.log(error);
      })
    };

    const resetForm = () => {
        SetselectedCourses({});
        SeteditId(null);
        Setname("");
        Setemail("");
        Setage("");
        Setphone("");
        Seterrors({});
    };

    const handlesubmit = (e) => {
       
        e.preventDefault();
 Setsuccess(null);

        const stdData = {
            name,
            email,
            age,
            phone
        };

        if (editId) {
            Setloading(true);
            api.put(`/updatestd/${editId}`, stdData)
                .then(() => {
                    getPagination();
                    resetForm();
                Setloading(false);
               setTimeout(() => {
                 Setsuccess("Student updated successfully!");
               }, 1000);
                })
                .catch((error) => {
                    if(error.response?.status=== 422){
                        Seterrors(error.response.data.errors);
                        SeterrorMessage(error.response.data.message || "something went wrong");
                        Setsuccess("");
Setloading(false);
                    }else{
                       SeterrorMessage(
    error.response?.data?.message || "Something went wrong!"
);
                    }
                  
                });
        } else {
            api.post("/store", stdData)
                .then(() => {
                    getPagination();
                    resetForm();
                  setTimeout(() => {
                      Setsuccess("Student added successfully!");
                  }, 1000);
                })
                .catch((error) => {
                   if(error.response?.status=== 422){
                        Seterrors(error.response.data.errors);
                    }else{
                         SeterrorMessage(
    error.response?.data?.message || "Something went wrong!"
);
                    }
                });
        }
    };

    const deleteStudent = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            api.delete(`/destroy/${id}`)
                .then(() => {
                    getPagination(currentPage);
                    Setsuccess("Student deleted successfully!");
                })
                .catch((error) => {
                    console.log(error.response?.data);
                });
        }
    };

    const searchStudents=()=>{
        api.get(`/search?search=${search}`).then((response)=>{
            Setstd(response.data.data)
        }).catch((error)=>{
            console.log(error);
        })
    }

useEffect(()=>{
getCourse();
},[]);

useEffect(() => {
    const timer = setTimeout(() => {
        if (search.trim() === "") {
            getPagination(1);
        } else {
            searchStudents();
        }
    }, 400);

    return () => clearTimeout(timer);
}, [search]);

return (
  <div>

<nav className="navbar">
    <h2>Student Management</h2>

    <div className="nav-links">

        <button onClick={() => navigate("/dashboard")}>
            Students
        </button>

        <button onClick={() => navigate("/course")}>
            Courses
        </button>

        <button onClick={onLogout}>
            Logout
        </button>

    </div>
</nav>
{errorMessage && (
    <p style={{color:"red"}}>
        {errorMessage}
    </p>
)}

{success && <p style={{color:"green"}}> 
    {success}
    </p>}


<div className="show-std-card">

<div className="card-title">
    Our Total Students
</div>

<div className="card-body">
    {totalStudents}
</div>

</div>



<div className="show-course-card">

<div className="card-title">
    Our Total Courses
</div>

<div className="card-body">
{courses.map((course,idx)=>(
    <div key={idx}>
    <div>
{course.course_name}
    </div>
    </div>
))}
</div>

</div>


<div className="stats-card">
    <h3>Total Course Assignments</h3>
    <h1>{totalAssignments}</h1>
</div>

<div className="student-form">
    <h3>Add Student</h3>
  <form onSubmit={handlesubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => Setname(e.target.value)}
      />
      {errors.name && <p>{errors.name[0]}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => Setemail(e.target.value)}
      />

      {errors.email && <p>{errors.email[0]}</p>}
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => Setage(e.target.value)}
      />

      {errors.age && <p>{errors.age[0]}</p>}
      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => Setphone(e.target.value)}
      />

      {errors.phone && <p>phone field is required</p>}
      <button type="submit" disabled={loading}>
        {loading
        ? "Please wait..."
    : editId
    ? "updated student"
: "add student"}
      </button>
    </form>
</div>
  
{success && <p>{success}</p>}
{errorMessage && <p>{errorMessage}</p>}
    <hr />

    {/* Search */}
<input className="search-input"
      type="text"
      placeholder="Search by name or email"
      value={search}
      onChange={(e) => Setsearch(e.target.value)}
    />

    {/* Student List */}
    
    {std && std.length > 0 &&  std.map((student) => (
      <div className="student-card" key={student.id}>
        <h3>{student.name}</h3>
        <p>Email: {student.email}</p>
        <p>Age: {student.age}</p>
        <p>Phone: {student.phone}</p>

        <button onClick={() => viewStudents(student.id)}>
          View Details
        </button>

        <button
          onClick={() => {
            SeteditId(student.id);
            Setname(student.name);
            Setemail(student.email);
            Setage(student.age);
            Setphone(student.phone);
          }}
        >
          Edit
        </button>

        <button onClick={() => deleteStudent(student.id)}>
          Delete Student
        </button>

        <hr />

        {/* Assigned Courses */}
       <div className="assigned-courses">
    <h3>Assigned Courses</h3>

    {student.courses?.length > 0 ? (
        student.courses.map((course) => (
            <div key={course.id}>
                <span>{course.course_name}</span>

                <button onClick={() => removeCourse(student.id, course.id)}>
                    Remove Course
                </button>
            </div>
        ))
    ) : (
        <p>No courses assigned.</p>
    )}
</div>
        {/* Assign Courses */}
       <div className="assign-course">
    <h3>Assign Course</h3>

    {courses.map((course) => (
        <label key={course.id}>
            <input
                type="checkbox"
                checked={(selectedCourses[student.id] || []).includes(course.id)}
                onChange={(e) => {
                    const oldCourses = selectedCourses[student.id] || [];

                    SetselectedCourses({
                        ...selectedCourses,
                        [student.id]: e.target.checked
                            ? [...oldCourses, course.id]
                            : oldCourses.filter((id) => id !== course.id)
                    });
                }}
            />
            {course.course_name}
        </label>
    ))}

    <button onClick={() => assignCourse(student.id)}>
        Assign Courses
    </button>
</div>
      </div>
    ))}

    {/* Student Details - Outside std.map() */}
   {studentDetails && (
    <div>
        <h2>Student Details</h2>

        <button onClick={() => SetstudentDetails(null)}>
            Close Details
        </button>

        <p>Name: {studentDetails.name}</p>
        <p>Email: {studentDetails.email}</p>
        <p>Age: {studentDetails.age}</p>
        <p>Phone: {studentDetails.phone}</p>

        <h3>Assigned Courses</h3>

        {studentDetails.courses?.map((course, index) => (
    <p key={`${course.id}-${index}`}>
        {course.course_name}
    </p>
))}
    </div>
)}

    {/* Pagination */}
    {search.trim()==="" &&(
        <>
       <div className="pagination-container">
  <button
    className="page-btn"
    onClick={() => getPagination(currentPage - 1)}
    disabled={currentPage === 1}
  >
    Previous
  </button>

  <span className="page-number">
    Page {currentPage} of {lastPage}
  </span>

  <button
    className="page-btn"
    onClick={() => getPagination(currentPage + 1)}
    disabled={currentPage === lastPage}
  >
    Next
  </button>
</div>

 </>
    )}
  
  </div>
);
}

export default Dashboard;