const { posttable} = require("../models");

//CREATE TABLE

exports.createPost = async (req, res) => {
    const { email, title,description, author } = req.body;
    try {
        const data = { email, title, description, author };
        const post = await posttable.create(data);

        return res.status(201).json({
            message: "Post created successfully",
            data:post
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error creating post",
            error: error.message,
        });
    }
};
exports.findall = async (req, res) => {
  try {
    const post = await posttable.findAll();
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: "internal error", error: error.message });
  }
};
exports.findOne = async (req, res) => {
  try {
    const post = await posttable.findbyPK();
    if(!post) {
   return res.status(200).json({message:"Post not found"});
    } 
    res.status(200).json(post);
  } catch (error) {
   res.status(500).json({ message: "internal error", error: error.message });
  }
};


  exports.update = async (req, res) => {
  try {
    const [updated] = await posttable.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: "Post  not found" });
    res.status(200).json({ message: "Post updated" });
  } catch (error) {
    res.status(500).json({ message: "internal error", error: error.message });
  }
};

exports.deleteOnepost = async (req, res) => {
  try {
    const deleted = await posttable.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: "Post not found" });
    res.status(200).json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: "internal error", error: error.message });
  }
};

  