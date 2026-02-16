const express=require('express')
const app=express()


app.use(express.static('public/'))

//url package

var url=require('url')


app.get('/',(req,res)=>{
    res.render('home.ejs')
})

app.get('/signup',(req,res)=>{
    res.render('signup.ejs')
})

app.get('/saveform',(req,res)=>{
    var urldata=url.parse(req.url,true)
    // res.send(urldata.query)
    // // res.send('Form is successfuly submitted')

    const obj={data:urldata.query}
    res.render('dashboard.ejs',obj)
})


app.use((req,res)=>{
res.send('404 Not Found')
})


const PORT=3000
const HOST='127.0.0.1'

app.listen(PORT,HOST,()=>{
    console.log(`server is running on http://${HOST}:${PORT}`)
})