const {Client,LocalAuth}=require('whatsapp-web.js');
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
cl.on('message',async m=>{
let t=m.body.toLowerCase().trim(),u=get(m.author||m.from);
if(t==='!shop')return m.reply('🛒 POKEMON SHOP - WhatsApp Gruppe\nPack=50 Coins\n!buy pack = kaufen\n!cards = Sammlung\n!coins = Coins\n!battle = Kampf');
if(t==='!coins')return m.reply('💰 Du hast '+u.coins+' Coins');
if(t==='!buy pack'){if(u.coins<50)return m.reply('Zu wenig Coins!');u.coins-=50;let s=[];for(let i=0;i<3;i++){let c=pick();u.cards.push(c);s.push(c.e+' '+c.name)}save();return m.reply('🎉 PACK:\n'+s.join('\n'))}
if(t==='!cards')return m.reply('🃏 DEINE KARTEN:\n'+u.cards.map((c,i)=>(i+1)+'. '+c.e+' '+c.name).join('\n'));
if(t==='!battle'){let a=u.cards[0]||pick(),b=pick();let w=(a.hp+a.atk)>=(b.hp+b.atk);if(w){u.coins+=30;save()}return m.reply('⚔️ '+a.e+' vs '+b.e+' '+(w?'GEWONNEN +30':'VERLOREN'))}
});
cl.initialize();
