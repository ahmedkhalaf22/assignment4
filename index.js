const express=require("express")
const fs=require("node:fs")
const path=require("node:path")
const app=express()


//1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)

/* app.use(express.json())
app.post("/user",(req,res)=>{
   let users= fs.readFileSync(path.resolve(__dirname,"users.json"),"utf-8")
        users=JSON.parse(users)
    
    const emaliExist=users.some((user)=>{
            return user.email === req.body.email
           })
    if(emaliExist){
        res.status(400).json({message:"Email already exists"})
        return;
    }       
    users.push(req.body)
    fs.writeFileSync(path.resolve(__dirname,"users.json"),JSON.stringify(users))
    res.status(201).json({success: true,message: "User added successfully"})
})


const port= 3000
app.listen(port,()=>{
    console.log("aplication is running on port",port);
    
})
 */




//2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. 


/* app.use(express.json())
app.patch("/user/:id",(req, res) =>{
    const {id}= req.params
    
    let users= fs.readFileSync(path.resolve(__dirname,"users.json"),"utf-8")
        users=JSON.parse(users)
    const userIndex = users.findIndex((user) => {
     return   user.id == id
    })
    if(userIndex==-1){
     return   res.status(404).json("user not found")
    }
    Object.assign(users[userIndex],req.body)
    fs.writeFileSync(path.resolve(__dirname, "users.json"),JSON.stringify(users))

    res.status(200).json({message: "User updated successfully"
  })
})


const port= 3000
app.listen(port,()=>{
    console.log("aplication is running on port",port);
    
}) */


//3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params

/* app.use(express.json())


app.delete("/user/:id",(req, res) =>{
    const {id}= req.params
    let users= fs.readFileSync(path.resolve(__dirname,"users.json"),"utf-8")
        users=JSON.parse(users)
    const userIndex = users.findIndex((user) => {
     return   user.id == id
    })
    if(userIndex==-1){
     return   res.status(404).json("user not found")
    }    
    users.splice(userIndex, 1)
    fs.writeFileSync(path.resolve(__dirname,"users.json"), JSON.stringify(users))

    res.status(200).json({message:"User deleted successfully"})

})



const port= 3000
app.listen(port,()=>{
    console.log("aplication is running on port",port);
    
}) */




//4  Create an API that gets a user by their name. The name will be provided as a query parameter


/* app.use(express.json())

app.get("/user/getByName",(req,res)=>{
const name =req.query.name

let users=fs.readFileSync(path.resolve(__dirname,"users.json"),"utf-8")
users = JSON.parse(users)

const user = users.find((user) =>{
   return user.name.toLowerCase() === name.toLowerCase()
 
})
    if(!user){
        return res.status(404).json({success:false, message:"User not found"});
    }
    res.status(200).json(user)
})


const port= 3000
app.listen(port,()=>{
    console.log("aplication is running on port",port);
    
})  */




//5 Create an API that gets all users from the JSON file

/* app.use(express.json())

app.get("/user",(req,res)=>{

let users=fs.readFileSync(path.resolve(__dirname,"users.json"),"utf-8")
users = JSON.parse(users)    
res.status(200).json(users)
})



const port= 3000
app.listen(port,()=>{
    console.log("aplication is running on port",port);
    
}) */


//7  Create an API that gets User by ID 


/* app.get("/user/:id", (req, res) => {
const { id } = req.params
let users = fs.readFileSync(path.resolve(__dirname, "users.json"), "utf-8")

 users = JSON.parse(users)

 const user = users.find((user) => {
   return user.id == id
 })

 if (!user) {
return res.status(404).json({success: false, message: "User not found"})}

res.status(200).json(user)
})


const port= 3000
app.listen(port,()=>{
    console.log("aplication is running on port",port);
    
}) */