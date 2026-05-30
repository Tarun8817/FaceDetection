const express = require("express")
const upload = require("../middlewares/upload.middlewares")
const router = express.Router()
const songController = require("../controllers/song.controller.js")

/**
 * POST /api/songs/
*/

router.post("/",upload.single("songs"),songController.uploadSong)

module.exports = router
