import cluster from 'node:cluster';
import express from 'express';

import os from 'node:os';

const numCPUs = os.cpus().length;
// console.log(`Number of CPU cores: ${numCPUs}`);

if (cluster.isPrimary) {
    console.log(`Primary process ${process.pid} is running`);

    // Fork workers
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }
}else { 
  
    
    const app = express();
    
    app.get('/', (req, res) => {
        return res.json({message: 'hello from express server ${process.pid}'})
    });
    
    
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    }); 

}
    