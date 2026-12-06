const express = require("express");
const router = express.Router();
const produtoController = require("../controllers/produtoController");
const autenticar = require("../middlewares/autenticar");

router.use(autenticar);
router.get("/", produtoController.listar);
router.post("/", produtoController.criar);

module.exports = router;
