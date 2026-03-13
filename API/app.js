import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();

//to link routes
import UserRouter from './routes/user.router.js';
import CourseRouter from './routes/course.router.js';
import BatchRouter from './routes/batch.router.js';
import AdmissionRouter from './routes/admission.router.js';
import PaymentRouter from './routes/payment.router.js';

//to extract body data from request (POST , PUT , DELETE , PATCH)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

//to resolve cross origin problem
app.use(cors());

//route level middleware
app.use("/user",UserRouter);
app.use("/course",CourseRouter);
app.use("/batch",BatchRouter);
app.use("/admission",AdmissionRouter);
app.use("/payment",PaymentRouter);

app.listen(3001);
console.log("server invoked at link http://localhost:3001");

