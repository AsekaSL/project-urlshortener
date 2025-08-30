const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UrlScehma = new Schema({
    url : String,
    short_url: Number
});

const Urls = mongoose.model("Urls", UrlScehma);

module.exports = Urls;