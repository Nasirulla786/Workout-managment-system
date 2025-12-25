'use client'
import React from 'react'

import DayCard from './DayCard';
import { useRouter } from 'next/navigation';

const LeftSide = () => {

    const data = [
  { day: "Monday", workoutSchedule: "Chest" },
  { day: "Tuesday", workoutSchedule: "Back" },
  { day: "Wednesday", workoutSchedule: "Legs" },
  { day: "Thursday", workoutSchedule: "Shoulders" },
  { day: "Friday", workoutSchedule: "Arms" },
  { day: "Saturday", workoutSchedule: "Cardio" },
  { day: "Sunday", workoutSchedule: "Rest" },
];

const router = useRouter();
  return (
    <div className='w-full h-full flex flex-col gap-5  justify-center '>

        {
            data?.map((e)=>{
                return(
                    <div key={e.day} onClick={()=>{
                        router.push("/routine/"+e.day)

                    }} >
                        <DayCard data={e} />
                    </div>
                )
            })
        }



    </div>
  )
}

export default LeftSide
