// const express = require('express');
// const fs = require('fs');
// const { encrypt ,decrypt } = require('./crypto');
// const app = express();

// const PORT= 7000;

// // function checkHeader(req,res,next){
// //           //const User_Id = req.headers['x_user_id'];
// //           const userId = req.headers['x-user-id']; 
// //           if(userId == '1234'){
// //               next();
// //           }else{
// //               res.status(203).json({message:'Unauthorized !!'})
// //           }
// // };

// // app.use(checkHeader());

// app.get('/',(req,res) =>{
//      res.setHeader('x_user_id','1234');
//      res.send('Hello World !!');
// });

// app.delete('/file-delete',(req,res) =>{
//     fs.unlink('name.txt',(err) =>{
//          if(err){
//             console.log("Error occured !");
//             res.status(400).json({message:'Error occured in File Deletion'});
//          }
//          res.status(200).json({message:'File Deleted '});
//     })
// });

// app.get('/create/:value',(req,res) =>{
//      const data = req.params.value;
//      fs.writeFile('value.ts',data,'utf8',(err) =>{
//           if(err){
//                console.log('Error in write File !!');
//                res.status(400).json({message:'Write file problem !!'})
//           }
//           res.json(200).json({message:'Error in write File'});
//      })
// });

// app.patch('/file-rename',(req,res) =>{
//      fs.rename('name.txt','newName.txt',(err) =>{
//         if(err){
//             console.log('Error occured !');
//               res.status(400).json({message:'Error occured in File Deletion'});
//         }
//         res.status(200).json({message:'Renamed ! '});
//      })
// });

// app.patch('/file-update/:value',(req,res) =>{
//     const data = req.params.value;
//     const encrypted = encrypt(data);
//     fs.appendFile('value.txt',encrypted,'utf-8',(err) =>{
//          if(err){
//             console.log('Error occured !');
//          }
//     })
// });

// app.get('/data',(req,res) =>{
//      fs.readFile('value.text',(err,data) =>{
//           if(err){
//                res.json(400).status({message: 'Cannot Read '});
//           }
//           const decrypted = decrypt(data);
//           res.status(200).json({decrypted});
//      })
// });


// app.listen(PORT,()=>console.log('Server Starts !'));

const express = require('express');
const fs = require('fs');
const { encrypt, decrypt } = require('./crypto');
const app = express();

const PORT = 7000;

// ✅ Middleware
function checkHeader(req, res, next) {
  const userId = req.headers['x-user-id'];
  if (userId === '1234') {
    console.info("Authorized !!");
    next();
  } else {
    return res.status(401).json({ message: 'Unauthorized !!' });
  }
}

// ✅ Apply middleware globally (optional)
// app.use(checkHeader);

app.get('/', (req, res) => {
 // ✅ correct header format
  res.send('Hello World !!');
});

app.post('/user',checkHeader,(req,res) =>{
    const data = req.body ?? "Veena Vinayan";
    fs.writeFile('one.txt',JSON.stringify(data),'utf8',(err) =>{
       if(err){
           console.log("Error occured !!");
       }
       res.send("File created successfully !!! ");
    })
})
app.post('/value/:val',checkHeader,(req,res) =>{
     const { val } = req.params;
     console.log("Value =",val);
     res.status(200).json({message:`value is ${val}`});
})
// ✅ Delete file
app.delete('/delete-file', (req, res) => {
  fs.unlink('one.txt', (err) => {
    if (err) {
      console.log('Error occurred!');
      return res.status(400).json({ message: 'Error occurred in file deletion' });
    }
    res.status(200).json({ message: 'File Deleted!' });
  });
});

// ✅ Create a new file with value
app.get('/create/:value', (req, res) => {
  const data = req.params.value;
  fs.writeFile('value.txt', data, 'utf8', (err) => {
    if (err) {
      console.log('Error in write file!');
      return res.status(400).json({ message: 'Write file problem!!' });
    }
    res.status(200).json({ message: 'File written successfully!' });
  });
});

// ✅ Rename file
app.patch('/file-rename', (req, res) => {
  fs.rename('name.txt', 'newName.txt', (err) => {
    if (err) {
      console.log('Error occurred!');
      return res.status(400).json({ message: 'Error occurred in file renaming' });
    }
    res.status(200).json({ message: 'Renamed successfully!' });
  });
});

// ✅ Update (append encrypted data)
app.patch('/file-update/:value', (req, res) => {
  const data = req.params.value;
  const encrypted = encrypt(data);

  fs.appendFile('value.txt', encrypted + '\n', 'utf8', (err) => {
    if (err) {
      console.log('Error occurred!');
      return res.status(400).json({ message: 'Error occurred while appending file' });
    }
    res.status(200).json({ message: 'Data appended (encrypted)!' });
  });
});

// ✅ Read & decrypt file
app.get('/data', (req, res) => {
  fs.readFile('value.txt', 'utf8', (err, data) => {
    if (err) {
      console.log('Error reading file!');
      return res.status(400).json({ message: 'Cannot Read File!' });
    }
    const decrypted = decrypt(data.trim());
    res.status(200).json({ decrypted });
  });
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
