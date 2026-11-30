console.log("Début du server server.js");
// Express

const express= require('express');
const app= express();
const port= 3548;

// chargement de page static
app.use(express.static('public'));

/*
app.get('/',(req, res) => {
    res.send('Hello World!');
});
*/

app.get('/INSCRIPTION',(req, res) => {
    console.log("Route /Profil appelée");
    res.send('<html><body><h1>Hello World!</h1></body></html>');
});

app.get('/CONNECTION',(req, res) => {
    console.log("Route /Profil appelée");
    res.send('<html><body><h1>Not Found</h1><p>The requested URL was not found on this server.</p><hr></hr><em>Apache/2.4.56 (Debian) Server at 172.29.18.228 Port 3548</em></body></html>');
});

app.listen(port, () => {
    console.log(`Mon serveur est sur le port ${port}`);
});