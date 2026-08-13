import fs from 'fs';
fs.writeFile('meassage.text', 'iam a developer',(err)=>{
    if(err) throw err;
    console.log('file has been saved')
});