import nodemailer from "nodemailer";

function sendMail(email, password) 
{
 

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'batchphp930@gmail.com', //sender email id
    pass: ' otql smwi zxfr njki'
  }
});

let mailOptions = {
  from: 'batchphp930@gmail.com',
  to: 'email',
  subject: 'varification Mail  By Online Course mgt.',
  //

  html: '<h1>Welcome to online course mgt. user name='+email+'</h1>'
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});

}
export default sendMail;