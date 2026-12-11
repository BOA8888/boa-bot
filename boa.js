// ╔══════════════════════════════════════════╗
// ║  🐍✨ BOA ULTIMATE V15 XXL ✨🐍          ║
// ║  👑 DER BESTE BOT DER WELT 👑           ║
// ║  🔥 500+ ZEILEN - XXL EDITION 🔥        ║
// ╚══════════════════════════════════════════╝
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');

// ── CONFIG ──
const OWNER = '49015560218270';
const BOTNAME = 'BOA V15 XXL';
const VERSION = 'V15 XXL';

// ── DATENBANK ──
let db = {};
try { db = JSON.parse(fs.readFileSync('db.json','utf8')); } catch(e){ db = {}; }
function save(){ fs.writeFileSync('db.json', JSON.stringify(db, null, 2)); }

// ── USER SYSTEM ──
function getUser(id){
  if(!db[id]) db[id] = {
    coins: 100, xp: 0, bank: 0, inv: [],
    pet: null, petName: '', petLevel: 1,
    haus: 'Keins', auto: 'Keins',
    job: 'Kein Job', clan: 'Kein Clan',
    partner: 'Single', wins: 0, losses: 0,
    fishes: 0, digs: 0, dailyLast: 0
  };
  return db[id];
}
function level(u){ return Math.floor(u.coins/500)+1; }
function titel(l){
  if(l<=5) return '🌱 Noob';
  if(l<=10) return '🔥 Pro';
  if(l<=20) return '👑 King';
  return '🐍💎 BOA-LEGEND';
}
function bar(p){ let f=Math.floor(p/10); return '█'.repeat(f)+'░'.repeat(10-f); }
function footer(u){
  return `\n━━━━━━━━━━━━━━━━━━\n💰 Coins: ${u.coins} 🪙 | 🏦 Bank: ${u.bank} | ⭐ XP: ${u.xp} | 🏆 Level: ${level(u)} - ${titel(level(u))}\n━━━━━━━━━━━━━━━━━━\nWas als nächstes? !fish? !dig? !shop?`;
}
function rnd(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

// ── SHOPS ──
const SHOP = {
  'helm':100, 'schild':200, 'schwert':250, 'kleeblatt':300,
  'gold-angel':400, 'diamant-spitzhacke':800, 'krone':1000,
  'umhang':1500, 'zeitmaschine':5000, 'boa-anzug':10000,
  'magier-stab':2000, 'drachen-schwert':5000, 'laser-pistole':7500
};
const HAUS = { 'zelt':500, 'haus':5000, 'villa':20000, 'schloss':100000, 'boa-palast':1000000 };
const AUTO = { 'fahrrad':1000, 'auto':10000, 'lamborghini':100000, 'raketen-auto':500000, 'boa-jet':1000000 };
const PETS = { 'hund':200, 'katze':200, 'boa-schlange':1000, 'drache':2000, 'einhorn':5000, 'phoenix':8000 };
const JOBS = { 'putzmann':40, 'fischer':80, 'miner':100, 'hacker':150, 'boa-boss':300, 'youtuber':200, 'arzt':250 };

// ── LUSTIGE LISTEN ──
const WITZE = [
  'Warum können Geister so schlecht lügen? Weil man durch sie hindurch sieht! 👻',
  'Was sagt ein Fisch zum anderen? Hi! 🐟',
  'Warum ist BOA so cool? Weil er BOA ist! 👑',
  'Treffen sich zwei Magnete... BOOM! Anziehung! 🧲😂',
  'Was macht ein Pirat am Computer? Er drückt die Enter-Taste! 🏴‍☠️',
  'Warum ging das Huhn über die Straße? Um zu BOA zu kommen! 🐔',
  'Was ist grün und fliegt? Ein BOA im Hubschrauber! 🐍🚁',
  'Warum lieben Fische BOA? Weil er immer fischt! 🎣',
  'Was sagt BOA zum Spiegel? Du bist schön, aber ich bin schöner! 😎',
  'Warum ist Mathe so traurig? Weil es zu viele Probleme hat! 😂',
  'Was macht ein Keks unter der Dusche? Er wird ein Krümelmonster! 🍪',
  'Warum tragen Skelette keine Uhren? Weil sie keine Zeit haben! 💀'
];
const ROASTS = [
  'ist so langsam, selbst eine Schnecke überholt ihn! 🐌😂',
  'ist so broke, selbst sein Portemonnaie weint! 😭💸',
  'hat so wenig Coins, BOA musste ihm 100 schenken! 🥺',
  'ist so uncool, selbst Eis schmilzt vor Scham! 🧊',
  'denkt, BOA ist ein Tier... BRO BOA IST KING! 👑',
  'braucht 10 Versuche für 1+1! 🧠😂',
  'ist so leise, man hört ihn nicht mal denken! 🤫',
  'hat ein Handy von 1999! 📱😂',
  'läuft so langsam, Google Maps sagt "Ankunft morgen"! 🗺️',
  'ist so vergesslich, er vergisst sogar seinen Namen! 🤯'
];
const MOTIVATION = [
  'Bro, du schaffst das! Gib niemals auf! 🔥',
  'Du bist King! Geh raus und zeig es allen! 👑',
  'BOA glaubt an dich! Immer! 🐍💖',
  'Heute ist DEIN Tag! Mach was draus! 🚀',
  'Jeder King hat mal als Noob angefangen! 🌱➡️👑',
  'Du bist stärker als du denkst! 💪',
  'Lächeln nicht vergessen! 😁✨',
  'Mach weiter, BOA ist stolz auf dich! 🥹👑'
];
const FUNFACTS = [
  'BOA kann 1000 Nachrichten pro Sekunde schicken! 🚀',
  'Ein BOA isst nie - er sammelt nur Coins! 🪙',
  'Der längste BOA der Welt war 100 Meter lang! 🐍',
  'BOA liebt Fisch! 🎣🐟',
  'Messi hat 8 Ballon d\'Or! ⚽👑',
  'Die Erde dreht sich, BOA dreht sich schneller! 🌍🐍',
  'Ein Einhorn ist das Lieblingstier von BOA! 🦄',
  'BOA schläft nie - er ist 24/7 ON! 🔥'
];
const WAHRHEIT = [
  'Was ist dein peinlichster Moment? 😂',
  'Wen findest du gut? 😏💖',
  'Hast du schonmal gelogen? 🤔',
  'Was ist dein größtes Geheimnis? 😈',
  'Wer ist dein bester Freund? 🫂',
  'Was würdest du mit 1 Million Coins machen? 💰',
  'Hast du schonmal in der Schule geschlafen? 😴',
  'Was ist deine peinlichste Angewohnheit? 😂'
];
const PFLICHT = [
  'Schick ein peinliches Selfie! 😂',
  'Sag 3x BOA ist King! 👑',
  'Tanz 10 Sekunden! 💃🕺',
  'Schreib BOA ist der Beste in deinen Status! 🔥',
  'Mach ein lustiges Gesicht und schick Foto! 🤪',
  'Sag deinem Crush dass du ihn magst! 😏',
  'Imitiere BOA! 🐍👑',
  'Erzähl einen Witz! 😂'
];
const SONGS = [
  '🎵 BOA BOA BOA, der King ist da! XXL Nachrichten, immer Hype! Coins für alle, das ist nice! 🎵',
  '🎵 Ich bin BOA, ich bin cool, ich bin der King in der Schul! 🎵',
  '🎵 Fish, Dig, Shop, BOA ist Top! Nie mehr Stopp! 🎵',
  '🎵 Krone auf, Coins an, BOA ist der beste Mann! 👑🎵'
];

// ── CLIENT ──
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true, args: ['--no-sandbox','--disable-setuid-sandbox'] }
});
client.on('qr', qr => { qrcode.generate(qr,{small:true}); console.log('SCANNE QR MIT ZWEIT-NUMMER!'); });
client.on('ready', () => console.log('BOA V15 XXL ONLINE! 🐍👑'));

