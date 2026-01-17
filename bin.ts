import cluster from "cluster"
import os from "os"
import {app} from './index'

const newCPUs = os.cpus().length;

if(cluster.isPrimary){
    console.log(`Master ${process.id} is running`)
    
    for(let i=0;i<newCPUs;i++){
        cluster.fork()
    }
}else{
    app.listen(3000,() => {
        console.log(`Workers ${process.pid} started`)
    })
}