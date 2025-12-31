const express =require('express')
const app= express()
const path =require('path')
const fs=require('fs')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine','ejs')

app.get('/',(req,res)=>{
  fs.readdir('./files', (error,files)=>{
      res.render('index',{files :files})
  console.log(files)

  })
})

app.post('/create',(req,res)=>{
  fs.writeFile(`./files/${req.body.title.split('').join('')}.txt`,req.body.details,(err)=>{
    res.redirect('./')
    console.log(req.body)
  })
  
})
app.get('/files/:filesname',(req,res)=>{
fs.readFile(`./files/${req.params.filesname}`,'utf-8',(err,filedata)=>{
   res.render('show',{file:filedata,filename:req.params.filesname})
})

})




console.log(__dirname)

app.listen(3000)