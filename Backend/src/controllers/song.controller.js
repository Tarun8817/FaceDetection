const songModel = require("../models/song.model")
const id3 = require("node-id3")
const storageService = require("../services/storage.service")
async function uploadSong(req, res) {
    const songBuffer = req.file.buffer
    const tags = id3.read(songBuffer)

    console.log(tags)

    res.send("Song uploaded")
}

module.exports = { uploadSong }