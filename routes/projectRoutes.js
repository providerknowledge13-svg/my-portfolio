const router = require("express").Router();
const Project = require("../models/Project");

// GET all projects
router.get("/", async (req,res)=> {
    const projects = await Project.find();
    res.json(projects);
});

// POST new project
router.post("/", async (req,res)=> {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
});

// DELETE project
router.delete("/:id", async (req,res)=> {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message:"Project Deleted" });
});

// UPDATE project
router.put("/:id", async (req,res)=>{
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(updated);
});

module.exports = router;