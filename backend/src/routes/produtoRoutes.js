const express = require("express");
const router = express.Router();
const produtoController = require("../controllers/produtoController");
const authController = require("../controllers/authController");

router.get("/", produtoController.listar);
router.post("/", produtoController.criar);
router.post("/cadastro", authController.cadastrar);

module.exports = router;
