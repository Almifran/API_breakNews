const userRoute = require("./src/routes/user.routes")
const  express = require('express')
const app = express()
const connectDB = require('./src/database/db');

//Metodos http
//GET pega uma info [READ]
//POST cria uma info[CHANGE]
//PUT muda toda info [UPDATE]
//PUSH muda parte da info[UPDATE]
//DELETE elimina uma info [DELETE]
/*app.get("/",(req,res)=>{
    res.send("Hello word");  
})*/
connectDB()
app.use(express.json())
app.use("/user",userRoute.route)
app.listen(3000,()=>{
    console.log("API_BREAKNEWS On!")
})