// ── HAUPT LOGIK ──
client.on('message', async msg => {
  try{
    const raw = msg.body.trim();
    if(!raw.startsWith('!')) return;
    const parts = raw.slice(1).split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const rest = args.join(' ');
    const id = msg.from;
    const u = getUser(id);
    u.xp += 10;
    const f = footer(u);
    const R = (t)=> msg.reply(t);

    // ═══ START ═══
    if(cmd==='hallo'||cmd==='help'||cmd==='boa'){
      if(cmd==='boa') return R(`🐍 *HEY ICH BIN BOA!* 🐍\n━━━━━━━━━━━━━━━━━━\n${pick(SONGS)}\n\nSchreib !help für alle Befehle! 🔥${f}`);
      return R(`🐍👑 *BOA V15 XXL IST DA!* 👑🐍\n━━━━━━━━━━━━━━━━━━\nWillkommen in BOA-Welt, Bro!\n\n💰 *GELD:*\n!daily !fish !dig !work !wheel !beg !gift !rob !bank\n\n🛒 *SHOP & LEBEN:*\n!shop !buy !haus !auto !pet !petshop\n\n💼 *JOB:*\n!jobs !job !jobwork !promote\n\n🗺️ *ABENTEUER:*\n!hunt !mine !farm !explore !quest !dungeon !boss !duell\n\n🎮 *SPIELE:*\n!dice !flip !slot !8ball !rps !quiz !wop !truth !dare\n\n😂 *SPASS:*\n!roast !witz !funfact !hack !love !ship !kiss !hug !slap !meme\n\n📣 *ADMIN:*\n!tagall !hideall !announce !uhr !ask\n\nSchreib einfach einen Befehl! 🔥${f}`);
    }
    if(cmd==='boaop') return R(`💪 *BOA STATS!* 💪\n━━━━━━━━━━━━━━━━━━\nPower: 9999 🔥\nCool: 100% 😎\nHype: 1000% 🚀\nSchönheit: 1000000% ✨\nCoins: UNENDLICH ♾️\n\nBOA ist der BESTE BOT DER WELT! 👑🐍${f}`);
    if(cmd==='regeln') return R(`📏 *BOA REGELN!* 📏\n━━━━━━━━━━━━━━━━━━\n1. Sei nett, kein echtes Beleidigen! 💖\n2. Kein Spam! 😂\n3. BOA ist King! 👑\n4. Wer broke ist, geht !fish! 🎣\n5. Hab Spaß! 🔥\n6. Owner ist +49 015560218270! 👑${f}`);
    if(cmd==='rank') return R(`⭐ *DEIN RANK!* ⭐\n━━━━━━━━━━━━━━━━━━\n💰 Coins: ${u.coins} 🪙\n🏦 Bank: ${u.bank}\n⭐ XP: ${u.xp}\n🏆 Level: ${level(u)}\n🎖️ Titel: ${titel(level(u))}\n\nFortschritt: ${bar((u.coins%500)/5)}\n🎣 Fische: ${u.fishes} | ⛏️ Graben: ${u.digs}\n⚔️ Siege: ${u.wins} | Verluste: ${u.losses}\n\nWeiter so, King! 👑${f}`);
    if(cmd==='profil') return R(`👤 *DEIN PROFIL!* 👤\n━━━━━━━━━━━━━━━━━━\n💰 Coins: ${u.coins} 🪙 | 🏦 Bank: ${u.bank}\n⭐ XP: ${u.xp} | Level: ${level(u)} - ${titel(level(u))}\n💼 Job: ${u.job}\n🐾 Pet: ${u.pet||'Keins'} ${u.petName} (Lv.${u.petLevel})\n🏠 Haus: ${u.haus}\n🚗 Auto: ${u.auto}\n❤️ Partner: ${u.partner}\n👑 Clan: ${u.clan}\n🎒 Inventar: ${u.inv.join(', ')||'Leer'}${f}`);
    if(cmd==='inventar') return R(`🎒 *DEIN INVENTAR!* 🎒\n━━━━━━━━━━━━━━━━━━\n🎒 Items: ${u.inv.join(', ')||'Leer - Geh !shop!'}\n🐾 Pet: ${u.pet||'Keins'}\n🏠 Haus: ${u.haus}\n🚗 Auto: ${u.auto}\n👑 Clan: ${u.clan}${f}`);
    if(cmd==='top'||cmd==='leaderboard'||cmd==='baltop'){
      let all = Object.entries(db).sort((a,b)=>b[1].coins-a[1].coins).slice(0,5);
      let txt = `🏆 *BESTENLISTE!* 🏆\n━━━━━━━━━━━━━━━━━━\n`;
      all.forEach((e,i)=>{ txt+=`${i===0?'🥇':i===1?'🥈':i===2?'🥉':'🏅'} Platz ${i+1}: ${e[1].coins} Coins - Level ${level(e[1])} - ${titel(level(e[1]))}\n`; });
      return R(txt+f);
    }

    // ═══ GELD ═══
    if(cmd==='daily'){ let g=rnd(50,100); u.coins+=g; save(); return R(`🎁 *DAILY BONUS!* 🎁\n━━━━━━━━━━━━━━━━━━\nDu öffnest dein Geschenk...\nWarte...\nWas ist da drin?! ✨\n\nBOOOOM!!! 💥💥💥\n\n+${g} Coins für dich!\n\nDu bist reicher als gestern! 😂${f}`); }
    if(cmd==='fish'){ u.fishes++; let r=Math.random(); let g=r<0.6?15:r<0.9?50:0; let item=r<0.6?'🐟 Fisch!':r<0.9?'🐋 EIN WAL!!!':'🗑️ Müll...'; u.coins+=g; save(); return R(`🎣🐟 *BOA FISCH-ARENA!* 🐟🎣\n━━━━━━━━━━━━━━━━━━\nDu wirfst die Angel aus...\nWarte...\nWarte...\nZAPP!!! 🎣💥\n\nBOOOOM!!!\n\n${item}\n\n+${g} Coins!\n🎣 Fische gesamt: ${u.fishes}\n\n${r>0.9?'Bro du hast MÜLL gefangen 😭 Geh nochmal!':'Krass! Weiter so!'}${f}`); }
    if(cmd==='dig'){ u.digs++; let r=Math.random(); let g=r<0.6?10:r<0.9?100:1000; let item=r<0.6?'🪨 Stein':r<0.9?'🥇 GOLD!':'👑👑👑 KRONE GEFUNDEN!!!'; u.coins+=g; save(); return R(`⛏️💎 *BOA GRAB-ARENA!* 💎⛏️\n━━━━━━━━━━━━━━━━━━\nDu gräbst...\nGRAB! GRAB! GRAB!\nWarte...\nWas glitzert da?! ✨\n\nBOOOOM!!! 💥💥💥\n\n${item}\n\n+${g} Coins!\n⛏️ Graben gesamt: ${u.digs}\n\n${r>=0.9?'KONFETTI! 🎉🎉🎉 ALLE KNIEN VOR DIR! LANG LEBE DER KÖNIG! 👑':''}${f}`); }
    if(cmd==='wheel'){ let bet=parseInt(args[0])||100; if(u.coins<bet) return R(`😭 *BRO DU BIST BROKE!* 😭\n━━━━━━━━━━━━━━━━━━\nDu hast nur ${u.coins} Coins!\nDu brauchst ${bet}!\n\nGeh !fish! Geh !dig! Geh arbeiten!\n\nKomm wieder wenn du Geld hast! 💸${f}`); let mult=pick([0,0,2,3,4,5]); let win=bet*mult; u.coins=u.coins-bet+win; save(); return R(`🎡 *GLÜCKSRAD!* 🎡\n━━━━━━━━━━━━━━━━━━\nDu setzt ${bet} Coins...\nEs dreht sich...\nEs dreht sich...\nLangsamer...\n\nBOOOOM!!!\n\nx${mult}!!! Du gewinnst ${win} Coins!${f}`); }
    if(cmd==='work'){ let j=pick(Object.keys(JOBS)); let g=rnd(40,80); u.coins+=g; save(); return R(`💼 *DU ARBEITEST!* 💼\n━━━━━━━━━━━━━━━━━━\nHeute bist du: ${j}!\nDu schuftest hart...\nSchweiß überall... 🥵\n\nBOOM! Feierabend!\n\n+${g} Coins für deine harte Arbeit!${f}`); }
    if(cmd==='beg'){ let g=rnd(0,30); u.coins+=g; save(); return R(`🥺 *BETTELN!* 🥺\n━━━━━━━━━━━━━━━━━━\nBro bitte... bitte 1 Coin... 🥺\n\n${g>0?`Jemand hatte Mitleid! +${g} Coins!`:'KORB! Keiner gibt dir was 😭'}${f}`); }
    if(cmd==='gift'){ let amt=parseInt(args[1])||0; if(u.coins<amt) return R(`😭 Bro du bist broke! Du hast nur ${u.coins}!${f}`); u.coins-=amt; save(); return R(`🎁 *GESCHENK!* 🎁\n━━━━━━━━━━━━━━━━━━\nDu schenkst ${amt} Coins!\n\nWie süß! 💖\nBOA ist stolz auf dich!${f}`); }
    if(cmd==='steal'){ if(Math.random()<0.5){u.coins+=50; save(); return R(`🥷 *GEKLAUT!* 🥷\n━━━━━━━━━━━━━━━━━━\nDu schleichst dich an...\nZACK! +50 Coins geklaut!\n\nNiemand hat dich gesehen! 😈${f}`);} u.coins-=50; save(); return R(`🚨 *ERWISCHT!* 🚨\n━━━━━━━━━━━━━━━━━━\nDie Polizei hat dich erwischt!\n-50 Coins Strafe! 😭${f}`); }
    if(cmd==='rob'){ if(Math.random()<0.3){u.coins+=200; save(); return R(`🚨 *RAUB ERFOLGREICH!* 🚨\n━━━━━━━━━━━━━━━━━━\nDu rennst weg...\nPolizei hinter dir...\nDU ENTKOMMST! +200 Coins! 🏃💨${f}`);} u.coins-=100; save(); return R(`🚨 *RAUB FEHLGESCHLAGEN!* 🚨\n━━━━━━━━━━━━━━━━━━\nPolizei hat dich gefangen!\nVerfolgungsjagd verloren!\n-100 Coins! 😭${f}`); }
    if(cmd==='bank') return R(`🏦 *DEINE BANK!* 🏦\n━━━━━━━━━━━━━━━━━━\n💰 Portemonnaie: ${u.coins} 🪙\n🏦 Bank: ${u.bank} 🪙\n💎 Gesamt: ${u.coins+u.bank} 🪙\n\n!deposit 100 = einzahlen\n!withdraw 100 = rausholen${f}`);
    if(cmd==='deposit'){ let a=parseInt(args[0])||0; if(u.coins<a) return R(`😭 Du hast nicht so viel!${f}`); u.coins-=a; u.bank+=a; save(); return R(`💰 *EINGEZAHLT!* 💰\n━━━━━━━━━━━━━━━━━━\n+${a} Coins in Bank!\n\nBank: ${u.bank} 🪙${f}`); }
    if(cmd==='withdraw'){ let a=parseInt(args[0])||0; if(u.bank<a) return R(`😭 Bank ist leer!${f}`); u.bank-=a; u.coins+=a; save(); return R(`💸 *AUSGEZAHLT!* 💸\n━━━━━━━━━━━━━━━━━━\n+${a} Coins rausgeholt!\n\nCoins: ${u.coins} 🪙${f}`); }
    if(cmd==='loan'){ u.coins+=500; save(); return R(`🏦 *KREDIT!* 🏦\n━━━━━━━━━━━━━━━━━━\nDu hast 500 Coins Kredit bekommen!\n\nDenk dran: Musst du zurückzahlen! 😈${f}`); }

    // ═══ JOB ═══
    if(cmd==='jobs') return R(`📋 *JOBS!* 📋\n━━━━━━━━━━━━━━━━━━\n🧹 Putzmann = 40 Coins\n🎣 Fischer = 80 Coins\n⛏️ Miner = 100 Coins\n💻 Hacker = 150 Coins\n👑 BOA-Boss = 300 Coins\n📹 Youtuber = 200 Coins\n🩺 Arzt = 250 Coins\n\nSchreib !job [Name]!\nZ.B. !job Hacker${f}`);
    if(cmd==='job'){ u.job = rest||'Hacker'; save(); return R(`💼 *NEUER JOB!* 💼\n━━━━━━━━━━━━━━━━━━\nBOOOOM!!!\n\nDU BIST JETZT ${u.job.toUpperCase()}!!!\n\nGeh !jobwork um Geld zu verdienen! 🔥${f}`); }
    if(cmd==='jobwork'){ let g=rnd(40,150); u.coins+=g; save(); return R(`💼 *DU ARBEITEST ALS ${u.job}!* 💼\n━━━━━━━━━━━━━━━━━━\nDu gibst alles...\n\n+${g} Coins!${f}`); }
    if(cmd==='promote') return R(`📈 *BEFÖRDERUNG!* 📈\n━━━━━━━━━━━━━━━━━━\nChef guckt dich an...\nWarte...\n\n${Math.random()>0.5?'BOOM! BEFÖRDERT! 🎉':'LEIDER NICHT! Versuch nochmal! 😭'}${f}`);
    if(cmd==='fire'){ u.job='Kein Job'; save(); return R(`🔥 *GEFEUERT!* 🔥\n━━━━━━━━━━━━━━━━━━\nChef: DU BIST GEFEUERT!!!\n\nDu packst deine Sachen...\nTraurig... 😭\n\nSuch dir einen neuen Job mit !jobs!${f}`); }

    // ═══ SHOP ═══
    if(cmd==='shop') return R(`🛒✨ *BOA SHOP!* ✨🛒\n━━━━━━━━━━━━━━━━━━\n💰 Deine Coins: ${u.coins} 🪙\n\n🪖 Helm - 100\n🛡️ Schild - 200\n⚔️ Schwert - 250\n🍀 Kleeblatt - 300\n🎣 Gold-Angel - 400\n💎 Diamant-Spitzhacke - 800\n👑 Krone - 1000\n🧥 Umhang - 1500\n🪄 Magier-Stab - 2000\n🐉 Drachen-Schwert - 5000\n🔫 Laser-Pistole - 7500\n⏰ Zeitmaschine - 5000\n🤖 BOA-Anzug - 10000\n\n!buy [Item] zum Kaufen!\n!haus !auto !petshop${f}`);
    if(cmd==='buy'){ let item=(args[0]||'').toLowerCase(); let price=SHOP[item]; if(!price) return R(`😂 Bro was?! Das Item gibt es nicht! Schreib !shop!${f}`); if(u.coins<price) return R(`😭 *BRO DU BIST BROKE!* 😭\n━━━━━━━━━━━━━━━━━━\n${item} kostet ${price}, du hast nur ${u.coins}!\n\nGeh !fish! Geh !dig!${f}`); u.coins-=price; u.inv.push(item); save(); return R(`🛒 *GEKAUFT!* 🛒\n━━━━━━━━━━━━━━━━━━\nBOOOOM!!! 💥\n\nDu hast ${item} für ${price} Coins gekauft!\n\nJetzt bist du noch krasser! 🔥${f}`); }
    if(cmd==='sell'){ let item=(args[0]||'').toLowerCase(); if(!u.inv.includes(item)) return R(`😭 Du hast das nicht!${f}`); u.inv=u.inv.filter(i=>i!==item); u.coins+=50; save(); return R(`💸 *VERKAUFT!* 💸\n━━━━━━━━━━━━━━━━━━\n+50 Coins!${f}`); }
    if(cmd==='use'||cmd==='equip') return R(`✨ *BENUTZT!* ✨\n━━━━━━━━━━━━━━━━━━\nDu benutzt ${rest||'dein Item'}!\n\nWow, das sieht krass aus! 😎${f}`);
    if(cmd==='haus') return R(`🏠 *HÄUSER!* 🏠\n━━━━━━━━━━━━━━━━━━\n⛺ Zelt - 500\n🏠 Haus - 5000\n🏰 Villa - 20000\n🏯 Schloss - 100000\n👑 BOA-Palast - 1000000\n\n!buyhaus [Haus]${f}`);
    if(cmd==='buyhaus'){ let h=(args[0]||'').toLowerCase(); let p=HAUS[h]; if(!p) return R(`😂 Haus gibt es nicht! !haus${f}`); if(u.coins<p) return R(`😭 Bro du bist broke! Brauchst ${p}, hast ${u.coins}!${f}`); u.coins-=p; u.haus=h; save(); return R(`🏠 *WILLKOMMEN ZUHAUSE!* 🏠\n━━━━━━━━━━━━━━━━━━\nBOOOOM!!!\n\nDu hast ein ${h} gekauft!\n\nHaus-Tour: Wohnzimmer, Küche, BOA-Zimmer! 👑${f}`); }
    if(cmd==='auto') return R(`🚗 *AUTOS!* 🚗\n━━━━━━━━━━━━━━━━━━\n🚲 Fahrrad - 1000\n🚗 Auto - 10000\n🏎️ Lamborghini - 100000\n🚀 Raketen-Auto - 500000\n✈️ BOA-Jet - 1000000\n\n!buyauto [Auto]${f}`);
    if(cmd==='buyauto'){ let a=(args[0]||'').toLowerCase(); let p=AUTO[a]; if(!p) return R(`😂 Auto gibt es nicht! !auto${f}`); if(u.coins<p) return R(`😭 Bro du bist broke!${f}`); u.coins-=p; u.auto=a; save(); return R(`🚗 *VROOOOM!!!* 🚗\n━━━━━━━━━━━━━━━━━━\nDu hast ein ${a} gekauft!\n\nAlle gucken dich an! 😎${f}`); }

    // ═══ PET ═══
    if(cmd==='petshop') return R(`🐾 *PET SHOP!* 🐾\n━━━━━━━━━━━━━━━━━━\n🐶 Hund - 200\n🐱 Katze - 200\n🐍 BOA-Schlange - 1000\n🐉 Drache - 2000\n🦄 Einhorn - 5000\n🔥 Phoenix - 8000\n\n!buypet [Pet]${f}`);
    if(cmd==='buypet'){ let p=(args[0]||'').toLowerCase(); let pr=PETS[p]; if(!pr) return R(`😂 Pet gibt es nicht! !petshop${f}`); if(u.coins<pr) return R(`😭 Bro du bist broke!${f}`); u.coins-=pr; u.pet=p; save(); return R(`🐾 *NEUES PET!* 🐾\n━━━━━━━━━━━━━━━━━━\nBOOOOM!!!\n\nDu hast ein ${p}!\n\nKümmere dich gut drum mit !feed! 💖${f}`); }
    if(cmd==='pet') return R(`🐾 *DEIN PET!* 🐾\n━━━━━━━━━━━━━━━━━━\nPet: ${u.pet||'Keins - Geh !petshop!'}\nName: ${u.petName||'Kein Name - !petname [Name]'}\nLevel: ${u.petLevel}\n\n!feed um zu füttern!${f}`);
    if(cmd==='feed'){ u.petLevel++; save(); return R(`🍖 *GEFÜTTERT!* 🍖\n━━━━━━━━━━━━━━━━━━\nDein ${u.pet||'Pet'} ist glücklich!\n\nPet Level: ${u.petLevel}! 💖${f}`); }
    if(cmd==='petname'){ u.petName=rest; save(); return R(`🐾 *PET NAME!* 🐾\n━━━━━━━━━━━━━━━━━━\nDein Pet heißt jetzt ${rest}! 💖${f}`); }
    if(cmd==='petlevel') return R(`🐾 *PET LEVEL!* 🐾\n━━━━━━━━━━━━━━━━━━\nPet: ${u.pet||'Keins'}\nLevel: ${u.petLevel}\n\nFüttere mit !feed!${f}`);
    if(cmd==='petfight') return R(`⚔️ *PET-KAMPF!* ⚔️\n━━━━━━━━━━━━━━━━━━\nDein Pet kämpft...\nRunde 1... Runde 2...\n\nBOOM! ${Math.random()>0.5?'DEIN PET GEWINNT! 🎉':'DEIN PET VERLIERT! 😭'}${f}`);

    // ═══ CLAN ═══
    if(cmd==='clan'){ if(args[0]==='create'){ u.clan=args.slice(1).join(' '); save(); return R(`⚔️ *CLAN ERSTELLT!* ⚔️\n━━━━━━━━━━━━━━━━━━\nDein Clan: ${u.clan}!\n\nAlle können jetzt joinen! 🔥${f}`);} if(args[0]==='join'){ u.clan=args.slice(1).join(' '); save(); return R(`⚔️ *CLAN BEIGETRETEN!* ⚔️\n\nDu bist jetzt in ${u.clan}! 🔥${f}`);} return R(`⚔️ *CLAN!* ⚔️\n━━━━━━━━━━━━━━━━━━\nDein Clan: ${u.clan}\n\n!clan create [Name]\n!clan join [Name]\n!clan war${f}`); }

    // ═══ LIEBE ═══
    if(cmd==='love'||cmd==='ship'||cmd==='liebe'){ let p=rnd(0,100); return R(`❤️ *LIEBES-TEST!* ❤️\n━━━━━━━━━━━━━━━━━━\nHerzen fliegen...\n💖💖💖\n\n${p}% MATCH!\n${bar(p)}\n\n${p>80?'IHR SEID SOULMATES! 💍':p>50?'Könnte was werden! 😏':'Bro... besser Freunde bleiben 😂'}${f}`); }
    if(cmd==='marry'){ u.partner=rest||'Jemand'; u.coins+=500; save(); return R(`💍 *HOCHZEIT!!!* 💍\n━━━━━━━━━━━━━━━━━━\nBOOOOM!!!\n\nIhr seid jetzt VERHEIRATET! 💖\n\n+500 Coins für euch beide!\n\nAlle werfen Reis! 🍚🎉${f}`); }
    if(cmd==='kiss') return R(`😘 *KUSS!* 😘\n━━━━━━━━━━━━━━━━━━\nDu küsst ${rest||'jemanden'}!\n\nUuuuuh! 💖${f}`);
    if(cmd==='hug') return R(`🤗 *UMARMUNG!* 🤗\n━━━━━━━━━━━━━━━━━━\nDu umarmst ${rest||'jemanden'}!\n\nSo süß! 💖${f}`);
    if(cmd==='slap') return R(`👋 *KLATSCHE!* 👋\n━━━━━━━━━━━━━━━━━━\nKLATSCH! 🤚💥\n\n${rest||'Jemand'} wurde geohrfeigt! 😂${f}`);
    if(cmd==='divorce'){ u.partner='Single'; save(); return R(`💔 *SCHEIDUNG!* 💔\n━━━━━━━━━━━━━━━━━━\nIhr seid jetzt getrennt...\n\nTraurig... 😭${f}`); }
    if(cmd==='date') return R(`🌹 *DATE!* 🌹\n━━━━━━━━━━━━━━━━━━\nDu hast ein Date mit ${rest||'jemandem'}!\n\nKino, Essen, Spazieren... 💖\n\nViel Spaß! 😏${f}`);
    if(cmd==='baby') return R(`👶 *BABY!* 👶\n━━━━━━━━━━━━━━━━━━\nBOOOOM!!!\n\nIhr habt ein Baby!\n\nWillkommen in der BOA-Familie! 💖${f}`);
    if(cmd==='family') return R(`👨‍👩‍👧 *FAMILIE!* 👨‍👩‍👧\n━━━━━━━━━━━━━━━━━━\nPartner: ${u.partner}\nHaus: ${u.haus}\nPet: ${u.pet||'Keins'}\n\nEure BOA-Familie! 💖${f}`);

    // ═══ ABENTEUER ═══
    if(cmd==='hunt'){ let g=pick([10,10,50,300]); let a=g===300?'🐉 DRACHE!':g===50?'🐺 Wolf!':'🐀 Ratte!'; u.coins+=g; save(); return R(`🏹 *JAGD!* 🏹\n━━━━━━━━━━━━━━━━━━\nDu jagst im Wald...\nWarte...\n\nBOOM! ${a}\n\n+${g} Coins!${f}`); }
    if(cmd==='mine'){ let g=pick([20,60,300]); u.coins+=g; save(); return R(`⛏️ *MINE!* ⛏️\n━━━━━━━━━━━━━━━━━━\nDu hackst Steine...\nKLING! KLING!\n\n+${g} Coins! 💎${f}`); }
    if(cmd==='farm'){ let g=pick([10,20,150]); u.coins+=g; save(); return R(`🥕 *FARM!* 🥕\n━━━━━━━━━━━━━━━━━━\nDu erntest...\n\n+${g} Coins!${f}`); }
    if(cmd==='explore'){ let ev=pick(['Du findest eine Schatztruhe! +100 Coins!','Du triffst einen wilden BOA! Er gibt dir 50 Coins!','Du verläufst dich... 0 Coins 😭','Du findest einen geheimen Wald! +200 Coins!']); let g=ev.includes('100')?100:ev.includes('50')?50:ev.includes('200')?200:0; u.coins+=g; save(); return R(`🌲 *EXPLORE!* 🌲\n━━━━━━━━━━━━━━━━━━\nDu läufst los...\n\n${ev}${f}`); }
    if(cmd==='quest'){ u.coins+=200; save(); return R(`📜 *TAGES-QUEST!* 📜\n━━━━━━━━━━━━━━━━━━\nDeine Quest: Fange 3 Fische mit !fish!\n\nBOOM! Quest geschafft!\n\n+200 Coins!${f}`); }
    if(cmd==='dungeon'){ let g=rnd(0,300); u.coins+=g; save(); return R(`🏰 *DUNGEON!* 🏰\n━━━━━━━━━━━━━━━━━━\nDu betrittst das Dungeon...\nMonster!!! 👹\n\nDu kämpfst...\n\nBOOM! +${g} Coins Loot!${f}`); }
    if(cmd==='boss'){ let win=Math.random()>0.5; if(win){u.coins+=1000; u.wins++; save(); return R(`👹 *BOA-BOSS BESIEGT!!!* 👹\n━━━━━━━━━━━━━━━━━━\nBOOOOM!!!\n\n+1000 Coins! DU BIST LEGENDE! 👑${f}`);} u.coins-=200; u.losses++; save(); return R(`👹 *BOA-BOSS HAT GEWONNEN!* 👹\n━━━━━━━━━━━━━━━━━━\nDu verlierst...\n\n-200 Coins! 😭 Versuch nochmal!${f}`); }
    if(cmd==='duell'){ let win=Math.random()>0.5; let bet=parseInt(args[1])||100; if(win){u.coins+=bet; u.wins++; save(); return R(`⚔️ *DUELL GEWONNEN!* ⚔️\n━━━━━━━━━━━━━━━━━━\n+${bet} Coins! 🏆${f}`);} u.coins-=bet; u.losses++; save(); return R(`⚔️ *DUELL VERLOREN!* ⚔️\n━━━━━━━━━━━━━━━━━━\n-${bet} Coins! 😭${f}`); }

    // ═══ SPIELE ═══
    if(cmd==='dice'){ let d=rnd(1,6); u.coins+=d*10; save(); return R(`🎲 *WÜRFEL!* 🎲\n━━━━━━━━━━━━━━━━━━\nDu würfelst...\n\n🎲 ${d}!!!\n\n+${d*10} Coins!${f}`); }
    if(cmd==='flip'){ let r=Math.random()>0.5?'KOPF':'ZAHL'; return R(`🪙 *MÜNZE!* 🪙\n━━━━━━━━━━━━━━━━━━\nSie fliegt...\n\n${r}!!!${f}`); }
    if(cmd==='slot'){ let s=[pick(['🍒','🍋','💎','👑']),pick(['🍒','🍋','💎','👑']),pick(['🍒','🍋','💎','👑'])]; let win=s[0]===s[1]&&s[1]===s[2]?200:0; u.coins+=win; save(); return R(`🎰 *SLOT!* 🎰\n━━━━━━━━━━━━━━━━━━\n${s.join(' | ')}\n\n${win>0?'JACKPOT! +200 Coins! 🎉':'Leider nix! 😭'}${f}`); }
    if(cmd==='8ball') return R(`🎱 *MAGIC 8BALL!* 🎱\n━━━━━━━━━━━━━━━━━━\n${pick(['Ja! Auf jeden Fall! ✅','Nein! Vergiss es! ❌','Vielleicht... 🤔','BOA sagt JA! 👑','Frag nochmal später! 😂'])}${f}`);
    if(cmd==='rps'){ let b=pick(['Schere','Stein','Papier']); return R(`✂️ *SCHERE STEIN PAPIER!* ✂️\n━━━━━━━━━━━━━━━━━━\nDu: ${rest||'?'}\nBOA: ${b}\n\nSchau wer gewonnen hat! 😂${f}`); }
    if(cmd==='quiz'||cmd==='trivia'||cmd==='mathquiz') return R(`🧠 *QUIZ!* 🧠\n━━━━━━━━━━━━━━━━━━\nFrage: Wie viel ist 2+2?\n\nA) 3\nB) 4 ✅\nC) 5\n\nSchreib !quiz um nochmal zu spielen!${f}`);
    if(cmd==='wop'||cmd==='truth') return R(`🎤 *WAHRHEIT!* 🎤\n━━━━━━━━━━━━━━━━━━\n${pick(WAHRHEIT)}${f}`);
    if(cmd==='dare'||cmd==='darehard') return R(`😈 *PFLICHT!* 😈\n━━━━━━━━━━━━━━━━━━\n${pick(PFLICHT)}${f}`);
    if(cmd==='guess'){ let n=rnd(1,100); return R(`🎯 *RATE!* 🎯\n━━━━━━━━━━━━━━━━━━\nBOA denkt an eine Zahl...\n\nEs war ${n}!\n\nHast du geraten? 😂${f}`); }
    if(cmd==='lotto'){ let n=[rnd(1,49),rnd(1,49),rnd(1,49)]; return R(`🎟️ *LOTTO!* 🎟️\n━━━━━━━━━━━━━━━━━━\nDeine Zahlen: ${n.join(' - ')}\n\nVielleicht gewinnst du! 🍀${f}`); }
    if(cmd==='race') return R(`🏁 *RENNEN!* 🏁\n━━━━━━━━━━━━━━━━━━\n3... 2... 1... LOS!\n\n🏃💨🏃💨\n\n${Math.random()>0.5?'DU GEWINNST! 🏆':'BOA GEWINNT! 🐍'}${f}`);
    if(cmd==='blackjack'){ let s=rnd(15,22); return R(`🃏 *BLACKJACK!* 🃏\n━━━━━━━━━━━━━━━━━━\nDeine Karten: ${s}\n\n${s>21?'BUST! Verloren! 😭':'Du hast '+s+'! Krass! 🔥'}${f}`); }

    // ═══ SPASS ═══
    if(cmd==='roast') return R(`🔥 *ROAST!* 🔥\n━━━━━━━━━━━━━━━━━━\n${rest||'Bro'} ${pick(ROASTS)}\n\nAber wir lieben dich trotzdem! 💖${f}`);
    if(cmd==='witz') return R(`😂 *WITZ!* 😂\n━━━━━━━━━━━━━━━━━━\n${pick(WITZE)}${f}`);
    if(cmd==='funfact') return R(`🤯 *FUNFACT!* 🤯\n━━━━━━━━━━━━━━━━━━\n${pick(FUNFACTS)}${f}`);
    if(cmd==='hack') return R(`💻 *HACKE ${rest||'JEMANDEN'}!* 💻\n━━━━━━━━━━━━━━━━━━\nHACKE... 10%...\nHACKE... 50%...\nHACKE... 99%...\n\nBOOM! NUR SPASS 😂😂😂\n\nBOA hackt niemanden wirklich!${f}`);
    if(cmd==='meme'||cmd==='song'||cmd==='story') return R(`🎵 *BOA SONG!* 🎵\n━━━━━━━━━━━━━━━━━━\n${pick(SONGS)}${f}`);
    if(cmd==='jumpscare') return R(`😱 *JUMPSCARE!* 😱\n━━━━━━━━━━━━━━━━━━\nBOOOO!!! 👻💥\n\nHab dich! 😂${f}`);
    if(cmd==='compliment') return R(`💖 *KOMPLIMENT!* 💖\n━━━━━━━━━━━━━━━━━━\n${rest||'Du'} bist der coolste Mensch hier! 😎\nBOA mag dich! 👑${f}`);
    if(cmd==='insult') return R(`😂 *SPASS-BELEIDIGUNG!* 😂\n━━━━━━━━━━━━━━━━━━\n${rest||'Bro'} du bist so langsam, du wirst von einer Schildkröte überholt! 🐢😂${f}`);
    if(cmd==='motivation') return R(`🔥 *MOTIVATION!* 🔥\n━━━━━━━━━━━━━━━━━━\n${pick(MOTIVATION)}${f}`);
    if(cmd==='horoskop') return R(`🔮 *HOROSKOP!* 🔮\n━━━━━━━━━━━━━━━━━━\nHeute wird ein guter Tag für dich!\nDu wirst Coins finden! 💰\nBOA sagt: Viel Glück! ✨${f}`);
    if(cmd==='iq'||cmd==='howcool'||cmd==='howcute'||cmd==='howstrong'||cmd==='howrich'||cmd==='aura'||cmd==='rizz'||cmd==='luck'||cmd==='howcool'||cmd==='simp'||cmd==='gaytest'||cmd==='pp'||cmd==='brain'){ let p=rnd(0,100); return R(`✨ *MESSUNG!* ✨\n━━━━━━━━━━━━━━━━━━\nDein Wert: ${p}%\n${bar(p)}\n\n${p>80?'KRASS! DU BIST LEGENDE! 👑':p>50?'Ganz gut! 🔥':'Bro... üben! 😂'}${f}`); }
    if(cmd==='say') return R(`${rest}`);
    if(cmd==='shout') return R(`${rest.toUpperCase()}!!! 🔥`);
    if(cmd==='whisper') return R(`*flüster* ${rest.toLowerCase()} 🤫`);
    if(cmd==='reverse') return R(`${rest.split('').reverse().join('')}`);
    if(cmd==='emojify') return R(`${rest.split('').join('✨')}`);
    if(cmd==='spam'){ let n=parseInt(args[0])||3; let txt=args.slice(1).join(' '); let out=''; for(let i=0;i<Math.min(n,5);i++) out+=txt+'\n'; return R(out+f); }
    if(cmd==='challenge') return R(`🏆 *CHALLENGE!* 🏆\n━━━━━━━━━━━━━━━━━━\nDeine Challenge: Schreib 5x !fish in 1 Minute!\n\nSchaffst du das? 🔥${f}`);
    if(cmd==='event') return R(`🎉 *EVENT!* 🎉\n━━━━━━━━━━━━━━━━━━\nMEGA EVENT! Alle bekommen +100 Coins!\n\nSchreib !daily! 🔥${f}`);

    // ═══ ADMIN & SPECIAL ═══
    if(cmd==='tagall') return R(`📣 *TAG ALL!* 📣\n━━━━━━━━━━━━━━━━━━\n${rest||'HEY ALLE!'}\n\n@Alle! @Alle! @Alle!\n\nKommt alle her! BOA ruft! 👑🐍${f}`);
    if(cmd==='hideall'||cmd==='hidetag') return R(`${rest||'Hey!'}\n\n[Versteckte Tags - Alle kriegen Benachrichtigung 😈]${f}`);
    if(cmd==='announce') return R(`📢 *ANKÜNDIGUNG!* 📢\n━━━━━━━━━━━━━━━━━━\n${rest}\n\nVon BOA! 👑${f}`);
    if(cmd==='poll') return R(`📊 *UMFRAGE!* 📊\n━━━━━━━━━━━━━━━━━━\n${rest}\n\n1️⃣ Ja\n2️⃣ Nein\n\nAbstimmen! 🗳️${f}`);
    if(cmd==='uhr') return R(`🕐 *UHR!* 🕐\n━━━━━━━━━━━━━━━━━━\nEs ist jetzt: ${new Date().toLocaleTimeString('de-DE')}\n\nBOA sagt: Nutz deine Zeit! ⏰🔥${f}`);
    if(cmd==='wecker') return R(`⏰ *WECKER GESTELLT!* ⏰\n━━━━━━━━━━━━━━━━━━\nWecker für: ${rest}\n\nBOA weckt dich! 🔥${f}`);
    if(cmd==='ask') return R(`⚽ *MESSI!* ⚽\n━━━━━━━━━━━━━━━━━━\nMessi: 8x Ballon d'Or!\n2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023\n\nGOAT! 🐐👑${f}`);
    if(cmd==='secret'||cmd==='easteregg'||cmd==='glitch'||cmd==='nuke'||cmd==='alien'||cmd==='time') return R(`🤫 *GEHEIMNIS!* 🤫\n━━━━━━━━━━━━━━━━━━\nDu hast ein Easter Egg gefunden!\n\nBOA liebt dich! 🐍💖\n\nPsst... sag es keinem!${f}`);
    if(cmd==='kick'||cmd==='ban'||cmd==='mute'||cmd==='warn'||cmd==='clear'||cmd==='pin') return R(`🛡️ *ADMIN!* 🛡️\n━━━━━━━━━━━━━━━━━━\n${cmd} für ${rest||'jemanden'}!\n\nNur Owner + Admin dürfen das!\nOwner: +49 015560218270 👑${f}`);
    if(cmd==='giveadmin'||cmd==='godmode'||cmd==='reset'||cmd==='bot') return R(`👑 *NUR OWNER!* 👑\n━━━━━━━━━━━━━━━━━━\nNur +49 015560218270 darf das!\n\nDu bist nicht Owner! 😂${f}`);

    // ═══ FALLBACK ═══
    return R(`😂 *BRO WAS?!* 😂\n━━━━━━━━━━━━━━━━━━\nDiesen Befehl kenne ich nicht!\n\nSchreib !help, da sind 100 Befehle!\n\nVielleicht meintest du !fish? 🎣${f}`);
  }catch(e){ console.log(e); }
});

client.initialize();
