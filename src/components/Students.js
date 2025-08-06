import React, { useState } from "react";

function Student() {
  const [students, setStudents] = useState([]);
  const [id, setid] = useState();
  const [name, setname] = useState();
  const [course, setcourse] = useState();

  const saveStudent = (e) => {
    e.preventDefault();

    const newStudent = { id, name, course };
    setStudents([...students, newStudent]);
    setid(" ");
    setname(" ");
    setcourse(" ");
    console.log(students);
  };

  return (
    <div class="container">
      <div class="card">
        <div class="card-header">
          <h1>Student Form</h1>
        </div>
        <div class="card-body">
          <form>
            <div classname="mb-3">
              <label for="exalpleid" className="form-label">
                StudentId
              </label>
              <input
                type="Number"
                className="form-control"
                id="id"
                name="id"
                onChange={(e) => setid(e.target.value)}
              />
            </div>
            <div classname="mb-3">
              <label for="exalpleName" className="form-label">
                Student Name
              </label>
              <input
                type="text"
                className="form-control"
                id="Name"
                name="Name"
                onChange={(e) => setname(e.target.value)}
              />
            </div>
            <div classname="mb-3">
              <label for="exalplecource" className="form-label">
                Student Cource
              </label>
              <input
                type="text"
                className="form-control"
                id="cource"
                name="cource"
                onChange={(e) => setcourse(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={saveStudent}>
              Save
            </button>
          </form>
        </div>
      </div>
      <div className="card-body">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    style={{ marginRight: 10 }}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{ marginRight: 10 }}
                  >
                    {" "}
                    View
                  </button>
                  <button className="btn btn-warning">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Student;
