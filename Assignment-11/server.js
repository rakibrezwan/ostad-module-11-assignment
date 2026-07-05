const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        res.end("Welcome to My Node.js Server");

    }

    else if (req.url === "/about") {

        res.end("This is the About Page");

    }

    else {

        res.statusCode = 404;
        res.end("404 Page Not Found");

    }

});

server.listen(5000, () => {

    console.log("Server is running at http://localhost:5000");

});