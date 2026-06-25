import express from 'express'
import ip from 'ip';
import Redis from './myredis.js';
const app = express();

const MAX_ALLOWED_REQ=5;
const MAX_TIME = 10;
let ip_mapping = {};



// setInterval(() => {
//     ip_mapping = {};
//     console.log('Resetting IP mapping');
// }, MAX_TIME);


app.use(async (req, res, next) => {
     const myIp = ip.address();
    // increment the count for this IP address
    
    const request = await Redis.incr(myIp);
     if (request === 1) {
        // set the expiration time for this IP address
        await Redis.expire(myIp, MAX_TIME);
    }
if(request > MAX_ALLOWED_REQ){
        return res.status(429).send('Too many requests. Please try again later.');
     }

    //  ip_mapping[myIp] = ip_mapping[myIp]+1 || 1;
    //  console.log(`received request no ${ip_mapping[myIp]} from ${myIp} in last 30 seconds`);
    //  if(ip_mapping[myIp] > MAX_ALLOWED_REQ){
    //     return res.status(429).send('Too many requests. Please try again later.');
    //  }
     next();
    
});
app.get('/', (req, res) => {
    console.log('Received a request at /');
   res.send('Hello, World!');
 });

//  console.log(`Server is running at http://${myIp}:3000`);

app.listen(3000, () => {
   console.log('Server is running on port 3000');
 });