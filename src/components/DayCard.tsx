import React from "react";

const DayCard = ({ data }: { data: any }) => {
  return (
    <div className="w-[80%] h-15 rounded-2xl border-white bg-green-400 p-2 flex items-center justify-between px-5 cursor-pointer">
      <div>{data?.day}</div>

      <div>{data?.workoutSchedule}</div>
    </div>
  );
};

export default DayCard;
