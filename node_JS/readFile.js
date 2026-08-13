import fs from 'fs';
fs.readFile('message.text' , 'utf8' ,(err,data)=>{
    if (err) throw err;
    console.log("file content" ,data);
})