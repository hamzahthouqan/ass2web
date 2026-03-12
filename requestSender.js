const http = require('http');

const API_URL = 'http://localhost:3000/api';

console.log(`Sending request to ${API_URL}...`);

http.get(API_URL, (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        try {
            if (res.statusCode === 200) {
                const jsonData = JSON.parse(data);
                console.log('Response received successfully:');
                console.log('------------------------------');
                console.log(`Name: ${jsonData.name}`);
                console.log(`ID: ${jsonData.id}`);
                console.log('------------------------------');
            } else {
                console.error(`Error: Received status code ${res.statusCode}`);
                console.error(`Response content: ${data}`);
            }
        } catch (e) {
            console.error(`Error parsing JSON: ${e.message}`);
        }
    });

}).on('error', (err) => {
    if (err.code === 'ECONNREFUSED') {
        console.error('Error: Connection refused. Is the server running?');
        console.log('Make sure to run "node server.js" in another terminal first.');
    } else {
        console.error(`Request error: ${err.message}`);
    }
});
