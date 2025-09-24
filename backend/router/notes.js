import express from "express";
import db from "../config/db.js"

const router = express.Router();

router.post("/", (req, res) => {

    const { note_text } = req.body;
    const query = "INSERT INTO notes(note_text) VALUES(?)";

    db.query(query, [note_text], (err, result) => {

        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to save note" });
        }
        res.json({ id: result.insertId, note_text });
    });
});


router.get("/",(req,res)=>{

    const query="SELECT*FROM notes ORDER BY created_at DESC";

    db.query(query,(err,result)=>{

        if(err){
            console.error(err);
            return res.status(500).json({error:"failed to save note"});
        }
        res.json(result);
    });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM notes WHERE id = ?";

  db.query(query, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Failed to delete note" });
    }
    res.json({ success: true });
  });
});

export default router;