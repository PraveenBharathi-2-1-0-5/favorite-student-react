
import { useContext } from "react";
import { StudentContext } from "../context/studentContext";

function FavouriteStudents() {

  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div className="container">

      <h2>Favourite Students</h2>

      <div className="student-container">

        {favourites.length === 0 ? (

          <p>No favourite students added yet</p>

        ) : (

          favourites.map((student) => (

            <div className="card" key={student.id}>

              <h3>{student.name}</h3>

              <p>Roll No: {student.rollNo}</p>

              <button
                className="remove-btn"
                onClick={() => removeFavourite(student.id)}
              >
                Remove
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default FavouriteStudents;
