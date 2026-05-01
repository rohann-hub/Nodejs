// CREATE the server in this File

const express = require('express');
const noteModel = require('./models/note.model');


const app = express();
app.use(express.json());  // to parse the body of the request in json format ( middleware)


/*

POST /notes - create a new note
GET /notes - get all notes
GET /notes/:id - get a note by id
PATCH /notes/:id - update a note by id
DELETE /notes/:id - delete a note by id


*/


app.post("/notes", async (req, res) => {

    const data = req.body /* {title , description} */

    await noteModel.create({
        title : data.title,
        description : data.description
    })

    res.status(201).json({
        message : "Note created successfully"
    })
})

app.get("/notes", async (req , res) => {

    const notes = await noteModel.find() // its return array

    res.status(200).json({
        message : "Notes fetched successfully",
        notes : notes 
    })
})

app.delete("/notes/:id" , async (req , res) => {
    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id : id
    })

    res.status(200).json({
        message : "Note deleted successfully"
    })
})


app.patch("/notes/:id" , async (req , res) => {
    const id = req.params.id
    const description = req.body.description

    await noteModel.findOneAndUpdate({ _id : id }, { description : description })

    res.status(200).json({
        message : "Note updated successfully"
    })
    
})


module.exports = app