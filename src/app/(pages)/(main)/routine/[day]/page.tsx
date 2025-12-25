"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const page = () => {
  const params = useParams();
  const day = params.day;

  const [row, setRow] = useState([
    { Exercise: "", Sets: "", Reps: "" }
  ]);



  useEffect(() => {
  const loadWorkout = async () => {
    try {
      const res = await fetch(`/api/save/${day}`);
      const data = await res.json();

      if (data.workouts?.length > 0) {
        setRow(data.workouts);
      }
    } catch (err) {
      console.log("load error");
    }
  };

  loadWorkout();
}, [day]);


  // 🔹 2. Add row
  const handleAddRow = () => {
    setRow([...row, { Exercise: "", Sets: "", Reps: "" }]);
  };

  // 🔹 3. Save data
  const handleSaveData = async () => {
    try {
      await fetch(`/api/save/${day}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(row)
      });

      alert("Workout Saved ✅");
    } catch (error) {
      console.log("save error");
    }
  };

  return (
    <div className="text-black">
      <table className="border border-black border-collapse w-full">
        <thead>
          <tr>
            <th className="border p-2">Exercise</th>
            <th className="border p-2">Sets</th>
            <th className="border p-2">Reps</th>
          </tr>
        </thead>

        <tbody>
          {row.map((e, i) => (
            <tr key={i}>
              <td className="border p-2">
                <input
                  className="w-full outline-none"
                  value={e.Exercise}
                  onChange={(ev) => {
                    const copy = [...row];
                    copy[i].Exercise = ev.target.value;
                    setRow(copy);
                  }}
                />
              </td>

              <td className="border p-2">
                <input
                  className="w-full outline-none"
                  value={e.Sets}
                  onChange={(ev) => {
                    const copy = [...row];
                    copy[i].Sets = ev.target.value;
                    setRow(copy);
                  }}
                />
              </td>

              <td className="border p-2">
                <input
                  className="w-full outline-none"
                  value={e.Reps}
                  onChange={(ev) => {
                    const copy = [...row];
                    copy[i].Reps = ev.target.value;
                    setRow(copy);
                  }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4">
        <button onClick={handleAddRow}>Add Row</button>
      </div>

      <div className="mt-2">
        <button onClick={handleSaveData}>Save Workout</button>
      </div>
    </div>
  );
};

export default page;
