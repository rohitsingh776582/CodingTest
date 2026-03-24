
const  redis = require('redis')

const client = redis.createClient({
    usrl: 'redis://127.0.0.1:6379'
});

client.on('error',(err)=>console.log('Redis Client Error',err));


const connectRedis = async () => {
    
     if(!client.isOpen) await client.connect();
     console.log('Connected to Redis');
};

module.exports = {client,connectRedis}

