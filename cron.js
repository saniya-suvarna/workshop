const cronjob = require('node-cron')
const nodemailer=require('nodemailer')
const password='gazh hjim duxk fjkv'

async function sendEmail(){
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
        subject: 'your report is ready',
        text:'congrats!! youc have won a lottery'
    }
    const info=await transporter.sendMail(mailOptions)
    console.log(info)
}
// cronjob.schedule('* * * * * *',()=>{
//     console.log('Executing every second')
// })
cronjob.schedule('*/10 * * * * * ',()=>{
    console.log('Executing every 10 second')
    sendEmail()
})
// cronjob.schedule('* */5 * * * * ',()=>{
//     console.log('Executing every 5 second')
// })
