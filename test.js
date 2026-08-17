const mongoose = require("mongoose");
const dns = require("dns");

// Force Node to use Google and Cloudflare DNS to resolve MongoDB Atlas SRV records
dns.setServers(["8.8.8.8", "1.1.1.1"]);

mongoose
  .connect("mongodb+srv://brindasinghsunar_db_user:mongobrinda@cluster0.andpjsj.mongodb.net/?appName=Cluster0")
  .then(() => {
    console.log(" Connected");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });