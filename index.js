const { log } = require("console");
const exp=require("express");
const app=exp();
const fs=require('fs');
app.set("view engine","ejs")
app.use(exp.json())
app.use(exp.urlencoded({extended:true}))


// read more route .get()
app.get("/files/:filename",function(req,res){
    fs.readFile(`./files/${req.params.filename}`,'utf-8',function(err,file){
        res.render("index2",{filename:req.params.filename,file:file})
    })
})

//edit route .get()
app.get("/edit/:filename",function(req,res){
        res.render("edit",{filename:req.params.filename});
    
    
})

app.post("/edit",function(req,res){
        fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new}`,function(err){
            res.redirect("/")
        })
        
    
    
})

//this .get() func'll read the file and send it as an obj to index.ejs where we use it to print the val.
app.get("/",function(req,res){
    fs.readdir(`./files`,function(err,file){
        res.render("index",{file:file})
    })
})


//this create route is what we have given to our form.
app.post("/create",function(req,res){
        fs.writeFile(`./files/${req.body.title.split(" ").join("")}.txt`,req.body.details,function(err){
            
            res.redirect("/")  //this'll redirect me to route "/" where it'll 
                               //run the  above get function. 
        })
})
app.listen(3000)