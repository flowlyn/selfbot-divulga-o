const { Client } = require('discord.js-selfbot-v13');

const msgDm = "MESSEGE";
const idSv = "ID SERVER"; 
const token = "TOKEN";

let client = new Client();
const usersSentTo = [];

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

client.on('ready', async () => {
    console.log(`Logado como ${client.user.tag}`);
    
    const guild = client.guilds.cache.get(idSv);
    if (!guild) return console.log("Servidor não encontrado!");

    const members = await guild.members.fetch();
    const targets = members.filter(m => !m.user.bot && m.id !== client.user.id);

    for (const [id, member] of targets) {
        if (usersSentTo.includes(id)) continue;

        try {
            await member.send(msgDm);
            console.log(`Sucesso: ${member.user.tag}`);
            usersSentTo.push(id);
            
          
            const tempoEspera = Math.floor(Math.random() * (60000 - 30000 + 1)) + 30000;
            console.log(`Aguardando ${tempoEspera/1000} segundos para a próxima...`);
            await sleep(tempoEspera);
            
        } catch (err) {
            console.log(`Falha (provável DM fechada ou Captcha): ${member.user.tag}`);
            //temp
            await sleep(120000);
        }
    }
});

client.on('error', (err) => console.error(err));
client.login(token).catch(console.error);
