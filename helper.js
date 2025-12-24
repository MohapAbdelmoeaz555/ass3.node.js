const fs=require("node:fs")
const path=require("node:path")

let readdata=()=>
{
    return JSON.parse(fs.readFileSync(path.resolve("./users.json"),{encoding:"utf-8"}))
}

let writedata=(data)=>
{
    fs.writeFileSync(path.resolve("./users.json"),JSON.stringify(data))
}

module.exports=
{
    readdata,
    writedata
}