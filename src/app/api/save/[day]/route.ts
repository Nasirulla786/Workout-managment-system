import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import jwt from 'jsonwebtoken'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    console.log(body);

    // 🔐 token se user nikaalo
    const token = req.cookies.get('token')?.value
    if (!token) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!)
    if(!decoded){
         return NextResponse.json({ message: 'not decoded' }, { status: 401 })

    }

    const sch = await prisma.routine.create({
        data:{
            userID:decoded.id,
            workouts : body
        }
    })

    return NextResponse.json({
      success: true,
      message: 'Workout saved successfully!',
      data: sch
    })

  } catch (error) {
    console.log(error)
    return NextResponse.json({ message: 'Error saving workout' }, { status: 500 })
  }
}



// export async function GET() {
//   const workout = await prisma.routine.findMany();

//   if(!workout){
//      return NextResponse.json({ message: 'workout not found' }, { status: 500 })
//   }

//    return NextResponse.json({data:workout})



// }
