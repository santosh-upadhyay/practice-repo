import Redis from 'ioredis';

const client = new Redis({
     host: 'notable-moonstone-amused-99702.db.redis.io',
    port: 12177,
    username: 'default',
    password: 'Wpw9UXv4AE7j62DsAAgrgTDK4cSfCLhU',
  
    
});



// event listerer
client.on('connect', () => console.log('Connected to Redis'));
client.on('ready', () => console.log('Redis client is ready'));

client.on('error', err => console.log('Redis Client Error', err));
// client.on('close', () => console.log('Redis client closed'));
// await client.connect();// >>> bar


export default client;