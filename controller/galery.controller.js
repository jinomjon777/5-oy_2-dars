const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-system");

const getAllGallery = async (req, res) => {
  try {
    const gallery = read_file("galery.json");

   res.status(200).json(gallery);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const getOneGallery = async (req, res) => {
  try {
    const { id } = req.params;

    const gallery = read_file("galery.json");

    const founded = gallery.find((item) => item.id === id);

    if (!founded) {
      return res.status(404).json({
        message: "Not found",
      });
    }

   res.status(200).json(founded);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const addGallery = async (req, res) => {
  try {
    const { type } = req.body;

    const gallery = read_file("galery.json");

    if (!req.file) {
      return res.status(400).json({
        message: "File required",
      });
    }

    if (!type) {
      return res.status(400).json({
        message: "Type required",
      });
    }

    gallery.push({
      id: v4(),
      image: `http://localhost:4001/upload/image/${req.file.filename}`,
      type
    });

    write_file("galery.json", gallery);

    return res.status(201).json({
      message: "Added",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const updateGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const { type } = req.body;

    const gallery = read_file("galery.json");

    const founded = gallery.find((item) => item.id === id);

    if (!founded) {
      return res.status(404).json({
        message: "Not found",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "File required",
      });
    }

    gallery.forEach((item) => {
      if (item.id === id) {
        item.image = `http://localhost:4001/upload/image/${req.file.filename}`;
        item.type = type ? type : item.type
      }
    });

    write_file("galery.json", gallery);

    return res.status(200).json({
      message: "Updated",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const deleteGallery = async (req, res) => {
  try {
    const { id } = req.params;

    const gallery = read_file("galery.json");

    const founded = gallery.find((item) => item.id === id);

    if (!founded) {
      return res.status(404).json({
        message: "Not found",
      });
    }

    gallery.forEach((item, idx) => {
      if (item.id === id) {
        gallery.splice(idx, 1);
      }
    });

    write_file("galery.json", gallery);

    return res.status(200).json({
      message: "Deleted",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllGallery,
  getOneGallery,
  addGallery,
  updateGallery,
  deleteGallery,
};
