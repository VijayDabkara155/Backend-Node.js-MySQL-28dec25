const express = require('express')
const crypto = require('crypto');
const bcrypt = require('bcrypt');

const app = express()
const port = 3000
const SALT_ROUNDS = 10;
// enable json body parsing
app.use(express.json())

const mysql = require('mysql2');
// to connect to database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'justdial_db',
  port: 3306,
  password: '',
});

connection.addListener('error', (err) => {
  console.log(err);
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post('/api/auth/local/register',async (req,res) =>{

  console.log('request.query ->', req.query);
  console.log('request.params ->', req.params);
  console.log('request.body ->', req.body);
  console.log(req.body.fname);
  let fname = req.body.fname;
  let lname = req.body.lname;
  let role_id = req.body.role_id;
  let username = req.body.username;
  // built in module crypto to hash password
  // let password = crypto.createHash('md5').update(req.body.password).digest('hex');
  // let password = crypto.createHash('SHA1').update(req.body.password).digest('hex');
  // let password = crypto.createHash('SHA256').update(req.body.password).digest('hex');
  // let password = crypto.createHash('SHA512').update(req.body.password).digest('hex');
  let password = await bcrypt.hash(req.body.password, SALT_ROUNDS);
  // using bcrypt to hash password third party module


  // A simple SELECT query
  connection.query(
    `insert into users (fname,lname,role_id,username,password) values ('${fname}', '${lname}', ${role_id}, '${username}', '${password}')`,
    function (err, results, fields) {
      res.status(201).send(results);
      console.log(results); // results contains rows returned by server
      console.log(fields); // fields contains extra meta data about results, if available
    }
  )
  
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
