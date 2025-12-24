
//part1
// //1

/*const fs=require("node:fs")
const path=require("node:path")
const filepath=path.resolve("./big.txt")

const readstream=fs.createReadStream(filepath,{encoding:"utf-8"})
readstream.on("data",(chunk)=>
{
    console.log({chunk});
})
readstream.on("end",()=>
{
    console.log({message:"end"});
    
})

readstream.on("error",(error)=>
{
    console.log({error});
    
})*/

//2

/*const fs=require("node:fs")
const path=require("node:path")
const filepath=path.resolve("./source.txt")
const destpath=path.resolve("./dest.txt")
const readstream=fs.createReadStream(filepath,{encoding:"utf-8"})
const writestream=fs.createWriteStream(destpath,{flags:"w"})

readstream.on("data",(chunk)=>
{
    console.log({chunk});
    writestream.write(chunk)
})
readstream.on("end",()=>
{
    console.log({message:"end"});
    
})

readstream.on("error",(error)=>
{
    console.log({error});
    
})*/


//3

/*const fs=require("node:fs")
const {createGzip}=require("node:zlib")
const path=require("node:path")
const filepath=path.resolve("./source.txt")
const destpath=path.resolve("./dest.txt.gz")
const zip= createGzip();
const readstream=fs.createReadStream(filepath,{encoding:"utf-8"})
const writestream=fs.createWriteStream(destpath,{flags:"w"})

readstream.pipe(zip).pipe(writestream)*/




//part2
//
/*

const http=require("node:http")
const fs=require("node:fs")
const path=require("node:path")
const {readdata,writedata}=require("./helper.js")
const { exit } = require("node:process")

let port=3000
const server=http.createServer((req,res)=>
{
    let{url,method}=req;
    console.log({method,url});
    if(method==="GET"&&url==="/user")
    {
        let users=JSON.parse(fs.readFileSync(path.resolve("./users.json"),{encoding:"utf-8"}))
        res.writeHead(200,{"content-type":"application/json"})
        res.write(JSON.stringify(users))
        return res.end()
    }
    else if(method==="GET"&&url.startsWith("/user/"))
    {
        let id=Number(url.split("/").at(-1))
        if(!id)
        {
            return res.end(JSON.stringify("id is reqired"))
        }
        users=readdata();
        const exit=users.find((ele)=>
        {
            return ele.id===id
        })
        if(exit)
        {
            res.writeHead(200,{"content-type":"application/json"})
            res.write(JSON.stringify(exit))
            return res.end()
        }
        else
        {
            res.writeHead(404,{"content-type":"application/json"})
            res.write(JSON.stringify({message:"not found"}))
            return res.end()
        }
    }
    else if(method==="POST"&&url==="/user")
    {
        let data=''
        req.on("data",(chunk)=>
        {
            data+=chunk
        })
        req.on("end",()=>
        {
            let {name,email,age}=JSON.parse(data)
            let users=readdata();
            if(!name||!email||!age)
            {
                res.writeHead(409,{"content-type":"application/json"})
                res.write(JSON.stringify({message:"all data is required"}))
                return res.end();
            }
            else
            {
                let userexit=users.find((ele)=>
                {
                    return ele.email===email
                })
                if(userexit)
                {
                    res.writeHead(409,{"content-type":"application/json"})
                    res.write(JSON.stringify({message:"this email already exit"}))
                    return res.end();
                }
                else
                {
                    let id=users[users.length -1].id+1
                    users.push({id,name,age,email})
                    writedata(users);
                    res.writeHead(200,{"content-type":"application/json"})
                    res.write(JSON.stringify({message:"user added successfully",user:users}))
                    return res.end();
                }
            }
        })
    }
    else if(method==="PATCH"&&url.startsWith("/user/"))
    {
        let id=Number(url.split("/").at(-1))
        if(!id)
        {
            return res.end(JSON.stringify({message:"id is reqired"}))
        }
        let users=readdata();
        let data="";
        req.on("data",(chunk)=>
        {
            data+=chunk
        })
        req.on("end",()=>
        {
            let {name,age,email}=JSON.parse(data)
            const exituser=users.find((ele)=>
            {
                return ele.id===id
            })
            if(exituser)
            {
                if(age)
                {
                    exituser.age=age
                }
                if(name)
                {
                    exituser.name=name
                }
                if(email)
                {
                    let exit=users.find((ele)=>
                    {
                        return ele.email===email
                    })
                    if(exit)
                    {
                        return res.end(JSON.stringify({message:"email alreay exit"}))
                    }else{
                     exit.email=email   
                    }
                }
                writedata(users)
                res.writeHead(200,{"content-type":'application/json'})
                res.write(JSON.stringify({message:"user update successfuly"}))
                return res.end();
            }
            else
            {
                res.writeHead(404,{"content-type":'application/json'})
                res.write(JSON.stringify({message:"USER ID IS notFOUND"}))
                return res.end();
            }
        })
    }
    else if(method==="DELETE"&&url.startsWith("/user/"))
    {
        let id=url.split("/").at(-1)
        let users=readdata();
        if(!id)
        {
            res.end(JSON.stringify({message:"id is require"}))
        }
        else
        {
            let exit=users.filter((ele)=>
            {
                return ele.id!=id
            })
            if(users.length==exit.length)
            {
              res.end(JSON.stringify({message:"user is not found"}))   
            }
            else
            {
                writedata(exit)
                 res.end(JSON.stringify({message:"user deleted successfuly"}))
            }
        }
    }
    else
    {
        res.writeHead(404,{"content-type":"application/json"})
        res.write(JSON.stringify({message:"invalid routing"}))
        return res.end()
    }
})
server.listen(port,"127.0.0.1",511,()=>
{
    console.log(`server is running on port::${port}`);
})
server.on("close",()=>
{
    console.log(`server is closed`);
})
server.on("error",(error)=>
{
    if(error.code==="EADDRINUSE")
    {
        ++port;
        server.listen(port,"127.0.0.1",511,()=>
        {
            console.log(`server is running on port::${port}`);
        })
    }
    else
    {
        server.close();
    }
})






*/
//part3
//1

/*
الـ Event Loop هو آلية في Node.js بتخلي البرنامج يشتغل بشكل غير متزامن 
وظيفته إنه يفضل يراقب الـ Call Stack، ولما يلاقيه فاضي يبدأ ينفّذ الـ callbacks الموجودة في الطوابير (Queues)، وده يسمح لـ Node.js إنه ينفّذ أكتر من مهمة في نفس الوقت باستخدام single Thread */



//2

/*

مكتبة بلغة c ,ال node بيعتمد عليها في evevt loop thread pool وعمليات الادخال والاخراخ
*/

//3

/*
الاول اي حاجه سينكرونس بعديها اي حاجة ايسنكرونس بتروح ت libuv بعدها eventloop بيقوم بدوره
*/ 


//4
/*

call stack بينفذ الكود السينكرونس
event queue بيخزن ال callback بتاعة الايسنكرونس
event loop بينقل ال callback لل event queue
*/


//5

/*

الـ Thread Pool هو مجموعة Threads بتستخدمها Node.js (عن طريق Libuv) لتنفيذ شغل تقيل زي

File System

Crypto

size  4

*/


//6

/*

Blocking Code: بيوقف البرنامج لحد ما يخلص
Non-Blocking Code: بيشتغل في الخلفية والبرنامج يكمل
*/