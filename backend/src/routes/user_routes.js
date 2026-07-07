const express = require("express");
const router = express.Router();

const {createUser,getUser,getUserById,updateUserById,deleteUserById} = require("../controllers/user_controller");

router.post("/",createUser);
router.get("/",getUser);
router.get("/:id",getUserById);
router.put("/:id",updateUserById);
router.delete("/:id",deleteUserById);
module.exports = router;