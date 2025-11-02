import express from "express";
import os from "os";
import cluster from "cluster";
import { workerData } from "worker_threads";

const cpus = os.cpus().length;
console.log(cpus);

if (cluster.isPrimary) {
  console.log(`Parent Process ${process.pid} is running`);

  for (let i = 0; i < cpus; i++) {
    cluster.fork();
    
  }

  cluster.on("exit", (worker, code, signal) => {
    cluster.fork();
  });

} else {
  console.log(`Child Process ${process.pid} is running`);

  const app = express();

  app.get("/", (req, res) => {
    res.send("HEllo");
  });

  app.get("/api/:n", (req, res) => {
    const n = parseInt(req.params.n);
    let result = 0;
    for (let i = 0; i <= n; i++) {
      result += i;
    }
    res.send(`Result is ${result} from process ${process.pid}`);
  });

 
  app.listen(3000);
}
