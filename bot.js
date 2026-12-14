jconst {Client,LocalAuth}=require('whatsapp-web.js');
const q=require('qrcode-terminal'),fs=require('fs');
let db={};try{db=JSON.parse(fs.readFileSync('db.json'))}catch(e){}
const save=()=>fs.writeFileSync('db.json',JSON.stringify(db));
const get=id=>db[id]||(db[id]={coins:100,cards:[]});
const C=[
{name:'Pikachu',r:'Rare',hp:80,atk:25,e:'⚡'},
{name:'Charizard',r:'Legendary',hp:180,atk:50,e:'🔥'},
{name:'Blastoise',r:'Epic',hp:140,atk:35,e:'💧'},
{name:'Mewtwo',r:'Legendary',hp:200,atk:55,e:'👽'},
{name:'Eevee',r:'Common',hp:60,atk:15,e:'🐾'}];
const pick=()=>C[Math.floor(Math.random()*C.length)];
const cl=new Client({authStrategy:new LocalAuth(),puppeteer:{headless:true,args:['--no-sandbox']}});
cl.on('qr',qr=>q.generate(qr,{small:true}));
cl.on('ready',()=>console.log('Pokemon Bot fuer WhatsApp Gruppe online'));
