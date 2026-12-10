import app from './app';
import config from './config/config';


const main=async()=>{

app.listen(config.port,()=>{
    console.log(`http://localhost:${config.port}`)
})
}

main()