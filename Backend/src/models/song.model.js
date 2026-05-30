const mongosse = require('mongoose')


const songSchema = new mongosse.Schema({
    url:{
        type:String,
        required:true
    },
    posterUrl:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true
    }
})


const songModel = mongosse.model("songs",songSchema)

module.exports = songModel