// console.log('Task 1')
// setTimeout(()=>{
//     console.log('Task 2')
// setTimeout(()=>{
//     console.log('Task 3')
// setTimeout(()=>{
//     console.log('Task 4')
// setTimeout(()=>{
//     console.log('Task 5')
// setTimeout(()=>{
//     console.log('Task 6')
// },10000)
// },1000)
// },7000)
// },2000)
// },4000)
// async function main(){
//     await task1();
//     await task2();
//     await task3();
//     await task4();
//     await task5();
//     await task6();
// }
// main();
// async function task1(){
//     console.log("Task1");
// }
// async function task2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Task2")
//                resolve("executed");
//         },4000);
//     })
// }
// async function task3(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Task3")
//                resolve("executed");
//         },2000);
//     })
// }
// async function task4(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Task4")
//                resolve("executed");
//         },7000);
//     })
// }
// async function task5(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Task5")
//                resolve("executed");
//         },1000);
//     })
// }
// async function task6(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Task6")
//                resolve("executed");
//         },10000);
//     })
// }
const Websocket = require('ws');
const chatServer = new Websocket.Server({port:3003});
console.log('Server Created')
let messages=[];
chatServer.on('connection',(ws)=>{
    ws.on('message',(message)=>{
        console.log('Someone sent ${message}')
        chatServer.clients.forEach((client)=>{
            client.send(message.toString())
        })
    })
    ws.on('close',()=>{
    console.log('Tata bye bye')
})
})
