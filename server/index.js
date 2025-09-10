const express = require('express');
const cors = require("cors");
const app = express();
app.use(cors());
app.get('/api',async (req,res)=>{
    try{
        const data = await fetch("https://dummyjson.com/recipes?limit=110&skip=0");
        const jsonData = await data.json();
        const usefulData = [];
        for(var i=0; i<jsonData.recipes.length; i++){
            var usefulDataNested = [];
            for(var j=0; j<3; j++){
                usefulDataNested.push(jsonData.recipes[i+j]);
            }
            usefulData.push(usefulDataNested);
        }
        res.json(usefulData);
    } catch(err){
        res.status(404);
    }
});
app.listen(3000, ()=>{
    console.log("server listening");
})