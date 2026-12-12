
import { useContext } from "react";
import { StudentContext } from "../context/studentContext";

function StudentList() {

  const { addFavourite, favourites } = useContext(StudentContext);

  const students = [
    { id: 1, name: "Arun", rollNo: "101" },
    { id: 2, name: "Bala", rollNo: "102" },
    { id: 3, name: "Charan", rollNo: "103" },
    { id: 4, name: "David", rollNo: "104" },
    { id: 5, name: "Ezhil", rollNo: "105" }
  ];

  return (
    <div className="container">

      <h2>Student List</h2>

      <div className="student-container">

        {students.map((student) => {

          const isFavourite = favourites.some(
            (item) => item.id === student.id
          );

          return (
            <div className="card" key={student.id}>

              <h3>{student.name}</h3>

              <p>Roll No: {student.rollNo}</p>

              <button
                onClick={() => addFavourite(student)}
                disabled={isFavourite}
              >
                {isFavourite ? "Added to Favourite" : "Add to Favourite"}
              </button>

            </div>
          );

        })}

      </div>

    </div>
  );
}

export default StudentList;
