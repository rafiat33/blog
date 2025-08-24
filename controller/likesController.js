const { likestable} = require("../models");

//CREATE TABLE

exports.createlikes = async (req, res) => {
    const { postId,numberoflikes,email } = req.body;
    try {
        const data = { postId, numberoflikes, email };
        const post = await likestable.create(data);

        return res.status(201).json({
            message: "Post created successfully",
            data:like
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error liking post",
            error: error.message,
        });
    }
};
exports.findall = async (req, res) => {
  try {
    const likes = await likestable.findAll();
    res.status(200).json(likes);
  } catch (error) {
    res.status(500).json({ message: "internal error", error: error.message });
  }
};
exports.findOne = async (req, res) => {
  try {
    const likes = await likestable.findbyPK();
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
    const [updated] = await likestable.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: "likes  not found" });
    res.status(200).json({ message: "likes updated" });
  } catch (error) {
    res.status(500).json({ message: "internal error", error: error.message });
  }
};

exports.deleteOnepost = async (req, res) => {
  try {
    const deleted = await likestable.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: "Post not found" });
    res.status(200).json({ message: "likes deleted" });
  } catch (error) {
    res.status(500).json({ message: "internal error", error: error.message });
  }
};

  