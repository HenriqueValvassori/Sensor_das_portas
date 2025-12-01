//Henrique Valvassori-6 semestre-IOT
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

app.post('/sensor-data', (req, res) => {
    const { presenca, obstrucao } = req.body;

    const sensorPresenca = parseInt(presenca);
    const sensorObstrucao = parseInt(obstrucao);
    let acionadorPorta = 1;

    if (sensorObstrucao === 1) {
        acionadorPorta = 1; 
    }
    else if (sensorPresenca === 1 && sensorObstrucao === 0) {
        acionadorPorta = 0;
    }
    else if (sensorPresenca === 0) {
         acionadorPorta = 1;
    }

    const statusPorta = acionadorPorta === 1 ? "Porta Aberta" : "Porta Fechada";
    
    console.log("--- Condição Recebida ---");
    console.log(`Sensor de obstrução (${sensorObstrucao})`);
    console.log(`Sensor de presença (${sensorPresenca})`);
    console.log(`${statusPorta}`);
    console.log("--------------------------\n");

    res.json({ acionador: acionadorPorta, status: statusPorta });
});

app.listen(PORT, () => {
    console.log(`\nServidor Node.js rodando na porta ${PORT}`);
    console.log('Aguardando dados de sensores...\n');
});