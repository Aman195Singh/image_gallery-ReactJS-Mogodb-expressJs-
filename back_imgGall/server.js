const express = require ("express");
const mongoose = require("mongoose");
const cors = require("cors");

const port =4000;
const app =express();
app.use(cors());
app.use(express.json());



mongoose.connect(`mongodb+srv://aman195singh3107:EHYkTl7bTXcXPWm4@cluster0.fz7e4pm.mongodb.net/test?retryWrites=true&w=majority&appName=Cluster0`, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
.then(()=>{
    console.log("DB connected");
})
.catch((err)=>{
    console.error("DB connection error ",err)
})



const imageSchema  = new mongoose.Schema({
    url:{type: String ,required:true},
})

const Image = mongoose.model("Image",imageSchema);

app.get("/api/img" ,async(req, res)=> {
    try{
        const images = await Image.find();
        res.json(images);
    }catch (err) {
    res.status(500).json({ error: "Failed to fetch images" });
  }
});

app.post("/api/img", async (req, res) => {
  try {
    const newImage = new Image({ url: req.body.url });
    await newImage.save();
    res.json(newImage);
  } catch (err) {
    res.status(500).json({ error: "Failed to save image" });
  }
});

app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`)
})