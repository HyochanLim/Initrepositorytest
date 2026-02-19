// const http = require('http')

// function handleRequest(request, response) {

//     if (request.url === '/currenttime') {
//         response.statusCode = 200
//         response.end('<h1>' + new Date().toTimeString() + '</h1>')
//     } else if (request.url === '/') {
//         response.statusCode = 200
//         response.end('<h1>Hello World</h1>')
//     }

//     response.statusCode = 200
//     response.end('<h1>Hello World</h1>')
// }

// const server = http.createServer(handleRequest)

// server.listen(3000);
const fs = require('fs')
const path = require('path')

const express = require('express')

const app = express()

app.use(express.urlencoded({ extended: false }))

app.get('/currenttime', function(req, res, next) {
    res.send('<h1>' + new Date().toTimeString() + '</h1>')
})

app.get('/', function(req, res, next) {
    res.send('<form action="store-user" method="post"><label>Your name</label><input type="text" name="username"/><button type="submit">Submit</button></form>')
})

app.post('/store-user', function(req, res, next) {
    const username = req.body.username
    
    const filePath = path.join(__dirname, 'data', 'users.json')
    const fileData = fs.readFileSync(filePath, 'utf-8')
    const existingUsers = JSON.parse(fileData)

    existingUsers.push(username)

    fs.writeFileSync(filePath, JSON.stringify(existingUsers))
    
    console.log(username)
    res.send('<h1>Username stored!</h1>')
})

app.get('/users', function(req, res, next) {
    const filePath = path.join(__dirname, 'data', 'users.json')
    const fileData = fs.readFileSync(filePath, 'utf-8')
    const existingUsers = JSON.parse(fileData)

    let responseData = '<ul>'

    for (const user of existingUsers) {
        responseData += '<li>' + user + '</li>'
    }

    responseData += '</ul>'

    res.send(responseData)
})

app.listen(3000)