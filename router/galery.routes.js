const { Router } = require("express");
const upload = require("../middleware/galery.middleware");

const {getAllGallery,getOneGallery,addGallery,updateGallery,deleteGallery} = require("../controller/galery.controller");

const galeryRouter = Router();

galeryRouter.get("/get_all_galery", getAllGallery);
galeryRouter.get("/get_one_galery/:id", getOneGallery);
galeryRouter.post("/add_galery", upload.single("file"), addGallery);
galeryRouter.put("/update_galery/:id", upload.single("file"), updateGallery);
galeryRouter.delete("/delete_galery/:id", deleteGallery);

module.exports = galeryRouter;
