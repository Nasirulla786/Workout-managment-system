import jwt from "jsonwebtoken"

const generateToken = (id:string)=>{
    try {
        const token = jwt.sign({id} ,process.env.JWT_SECRET || "@helloraaz");
        if(!token){
            throw new Error("Token not found..!");
        }

        else{
            return token;
        }


    } catch (error) {
        console.log("token error")
        throw error

    }

}


export default generateToken;
