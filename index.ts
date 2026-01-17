import express from "express";
import type{ Request, Response } from "express";
import { hostname } from "os";

export const app = express();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

app.get("/health", (req: Request, res: Response) => {
  res.send("OK");
});

app.get('/host', (req:Request,res:Response) => {
    res.send(hostname());
})

app.get('/run', (req:Request,res:Response) => {
    console.log("Running... on host", hostname());
    for(let i=0; i<1000000000; i++) {
        console.log(i);
    }
    res.send("Done");
})

app.listen(4000, () => {
  console.log("Server is running on port 3000");
});