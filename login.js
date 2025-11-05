const express = require('express')

const EventEmitter = require('events')
const event = new EventEmitter()
const app = express()
app.use(express.json())

const nodemailer=require('nodemailer')
const password='gazh hjim duxk fjkv'
console.log(password)

async function sendEmail(title, content){
    let transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:"saniyasuvarna5@gmail.com",
            pass:password
        }
    })
    const mailOptions={
        from:'"Skill lab" <saniyasuvarna5@gmailcom>',
        to:'saniyasuvarna5@gmail.com',
        subject: title,
        text:content
    }
    const info=await transporter.sendMail(mailOptions)
    console.log(info)
}
event.on('login-success',()=>{
    console.log('Someone Logged in from Shayadri Backed workshop')
    sendEmail('login Successful','Someone with your email! is it you ')
})
event.on('login-failed',()=>{
    console.log('Someone Tried logging in frpm Sahyadri backend workshop \n Reset your password')
    sendEmail('login failed',
        'Someone tried logging in with your email is it you? If not reset password'
    )
})
app.post('/login',(request,response)=>{
    const{email,password}=request.body;
    if(email=="saniyasuvarna5@gmail.com"&& password=="pass123"){
        event.emit('login-success')
    }else{
        event.emit('login-failed')
    }
    response.send(200)
})
app.listen(3005,()=>{
    console.log('Server Strated')
})