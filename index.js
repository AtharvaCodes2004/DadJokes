import express from 'express';
import bodyParser from 'body-parser';
import axios from 'axios'

const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
app.set("view engine", "ejs")

app.get("/", async(req,res)=>{
    try{
        const response = await axios("https://sv443.net/jokeapi/v2/joke/Any")
        const result = response.data;
        res.render("index", {data:result, error:null})

        
    }catch(error){
        console.log(error)
        res.render("index", {result:null, error:"Joke not found"})
    }
})

app.post("/", async(req, res)=>{
    try{
        const type = req.body.type;
        const category = req.body.category|| "any";
        const flags = req.body.flags;
        const response = await axios(`https://sv443.net/jokeapi/v2/joke/${category}?type=${type}&blacklistFlags=${flags}`)
        const result = response.data
        
        if(result.error){
            return res.render("index", {result:null, error: `No joke found 🥲`})
        }
        res.render("index", {data:result, error:null})
        console.log(result)
    }catch(error){
        res.status(404).render("index", {error: "Unable to find a joke.."})
    }
})
app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})