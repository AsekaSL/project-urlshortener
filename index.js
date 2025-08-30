require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const urlparser = require('url');
const dns = require('dns');
const mongoose = require('mongoose');
const Urls = require('./url.js');

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.post('/api/shorturl', (req, res) => {
  const url = req.body.url;

  const dnslookup = dns.lookup(urlparser.parse(url).hostname, async (error, address) => {
    if(!address) {
      res.send({error: "Invalid URL"})
    }else {

      const urlCount = await Urls.countDocuments();

      const urlModel = new Urls({
        url,
        short_url: urlCount
      })
      const result = await urlModel.save();
      
      res.send({original_url: url, short_url: urlCount})
    }
  })
});

app.get("/api/shorturl/:short_url", async (req, res) => {
  const shortUrl = req.params.short_url;
  const urlDoc = await Urls.findOne({short_url: shortUrl});
  
  res.redirect(urlDoc.url);
})


const connect = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/");
    console.log("Successfully conneted to MongoDb")
  } catch (error) {
    console.log(error);
  }
}

connect();

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});
