const User = require("../models/user");
const bcryptjs = require("bcryptjs");
var jwt = require('jsonwebtoken');


/**
 * signup
 *1) register -> add new user in DB 
 * 2) Check for already email present in db 
 * 3)yes-> already register please login 
 * 4) no-> save()
 * 5)password -> bcryptjs
 */

exports.signup = async(req , res)=>{
    try{
        //req.body parameters
       const {name, email,password}=req.body;
       const userRecord =await User.find({email});
       // check for email alredy present in data base 
       if(userRecord.length !=0){
        return res.status(200).json({
            message:"Already registered please login"
        })
       }
       // no-> password->bcryptjs + save()
       const hashedpassword= await bcryptjs.hash(password,10);
       await User.insertOne({
        name,
        email,
        password:hashedpassword
       })
       return res.status(200).json({
        message:"user register successfully"
       })

    }
    catch(error){
       console.log(error);
       return res.status(400).json({
        message:"something went wrong"
       })
    }
} 

/**
 * for signin 
 * 1)got the email and password from frontend/postman
 * 2) check for already emial present in db
 * 3)no-> then send error messsage , please register 1str
 * 4)yes-> 2) password is match-> we have to use       bcryptjs    hash method 
 * 5)no-> "authentication failed! password is not matching"
 * 6) yes =>3) send authertoken -> for auther token we need jwt(json webtoken) 
 * 
 */

exports.signin = async(req, res) => {
    try{
        const {email, password}=req.body;
        const userRecord = await User.findOne({email});
        console.log(userRecord);
    
    //check for the condition where email is already present in DB
    if(userRecord  == null){
        return res.status(200).json({
            message:"please register first"
        })
    }
    // condition for matching password
    const matched= await bcryptjs.compare(password, userRecord.password);
    if(!matched){
        return res.status(200).json({
            message:"Authentication is failed, password is not ,matched "
        })

    }
    //send auther token 
    const authtoken= jwt.sign({_id: userRecord._id}, process.env.JWT_TOKEN)
    return res.status(200).json({
        message: "authentication successful",
        authtoken
    })
}
    catch(error){
        console.log(error);
        return res.status(400).json({
            message:"something wents wrong"
        })

    }
}
// Authorization
// authtoken : back end kadun generate zalela authtoken ha front end la send karun save kela jato -> tyala request header madhun send krycha ahe
//1) check for authtoken req.header("Authorization")-> returns 400 response
// 2)"bearer authtoken" (bearer authtoken jar string asel tr aplyla fakta authtoken hav asel bearer cut karun tya sathi apan split method use karto  )
// 3) JWT.verify->no-> return 400 response
//4)next( )
exports.authenticate = async (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");

        if (!authHeader) {
            return res.status(401).json({
                message: "Token not found"
            });
        }

        // Authorization: Bearer <token>
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Token not found"
            });
        }

        const validateToken = jwt.verify(token, process.env.JWT_TOKEN);
        req.user = validateToken;
        next();

    } catch (error) {
        console.log(error);
        return res.status(401).json({
            message: "Invalid or malformed token"
        });
    }
};




