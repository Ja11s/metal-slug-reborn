console.warn('[METAL SLUG] Eri V4 — 2026-12-15 — new pose asset');
// Step 3.6.3: original synthesized arcade sound effects (Web Audio).
const ArcadeAudio = (() => {
 let ctx, master, noise, enabled=true;
 function unlock(){try {if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=.32;master.connect(ctx.destination);noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;}if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch(e){}}
 function tone(t,d,f1,f2,type,vol){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.01);}
 function burst(t,d,f,vol){const b=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain();b.buffer=noise;filter.type='lowpass';filter.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);b.connect(filter);filter.connect(g);g.connect(master);b.start(t);b.stop(t+d+.01);}
 function play(k){if(!enabled)return;unlock();if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime;switch(k){case 'H':burst(t,.07,2700,.45);tone(t,.065,170,65,'square',.13);break;case 'L':tone(t,.055,1300,440,'sawtooth',.08);tone(t,.055,2200,850,'sine',.12);break;case 'F':burst(t,.36,850,.5);tone(t,.24,130,45,'triangle',.23);break;case 'S':burst(t,.23,1800,.75);tone(t,.18,160,35,'triangle',.35);break;case 'R':burst(t,.32,1200,.45);tone(t,.3,220,55,'sawtooth',.18);break;case 'dogGas':burst(t,.28,1100,.23);tone(t,.19,190,70,'triangle',.1);break;case 'mummyGas':burst(t,.55,780,.24);tone(t,.42,125,45,'triangle',.09);break;case 'bossHit':burst(t,.045,3100,.19);break;case 'bossBoom':burst(t,.48,650,.65);tone(t,.35,100,30,'triangle',.35);break;case 'reward':tone(t,.10,660,880,'triangle',.18);tone(t+.09,.16,990,1320,'triangle',.17);break;// B4.6 — original synthesized rescue and collectible cues; shared sound switch.
 case 'hostageRescue':burst(t,.10,1900,.20);tone(t+.18,.12,440,520,'triangle',.16);tone(t+.32,.13,660,740,'triangle',.17);tone(t+.48,.22,880,1100,'triangle',.20);break;
 case 'rewardGEM':tone(t,.12,1046,1318,'sine',.23);tone(t+.075,.17,1568,1976,'triangle',.18);tone(t+.15,.20,2093,2637,'sine',.13);break;
 case 'rewardCOIN':tone(t,.065,987,1480,'square',.085);tone(t+.055,.14,1976,1760,'triangle',.22);break;
 case 'rewardCARROT':burst(t,.045,2300,.15);tone(t,.075,540,310,'triangle',.20);tone(t+.08,.09,340,470,'sine',.13);break;
 case 'rewardBANANA':tone(t,.105,350,610,'sine',.23);tone(t+.09,.13,620,420,'triangle',.18);break;
 // B4.11 — additional original collectible sounds (honor the shared SOUND switch).
 case 'rewardAPPLE':burst(t,.035,2200,.12);tone(t,.11,480,730,'triangle',.18);break;
 case 'rewardPINEAPPLE':tone(t,.085,440,620,'triangle',.17);tone(t+.07,.12,720,910,'sine',.15);break;
 case 'rewardWATERMELON':burst(t,.07,1600,.12);tone(t,.16,390,560,'sine',.18);break;
 case 'rewardFISH':tone(t,.09,380,650,'sine',.18);tone(t+.08,.12,620,510,'triangle',.16);break;
 case 'rewardROASTCHICKEN':tone(t,.11,420,550,'triangle',.20);tone(t+.10,.15,660,880,'triangle',.15);break;
 case 'rewardMEDAL':tone(t,.13,659,880,'triangle',.20);tone(t+.11,.16,1046,1318,'sine',.18);break;
 case 'rewardRUBY':tone(t,.13,1318,1568,'sine',.20);tone(t+.10,.17,1760,2093,'triangle',.17);tone(t+.20,.20,2637,3136,'sine',.13);break;
 case 'rewardGOLDBAR':tone(t,.10,784,1046,'triangle',.20);tone(t+.09,.12,1175,1568,'triangle',.18);tone(t+.20,.20,1568,2093,'sine',.18);break;
 case 'select':tone(t,.075,620,920,'square',.1);break;case 'door':tone(t,.16,350,650,'triangle',.18);break;case 'jump':tone(t,.12,230,520,'triangle',.11);break;}}
 function toggle(){enabled=!enabled;if(enabled)unlock();if(master&&ctx)master.gain.setValueAtTime(enabled?.32:0,ctx.currentTime);if(enabled)play('select');return enabled;}
 return {play,toggle,unlock,get enabled(){return enabled;}};
})();
window.addEventListener('pointerdown',()=>ArcadeAudio.unlock(),{once:true});
window.addEventListener('keydown',()=>ArcadeAudio.unlock(),{once:true});
function audioButton(s,x,y){const b=button(s,x,y,ArcadeAudio.enabled?'SOUND: ON':'SOUND: OFF',()=>{const enabled=ArcadeAudio.toggle();if(!enabled&&s.stopWeaponVoice)s.stopWeaponVoice();b.setText(enabled?'SOUND: ON':'SOUND: OFF');});return b;}
// METAL SLUG: REBORN — Step 3.3.3 Five-vehicle gallery
const HEROES=['marco','tarma','eri','fio'];
const IDLE={down:0,left:4,right:8,up:12};
// Set true only if using the FIX package (64 separate PNGs).
const USE_INDIVIDUAL_FRAMES=false;
const W=1280,H=720;
const ROOMS=[
 {id:'heroes',name:'HEROES',x:320,y:270,color:0x506c79,subtitle:'PERSONNEL CENTRE',items:['MARCO','TARMA','ERI','FIO']},
 {id:'garage',name:'SLUG GARAGE',x:960,y:270,color:0x737b43,subtitle:'VEHICLE GALLERY',items:['SV-001','VEHICLE DISPLAY']},
 {id:'armoury',name:'ARMOURY',x:320,y:810,color:0x9b713b,subtitle:'WEAPON GALLERY',items:['H','R','S','L','F','C']},
 {id:'arena',name:'COMBAT ARENA',x:960,y:810,color:0x86594a,subtitle:'FREE WEAPON TEST',items:[]},
 {id:'history',name:'HISTORY MUSEUM',x:1600,y:270,color:0x72637d,subtitle:'30TH ANNIVERSARY',items:[]},
 {id:'media',name:'MEDIA GALLERY',x:1600,y:810,color:0x456b78,subtitle:'ANNIVERSARY TRAILER',locked:false,items:[]}
];
let heroIndex=0, facing='down', returnRoom=null;
function texture(hero,i){return USE_INDIVIDUAL_FRAMES?[`${hero}_${i}`]:[hero,i];}
function preload(){for(const item of HQ_RESCUE_ITEMS){const name=rewardAssetName(item.name);this.load.image('hq_reward_'+name,'assets/images/rewards/'+name+'.png');}for(const key of ['H','L','F','S','R'])this.load.audio('supply_pickup_'+key,'assets/audio/pickups/'+key.toLowerCase()+'.mp3');this.load.image("hq_veteran_sprite","assets/characters/npc/veteran_npc.png");this.load.spritesheet("hq_rescue_frames","assets/characters/npc/hostage_rescue_11frames.png",{frameWidth:160,frameHeight:128});this.load.image("hq_hostage_tied","assets/characters/npc/hostage_tied.png");this.load.image("hq_hostage_seated","assets/characters/npc/hostage_seated.png");this.load.image("boss_challenge_hangar","assets/maps/boss_challenge_hangar.png");this.load.image("history_x","assets/history/metal_slug_x_gameplay.jpg");for(const w of WEAPONS)this.load.image('weapon_badge_'+w.key,'assets/weapons/icons/'+w.key.toLowerCase()+'.png');this.load.spritesheet("mummy_dog","assets/enemies/mummy_dog.png",{frameWidth:128,frameHeight:128});this.load.spritesheet("mummy_enemy","assets/enemies/mummy_enemy.png",{frameWidth:128,frameHeight:128});this.load.spritesheet("rebel_soldier","assets/enemies/rebel_soldier.png",{frameWidth:128,frameHeight:128});for(const h of HEROES)this.load.spritesheet("pose_"+h,"assets/characters/combat/"+(h==='eri'?'eri_poses_v4.png':h+'_poses.png'),{frameWidth:128,frameHeight:128});for(const h of HEROES)this.load.spritesheet("combat_"+h,"assets/characters/combat/"+h+"_combat.png",{frameWidth:128,frameHeight:128});for(const v of VEHICLES)this.load.image('vehicle_'+v.file,'assets/vehicles/'+v.file+'.png');for(const h of HEROES){if(USE_INDIVIDUAL_FRAMES){for(let i=0;i<16;i++)this.load.image(`${h}_${i}`,`assets/characters/v2/${h}_${i}.png`);}else this.load.spritesheet(h,`assets/characters/${h}.png`,{frameWidth:128,frameHeight:128});}}
function animations(s){for(const h of HEROES)for(const [d,i] of Object.entries(IDLE)){const key=`${h}-${d}-walk`;if(!s.anims.exists(key))s.anims.create({key,frames:USE_INDIVIDUAL_FRAMES?[i+1,i+2,i+3,i].map(n=>({key:`${h}_${n}`})):s.anims.generateFrameNumbers(h,{frames:[i+1,i,i+2,i+3,i+2,i]}),frameRate:9,repeat:-1});}}
function label(s,x,y,t,size=20,color='#ffdb8a'){return s.add.text(x,y,t,{fontFamily:'Arial',fontSize:`${size}px`,fontStyle:'bold',color,align:'center'}).setOrigin(.5);}
function setupPlayer(s,x,y){animations(s);s.physics.world.setBounds(0,0,W,H);s.player=s.physics.add.sprite(x,y,...texture(HEROES[heroIndex],IDLE[facing])).setScale(.7).setDepth(10);s.player.body.setSize(60,85,true);s.player.body.setCollideWorldBounds(true);s.playerName=label(s,x,y+54,HEROES[heroIndex].toUpperCase(),16,'#ffffff').setStroke('#111111',3).setDepth(11);s.cursors=s.input.keyboard.createCursorKeys();s.keys=s.input.keyboard.addKeys({up:'W',down:'S',left:'A',right:'D',sprint:'SHIFT',one:'ONE',two:'TWO',three:'THREE',four:'FOUR',five:'FIVE',enter:'E',exit:'ESC'});s.input.keyboard.resetKeys();}
function selectHero(s,i){if(heroIndex!==i)ArcadeAudio.play('select');heroIndex=i;s.player.anims.stop();s.player.setTexture(...texture(HEROES[i],IDLE[facing]));s.playerName.setText(HEROES[i].toUpperCase());if(s.refreshHeroUI)s.refreshHeroUI();}
function move(s){const k=s.keys,c=s.cursors,p=s.player;[k.one,k.two,k.three,k.four,k.five].forEach((key,i)=>{if(Phaser.Input.Keyboard.JustDown(key)){if(s.room?.id==='armoury'){s.chooseWeapon(i);}else if(s.room?.id==='garage'){if(i<VEHICLES.length)s.chooseVehicle(i);}else if(i<HEROES.length)selectHero(s,i);}});const x=Number(k.right.isDown||c.right.isDown)-Number(k.left.isDown||c.left.isDown),y=Number(k.down.isDown||c.down.isDown)-Number(k.up.isDown||c.up.isDown);const v=new Phaser.Math.Vector2(x,y).normalize().scale(k.sprint.isDown?330:220);p.body.setVelocity(v.x,v.y);if(x||y){facing=Math.abs(x)>Math.abs(y)?(x>0?'right':'left'):(y>0?'down':'up');p.play(`${HEROES[heroIndex]}-${facing}-walk`,true);p.anims.timeScale=k.sprint.isDown?1.5:1;}else{p.anims.stop();p.setTexture(...texture(HEROES[heroIndex],IDLE[facing]));}s.playerName.setPosition(p.x,p.y+54);}
function block(s,x,y,w,h){const r=s.add.rectangle(x,y,w,h,0x000000,0);s.physics.add.existing(r,true);s.physics.add.collider(s.player,r);return r;}
function button(s,x,y,text,callback){const b=label(s,x,y,text,19).setBackgroundColor('#26312a').setPadding(14,9).setDepth(30).setInteractive({useHandCursor:true});b.on('pointerover',()=>b.setBackgroundColor('#515039'));b.on('pointerout',()=>b.setBackgroundColor('#26312a'));b.on('pointerdown',callback);return b;}
function floor(s,color){s.add.rectangle(W/2,H/2,W,H,color);const g=s.add.graphics();g.lineStyle(1,0x87917a,.2);for(let x=0;x<=W;x+=40)g.lineBetween(x,0,x,H);for(let y=0;y<=H;y+=40)g.lineBetween(0,y,W,y);}
function decorateHeroes(s){
 const g=s.add.graphics();
 // Metal floor tiles, inset seams and small rivets.
 g.fillStyle(0x303b39);g.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=64)for(let x=0;x<W;x+=64){
  g.fillStyle(((x+y)/64)%2?0x374340:0x35403e);g.fillRect(x+2,y+2,60,60);
  g.lineStyle(1,0x50615a,.6);g.strokeRect(x+2,y+2,60,60);
  g.fillStyle(0x768078,.55);g.fillRect(x+6,y+6,3,3);
 }
 // Side wall panels and equipment lighting.
 for(const x of [42,1238]){
  g.fillStyle(0x192525);g.fillRect(x-24,98,48,500);
  for(let y=118;y<580;y+=86){g.fillStyle(0x52605a);g.fillRect(x-17,y,34,64);g.fillStyle(0x26332f);g.fillRect(x-12,y+5,24,54);g.fillStyle(0x83c5ab);g.fillRect(x-9,y+10,18,4);}
 }
 // Central aisle and exit markings.
 g.fillStyle(0x202d2b);g.fillRect(544,518,192,159);
 g.lineStyle(2,0xb5a16b,.8);g.lineBetween(550,520,550,670);g.lineBetween(730,520,730,670);
 for(let i=0;i<8;i++){g.fillStyle(i%2?0x292d27:0xc7a24d);g.fillRect(544+i*24,670,24,7);}
 // Upper equipment strip.
 g.fillStyle(0x192522);g.fillRect(70,128,1140,18);
 g.fillStyle(0x76b6a5);for(let x=90;x<1190;x+=45)g.fillRect(x,135,18,3);
 // Small warm brass wayfinding accents, below display cards and outside exit aisle.
 for(const x of [100,1180]){g.fillStyle(0x1d2a26);g.fillRect(x-15,580,30,64);g.lineStyle(1,0x97845d,.8);g.strokeRect(x-15,580,30,64);for(let y=590;y<640;y+=16){g.fillStyle(0xc9a863,.8);g.fillRect(x-8,y,16,3);}}
}


const VEHICLES=[
 {file:'sv001',name:'SV-001 METAL SLUG',type:'GROUND / TANK',bio:'The iconic compact tracked vehicle of the series.',feature:'Compact tank with a cannon and tracks'},
 {file:'slug_flyer',name:'SLUG FLYER',type:'AIR / AIRCRAFT',bio:'A compact aircraft used in aerial stages.',feature:'Fixed-wing flight'},
 {file:'slug_mariner',name:'SLUG MARINER',type:'WATER / SUBMARINE',bio:'A submarine for underwater missions.',feature:'Underwater mobility'},
 {file:'slug_copter',name:'SLUG COPTER',type:'AIR / HELICOPTER',bio:'A rotorcraft for aerial missions.',feature:'Helicopter flight'},
 {file:'slug_drill',name:'SLUG DRILL',type:'GROUND / DRILL',bio:'A tracked vehicle with a large drill.',feature:'Drilling-themed vehicle design'}
];
let vehicleIndex=0;
function vehicleArt(s,x,y,i,size){const key='vehicle_'+VEHICLES[i].file;if(!s.textures.exists(key))return label(s,x,y,'IMAGE MISSING',13,'#ffffff');return s.add.image(x,y,key).setDisplaySize(size,size);}
function buildGarage(s){
 s.vehicleCards=[];
 for(let i=0;i<VEHICLES.length;i++){const x=640+(i-2)*228;
  s.add.rectangle(x+4,257,212,198,0x17211e);
  const card=s.add.rectangle(x,250,210,190,0x263632).setStrokeStyle(2,0xb6b8a0).setInteractive({useHandCursor:true});
  vehicleArt(s,x,238,i,204);label(s,x-80,174,String(i+1),21,'#ffffff').setBackgroundColor('#705322').setPadding(7,3);
  label(s,x,323,VEHICLES[i].name,15);
  const status=button(s,x,365,'INSPECT',()=>s.chooseVehicle(i));
  card.on('pointerdown',()=>s.chooseVehicle(i));card.on('pointerover',()=>card.setStrokeStyle(3,0xffcf62));card.on('pointerout',()=>s.refreshVehicleUI());s.vehicleCards.push({card,status});
  block(s,x,250,210,190);
 }
 s.add.rectangle(640,450,1080,130,0x233330).setStrokeStyle(2,0x84998a);s.add.rectangle(640,389,1080,4,0xc6a052);
 s.add.rectangle(185,450,154,116,0x182724).setStrokeStyle(1,0x647e70);
 let art=null;const name=label(s,280,407,'',25).setOrigin(0,.5),type=label(s,280,435,'',16,'#9cc7a3').setOrigin(0,.5),bio=label(s,280,461,'',17,'#ffffff').setOrigin(0,.5),feature=label(s,280,486,'',15,'#d4c9ad').setOrigin(0,.5),count=label(s,1140,407,'',15).setOrigin(1,.5);
 s.refreshVehicleUI=()=>{s.vehicleCards.forEach(({card,status},i)=>{card.setStrokeStyle(i===vehicleIndex?4:2,i===vehicleIndex?0xffcf62:0xb6b8a0);card.setFillStyle(i===vehicleIndex?0x494331:0x263632);status.setText(i===vehicleIndex?'VIEWING':'INSPECT').setBackgroundColor(i===vehicleIndex?'#705322':'#26312a');});const v=VEHICLES[vehicleIndex];if(art)art.destroy();art=vehicleArt(s,185,450,vehicleIndex,130);name.setText(v.name);type.setText(v.type);bio.setText(v.bio);feature.setText('FEATURE: '+v.feature);count.setText(`VIEWING ${vehicleIndex+1} / ${VEHICLES.length}`);};
 s.chooseVehicle=i=>{if(vehicleIndex!==i)ArcadeAudio.play('select');vehicleIndex=i;s.refreshVehicleUI();};s.refreshVehicleUI();
 s.player.body.reset(640,565);s.playerName.setPosition(640,619);block(s,640,450,1080,130);
}

// Step 4.1 — enlarged HQ. All interior scenes retain the original 1280 x 720 viewport.
const HQ_W=1920,HQ_H=1080,HQ_MID=540;
function drawHQ(s){
 const g=s.add.graphics();
 // Seeded pixel textures remain identical every time HQ is entered.
 let seed=1946;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const px=(x,y,w,h,c,a=1)=>{g.fillStyle(c,a);g.fillRect(x,y,w,h);};
 g.fillStyle(0x344438);g.fillRect(0,0,HQ_W,HQ_H);
 for(let y=0;y<HQ_H;y+=48)for(let x=0;x<HQ_W;x+=48){
  g.fillStyle(((x/48+y/48)%2)?0x38493b:0x354639);g.fillRect(x,y,48,48);
  g.fillStyle(0x495b43,.45);g.fillRect(x+9+(y/48%3)*4,y+13,5,3);g.fillRect(x+31,y+34,3,5);
 }
 // Small clustered blades and pebbles on the ground, underneath every road and prop.
 for(let i=0;i<2600;i++){const x=38+Math.floor(rnd()*(HQ_W-76)),y=38+Math.floor(rnd()*(HQ_H-76));
  const c=[0x243a2b,0x53634b,0x687453,0x293e30][Math.floor(rnd()*4)];
  px(x,y,2+Math.floor(rnd()*4),2+Math.floor(rnd()*3),c,.42);
  if(i%6===0){px(x-2,y+3,3,2,0x24382b,.6);px(x+2,y-2,2,5,0x73815a,.45);}
 }
 // Connected road system, sidewalks and painted lane markings.
 function road(x,y,w,h,horizontal){g.fillStyle(0x778078);g.fillRect(x-9,y-9,w+18,h+18);g.fillStyle(0x4b5656);g.fillRect(x,y,w,h);g.fillStyle(0xb8b49b,.8);
  if(horizontal){for(let a=x+30;a<x+w-20;a+=66)g.fillRect(a,y+h/2-2,30,4);}else{for(let a=y+20;a<y+h-20;a+=66)g.fillRect(x+w/2-2,a,4,30);}}
 road(28,450,HQ_W-56,180,true);road(566,48,148,HQ_H-96,false);road(1206,48,148,HQ_H-96,false);road(28,450,HQ_W-56,180,true);
 // Asphalt grain and curb strips; no change to road geometry.
 for(let i=0;i<1950;i++){const x=40+Math.floor(rnd()*(HQ_W-80)),y=48+Math.floor(rnd()*(HQ_H-96));
  const h=y>455&&y<625, v=(x>571&&x<709)||(x>1211&&x<1349);
  if(!(h||v)||Math.abs(y-540)<8||( !h&&(Math.abs(x-640)<8||Math.abs(x-1280)<8)))continue;
  px(x,y,2+Math.floor(rnd()*5),1+Math.floor(rnd()*2),i%2?0x78817a:0x303d3d,.35);
 }
 for(let x=34;x<1880;x+=32){if((x>550&&x<730)||(x>1190&&x<1370))continue;
  for(const y of [443,632]){px(x,y,28,3,0xa0a59a,.65);px(x+28,y,2,6,0x35453c);}
 }
 for(const x of [559,716,1199,1356])for(let y=55;y<1023;y+=32){if(y>431&&y<649)continue;px(x,y,3,28,0xa0a59a,.65);px(x-1,y+28,6,2,0x35453c);}
 // Walkways from the main road to all entrances.
 for(const r of ROOMS){const top=r.y<HQ_MID, y=top?r.y+90:630;const height=top?450-y:r.y-90-y;g.fillStyle(0x8d9484);g.fillRect(r.x-55,y,110,height);g.fillStyle(0x63716a);g.fillRect(r.x-49,y,98,height);}
 // Tiled pedestrian paths and flush drainage grates.
 for(const r of ROOMS){const top=r.y<HQ_MID,y0=top?r.y+90:630,y1=top?450:r.y-90;
  for(let y=y0+12;y<y1;y+=20){px(r.x-47,y,94,1,0x40544b,.75);for(const dx of [-24,24])px(r.x+dx,y-12,1,12,0x829288,.45);}
 }
 for(const x of [215,425,855,1065,1495,1705])for(const y of [456,618]){
  px(x-10,y-4,20,8,0x293936);px(x-9,y-3,18,1,0x99a497);for(let j=-7;j<=7;j+=4)px(x+j,y-1,2,4,0x6d7a72);
 }
 // Road crossings.
 g.fillStyle(0xc5c8b4,.8);for(const x of [640,1280])for(let j=0;j<7;j++){g.fillRect(x-64+j*20,450,10,32);g.fillRect(x-64+j*20,598,10,32);}
 // Perimeter and military safety stripes.
 g.lineStyle(5,0x778475);g.strokeRect(24,24,HQ_W-48,HQ_H-48);g.lineStyle(2,0x182820);g.strokeRect(32,32,HQ_W-64,HQ_H-64);
 for(let x=46;x<HQ_W-46;x+=38){g.fillStyle(0x26332b);g.fillRect(x,19,9,18);g.fillRect(x,HQ_H-37,9,18);}
 for(let y=60;y<HQ_H-60;y+=38){g.fillStyle(0x26332b);g.fillRect(19,y,18,9);g.fillRect(HQ_W-37,y,18,9);}
 // Fence cap highlights and segmented rails.
 for(let x=46;x<HQ_W-46;x+=38)for(const y of [19,HQ_H-37]){px(x+1,y,7,3,0xa2ad92);px(x+1,y+4,2,11,0x687e69);}
 for(let y=60;y<HQ_H-60;y+=38)for(const x of [19,HQ_W-37]){px(x,y+1,3,7,0xa2ad92);px(x+4,y+1,11,2,0x687e69);}
 // Small landscaping and supply areas, kept clear of doorways.
 const trees=[[110,115],[530,115],[750,115],[1170,115],[1390,115],[1810,115],[110,965],[530,965],[750,965],[1170,965],[1390,965],[1810,965]];
 for(const [x,y] of trees){
  g.fillStyle(0x142820,.55);g.fillEllipse(x+9,y+11,70,39);px(x-5,y-3,10,24,0x493c2b);px(x-4,y,3,19,0x856c49);
  // Stepped foliage clusters give the canopy a low-resolution sprite silhouette.
  for(const [dx,dy,w,h,c] of [[-26,-28,52,36,0x223b2b],[-30,-18,54,23,0x2d4933],[-22,-39,38,25,0x3a5539],[-29,-31,29,21,0x4a6642],[-8,-36,30,24,0x516d43],[4,-22,24,22,0x39533a],[-18,-25,25,23,0x587449],[-21,-34,16,9,0x71865a]])px(x+dx,y+dy,w,h,c);
  for(let i=0;i<23;i++){const a=x-21+Math.floor(rnd()*42),b=y-33+Math.floor(rnd()*30);px(a,b,3,2,i%2?0x8d9c6c:0x233c2b,.5);}
 }
 for(const x of [90,1830])for(const y of [390,690]){g.fillStyle(0x26362a);g.fillRect(x-22,y-16,49,36);g.fillStyle(0x70784a);g.fillRect(x-24,y-19,44,34);g.lineStyle(2,0xa5a67e);g.strokeRect(x-22,y-17,40,30);g.lineBetween(x-20,y+10,x+15,y-14);}
 // District names are world-space signs.
 for(const [x,t] of [[320,'PERSONNEL / EQUIPMENT'],[960,'VEHICLES / TRAINING'],[1600,'ANNIVERSARY WING']])label(s,x,72,t,17,'#d0d8bf').setBackgroundColor('#26382e').setPadding(10,5);
}
// Step 4.1.4 — six distinct architectural identities. Footprint and doors unchanged.
function drawHQBuilding(s,r,sign){
 const g=s.add.graphics(),x=r.x,y=r.y;
 const rect=(a,b,w,h,c,alpha=1)=>{g.fillStyle(c,alpha);g.fillRect(x+a,y+b,w,h);};
 const edge=(a,b,w,h,c,width=2)=>{g.lineStyle(width,c);g.strokeRect(x+a,y+b,w,h);};
 const line=(a,b,c,d,col,width=2)=>{g.lineStyle(width,col);g.lineBetween(x+a,y+b,x+c,y+d);};
 const circle=(a,b,rad,c)=>{g.fillStyle(c);g.fillCircle(x+a,y+b,rad);};
 const tri=(a,b,c,d,e,f,col)=>{g.fillStyle(col);g.fillTriangle(x+a,y+b,x+c,y+d,x+e,y+f);};
 const roof={heroes:0x506e7a,garage:0x68764a,armoury:0x8a653e,arena:0x754b43,history:0x655874,media:0x396a74}[r.id];
 // Entire structure stays within the previous 300 x 180 collision rectangle.
 rect(-143,-82,300,180,0x17231c,.65);rect(-150,-90,300,180,0x1b2926);edge(-150,-90,300,180,0x91a092,2);
 rect(-144,-84,288,168,roof);rect(-136,-76,272,152,0x293b37);rect(-132,-72,264,144,roof);
 rect(-132,-72,264,5,0xa1a99a,.65);rect(-132,67,264,5,0x182522,.7);
 // Door-facing facade, with central access preserved on both rows.
 const facade=sign===1?48:-76;
 rect(-138,facade,276,28,0x25332f);line(-138,facade,138,facade,0xa0a795);
 for(const a of [-132,-106,106,132]){rect(a-4,facade+3,8,22,0x5c6c60);rect(a-2,facade+5,4,4,0xa3af9a);}
 // Put the identification sign in the centre, and the distinctive artwork on each side.
 rect(-91,-32,182,65,0x172622);edge(-91,-32,182,65,0x9aa99a,1);
 const titleSize=r.name.length>13?16:19;
 label(s,x,y-13,r.name,titleSize).setDepth(2);
 label(s,x,y+13,r.locked?'COMING SOON':r.subtitle,11,r.locked?'#e2bf80':'#b9d5c2').setDepth(2);
 // Roof emblems and equipment. No new art dependencies.
 if(r.id==='heroes'){
  // Barracks: rank insignia, blue window bays, rooftop antenna.
  for(const a of [-119,119]){rect(a-15,-26,30,50,0x243b43);edge(a-15,-26,30,50,0x91b2b5);for(let b=-20;b<20;b+=12)rect(a-10,b,20,7,0x72a4ae);}
  for(let i=0;i<3;i++){line(-30+i*30,-51,-15+i*30,-61,0xf3d28b,4);line(-15+i*30,-61,0+i*30,-51,0xf3d28b,4);}
  line(-111,-35,-111,-65,0xd0d6bd,3);line(-126,-58,-96,-58,0xd0d6bd,2);
 }else if(r.id==='garage'){
  // Hangar: ribbed roof and compact tracked Slug silhouette.
  for(let a=-126;a<130;a+=24)line(a,-70,a,-37,0x9ba483,2);
  for(const a of [-119,119]){rect(a-17,-25,34,49,0x27342a);for(let b=-20;b<22;b+=7)line(a-13,b,a+13,b,0x89947a);}
  rect(-35,-65,70,24,0x202b24);rect(-32,-61,64,16,0x8f9a65);for(let a=-24;a<=24;a+=12)circle(a,-53,4,0x26342a);
  rect(-23,-70,39,14,0xb0b88a);rect(12,-67,32,5,0xd1cba0);
 }else if(r.id==='armoury'){
  // Arsenal: reinforced shutters, shield insignia and ammunition markings.
  for(const a of [-119,119]){rect(a-16,-27,32,51,0x493b2d);edge(a-16,-27,32,51,0xb29a6e);for(let b=-21;b<23;b+=10)line(a-12,b,a+12,b,0x9e8866,2);}
  rect(-23,-70,46,23,0x342d24);tri(-23,-47,23,-47,0,-36,0x342d24);edge(-23,-70,46,23,0xe1b86f);
  for(let a=-12;a<=12;a+=12){rect(a-2,-64,5,13,0xf6cf76);tri(a-2,-64,a+3,-64,a,-69,0xf6cf76);}
 }else if(r.id==='arena'){
  // Training bunker: warning chevrons, red armour panels, target insignia.
  for(const a of [-119,119]){rect(a-17,-25,34,49,0x3d2928);for(let b=-22;b<24;b+=12)rect(a-12,b,24,5,0xb26e58);}
  circle(0,-53,18,0x342824);circle(0,-53,14,0xd9b36a);circle(0,-53,10,0x754b43);circle(0,-53,5,0xe6c57d);
  for(let a=-128;a<128;a+=24){rect(a,37,12,5,0xe0b45f);rect(a+12,37,12,5,0x26332e);}
 }else if(r.id==='history'){
  // Museum: anniversary crest, symmetric columns and warm glass.
  for(const a of [-119,119]){rect(a-15,-29,30,55,0x393344);rect(a-10,-24,20,45,0x9a8da4);rect(a-5,-24,10,45,0xd1c0ad,.7);rect(a-16,-29,32,5,0xc9baa4);rect(a-16,21,32,5,0xc9baa4);}
  circle(0,-53,19,0x352b3e);circle(0,-53,16,0xd5b770);circle(0,-53,13,0x51405c);label(s,x,y-53,'30',18,'#ffdc8b').setDepth(2);
 }else if(r.id==='media'){
  // Media centre: video screen, illuminated side panels and aerial.
  for(const a of [-119,119]){rect(a-16,-27,32,51,0x1b333b);edge(a-16,-27,32,51,0x80b1b7);for(let b=-21;b<22;b+=9)rect(a-10,b,20,3,0x67a9b1);}
  rect(-34,-71,68,32,0x142b35);edge(-34,-71,68,32,0xa0c9c6);tri(-7,-65,-7,-45,12,-55,0xe0b96d);
  line(110,-36,110,-68,0xa0c9c6,3);line(98,-60,122,-60,0xa0c9c6,2);
 }
 // Step 5.1.2 — small roof seams, perimeter rivets, and service vents.
 for(let a=-124;a<=124;a+=16){rect(a,-78,3,3,0xd0cfb7,.75);rect(a,75,3,3,0x111d19,.9);}
 for(const a of [-140,137])for(let b=-62;b<=62;b+=16)rect(a,b,3,3,0xd0cfb7,.6);
 for(const a of [-78,64]){rect(a,-66,15,9,0x1c2a26);rect(a+1,-65,13,2,0xa3af9b,.7);for(let j=0;j<3;j++)rect(a+2+j*4,-62,2,3,0x667970);}
 // Door, bollards and entrance lights; identical interaction coordinates.
 const dy=sign*78;
 rect(-37,dy-12,74,24,0x111c19);edge(-37,dy-12,74,24,r.locked?0x9b7952:0xffbc38,2);
 rect(-29,dy-8,58,16,0x3b4b43);line(0,dy-8,0,dy+8,0x17241e);rect(-22,dy-5,44,3,0x708579);
 for(const a of [-49,49]){circle(a,dy,5,0x15221c);circle(a,dy,3,r.locked?0xc09a58:0x9fdbb3);}
 label(s,x,r.approachY,r.locked?'SOON':'E',16).setBackgroundColor('#26362e').setPadding(8,4);
}

// Step 4.1.5 — outdoor facilities, separate from all indoor scenes.
const HQ_PROPS=[
 [960,132,130,52], // parked tank
 [1600,130,98,36], // anniversary monument
 [320,126,116,22], [320,1002,116,22], // benches
 [96,260,66,66], [1824,810,66,66], // guard posts
 [960,982,70,96] // parked helicopter body (rotor is visual only)
];
function drawHQFacilities(s){
 const g=s.add.graphics();
 const rect=(x,y,w,h,c,a=1)=>{g.fillStyle(c,a);g.fillRect(x,y,w,h);};
 const edge=(x,y,w,h,c,n=2)=>{g.lineStyle(n,c);g.strokeRect(x,y,w,h);};
 const line=(x,y,X,Y,c,n=2)=>{g.lineStyle(n,c);g.lineBetween(x,y,X,Y);};
 const circle=(x,y,r,c,a=1)=>{g.fillStyle(c,a);g.fillCircle(x,y,r);};
 const ellipse=(x,y,w,h,c,a=1)=>{g.fillStyle(c,a);g.fillEllipse(x,y,w,h);};
 function pad(x,y,w,h){rect(x-w/2+4,y-h/2+5,w,h,0x182b23,.6);rect(x-w/2,y-h/2,w,h,0x5b6961);edge(x-w/2+3,y-h/2+3,w-6,h-6,0xa0a68c);
  for(let i=10;i<w-10;i+=24)line(x-w/2+i,y-h/2+7,x-w/2+i,y+h/2-7,0x4b5b53,1);
  for(let j=12;j<h-8;j+=20)line(x-w/2+7,y-h/2+j,x+w/2-7,y-h/2+j,0x526158,1);
  for(const dx of [-w/2+7,w/2-10])for(const dy of [-h/2+7,h/2-10])rect(x+dx,y+dy,3,3,0xc4c4a3);
 }
 function sign(x,y,t){label(s,x,y,t,12,'#f5dca2').setBackgroundColor('#24342c').setPadding(5,2).setDepth(2);}
 // Display tank, parked north of the garage. Stylized original top-down art.
 pad(960,132,220,78);
 for(const x of [862,1048])for(let j=0;j<4;j++)rect(x,100+j*17,8,9,0xc8b36c);
 ellipse(963,137,146,62,0x1c2b23,.6);
 for(const y of [106,145]){rect(898,y,124,13,0x182321);edge(898,y,124,13,0x83917a);for(let x=904;x<1020;x+=12)line(x,y+2,x,y+11,0x59655a);}
 rect(905,117,109,29,0x7c8850);edge(905,117,109,29,0xb1b58b);rect(918,121,35,20,0x4e613c);rect(951,118,34,27,0xa0a36b);edge(951,118,34,27,0x354530);circle(968,131,10,0x6e7949);circle(968,131,6,0xb7ba86);rect(979,128,39,7,0x9da77e);rect(1014,126,10,11,0x485541);
 sign(960,171,'SV-001 / DISPLAY');
 // Walkable helipad south of arena, with parked helicopter and visible rotor.
 pad(960,982,220,138);g.lineStyle(3,0xd0c697,.8);g.strokeCircle(960,982,58);
 for(const y of [927,1037])for(let x=861;x<1060;x+=18)rect(x,y,9,4,0xd3bb73);
 ellipse(965,987,100,98,0x1c2b23,.55);rect(954,988,12,42,0x6b8057);rect(942,1020,36,8,0x81926b);ellipse(960,973,56,72,0x34433b);ellipse(960,969,50,67,0x889b65);ellipse(960,952,34,28,0x3c6265);line(960,940,960,963,0x9cb0a1,2);
 for(const x of [930,990]){line(x,951,x,997,0x202d29,5);line(x,965,960,965,0x45564a,3);line(x,986,960,986,0x45564a,3);}
 /* Rotor is animated by addHQAmbient. */ sign(960,1058,'SLUG COPTER / HELIPAD');
 // Anniversary garden, its pedestal is solid but the plaza remains walkable.
 pad(1600,130,222,78);for(const x of [1510,1690]){circle(x,130,19,0x354e38);circle(x,130,15,0x728d54);for(let i=0;i<5;i++)circle(x-9+i*4,124+(i%2)*8,2,0xf2ce83);}
 rect(1551,112,98,36,0x343c35);edge(1551,112,98,36,0xc2b48a);rect(1557,117,86,26,0x77623b);edge(1557,117,86,26,0xe7c77e);label(s,1600,130,'30  YEARS',17,'#ffe5a3').setDepth(2);sign(1600,171,'1996 — 2026');
 // Rest areas with two benches and planted beds.
 for(const y of [126,1002]){pad(320,y,220,76);for(const x of [234,406]){circle(x,y,20,0x263d30);circle(x,y,16,0x5b764c);circle(x-4,y-4,9,0x819760);}
 rect(262,y-11,116,22,0x26352c);rect(265,y-9,110,17,0x93764b);for(let i=0;i<3;i++)line(267,y-7+i*6,373,y-7+i*6,0xc2a574);for(const x of [269,371])rect(x-3,y-13,6,26,0x46564c);sign(320,y+32,'REST AREA');}
 // Guard booths off the main road; no barriers across entrances or lanes.
 for(const [x,y] of [[96,260],[1824,810]]){pad(x,y,102,120);rect(x-33,y-33,66,66,0x23342c);rect(x-29,y-29,58,58,0x74836c);edge(x-29,y-29,58,58,0xb5be9d);rect(x-24,y-21,48,20,0x385b5d);line(x,y-21,x,y-1,0xa4b7a6);rect(x-13,y+7,26,22,0x35483e);circle(x+22,y+18,4,0xf3c974);for(let i=0;i<5;i++){rect(x-42+i*17,y+47,9,5,0xcdb368);}
 sign(x,y-46,'GUARD');}
 // Small ground lights along the road edges, kept outside entry paths.
 for(const x of [170,470,810,1110,1450,1750])for(const y of [432,648]){rect(x-5,y-5,10,10,0x26352d);circle(x,y,3,0xd9c58a);}
}

// Step 5.1.7B3 — rescue, independent ground rewards and HQ-only score.
// B4.11 — expanded collectible pool; each hostage still samples three unique items.
const HQ_RESCUE_ITEMS=[{name:'GEM',points:1000},{name:'COIN',points:500},{name:'CARROT',points:100},{name:'BANANA',points:200},{name:'APPLE',points:150},{name:'PINEAPPLE',points:250},{name:'WATERMELON',points:300},{name:'FISH',points:350},{name:'ROAST CHICKEN',points:400},{name:'MEDAL',points:750},{name:'RUBY',points:1500},{name:'GOLD BAR',points:2000}];
const rewardAssetName=name=>name.toLowerCase().replace(/ /g,'_');
const rewardAudioKey=name=>'reward'+name.replace(/ /g,'');
const HQ_HOSTAGES=[
 {id:'tied',x:790,y:410,key:'hq_hostage_tied',height:78,landings:[{x:690,y:410},{x:790,y:540},{x:900,y:515}]},
 {id:'seated',x:1490,y:410,key:'hq_hostage_seated',height:53,landings:[{x:1375,y:425},{x:1490,y:540},{x:1620,y:520}]},
 {id:'tied_southwest',x:525,y:840,key:'hq_hostage_tied',height:78,landings:[{x:550,y:735},{x:650,y:805},{x:570,y:910}]},
 {id:'seated_southeast',x:1490,y:970,key:'hq_hostage_seated',height:53,landings:[{x:1460,y:1030},{x:1595,y:960},{x:1670,y:1000}]}
];
const HQ_RESCUE_STATE={score:0,hostages:HQ_HOSTAGES.map(()=>({rescued:false,items:[]}))};
const HQ_RESCUE_FLIGHT=700;
// B4.3: captive release -> rise -> reward launch -> departure.
const HQ_RESCUE_BREAK=180,HQ_RESCUE_RISE=480,HQ_RESCUE_SALUTE=1450,HQ_RESCUE_LEAVE=1950,HQ_RESCUE_END=3550;
const HQ_RESCUE_THROW=950,HQ_RESCUE_STAGGER=150;
const rescueClamp=v=>Math.max(0,Math.min(1,v));
// B4.10: stand, offer, salute once, then eight original running frames.
function rescueFrame(age){
 if(age<HQ_RESCUE_THROW)return 0;
 if(age<HQ_RESCUE_SALUTE)return 1;
 if(age<HQ_RESCUE_LEAVE)return 2;
 return 3+Math.floor((age-HQ_RESCUE_LEAVE)/100)%8;
}
// Retain reward timing; native running frames already contain the stride motion.
function rescueCelebration(age){
 const cheer=rescueClamp((age-480)/440),jump=age>=480&&age<920?Math.sin(Math.PI*cheer)*24:0;
 const throwPulse=[0,1,2].reduce((m,i)=>{const t=(age-HQ_RESCUE_THROW-i*HQ_RESCUE_STAGGER)/145;return Math.max(m,t>=0&&t<=1?Math.sin(Math.PI*t):0);},0);
 const walk=rescueClamp((age-HQ_RESCUE_LEAVE)/(HQ_RESCUE_END-HQ_RESCUE_LEAVE));
 const bob=0;
 const fade=1-rescueClamp((age-(HQ_RESCUE_END-420))/420);
 return {dx:140*walk,dy:26*walk,lift:jump+bob,tilt:walk>0?Math.sin(walk*12*Math.PI)*.055:-.085*throwPulse,
  sx:1+.065*throwPulse-.04*(jump/24),sy:1-.05*throwPulse+.045*(jump/24),alpha:fade,throwPulse,walk};
}
function paintRescueItem(g,type){
 const r=(x,y,w,h,c)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
 const poly=(p,c)=>{g.fillStyle(c);g.fillPoints(p.map(([x,y])=>({x,y})),true);};
 if(type==='GEM'){
  poly([[-22,-8],[-12,-21],[12,-21],[22,-8],[0,23]],0x142e3b);
  poly([[-18,-8],[-10,-17],[10,-17],[18,-8],[0,18]],0x42b9e1);
  poly([[-10,-17],[10,-17],[5,-8],[-5,-8]],0xc4f4ff);
  poly([[-18,-8],[-5,-8],[0,18]],0x257ba8);poly([[5,-8],[18,-8],[0,18]],0x8cdeef);
  r(-10,-14,6,4,0xffffff);
 }else if(type==='COIN'){
  g.fillStyle(0x6d4516);g.fillCircle(0,0,21);g.fillStyle(0xd09120);g.fillCircle(0,0,18);g.fillStyle(0xffd451);g.fillCircle(-2,-1,15);
  g.lineStyle(2,0xffe9a1);g.strokeCircle(-2,-1,12);r(-4,-11,6,22,0xa16a19);r(-8,-8,14,5,0xa16a19);r(-8,4,14,5,0xa16a19);r(-10,-11,5,4,0xfff3b0);
 }else if(type==='CARROT'){
  poly([[6,-12],[20,0],[-19,22],[-12,-1]],0x79391b);poly([[7,-9],[16,0],[-14,16],[-9,0]],0xf38a29);poly([[-9,0],[7,-9],[10,-5],[-14,16]],0xffb750);
  poly([[8,-10],[0,-25],[11,-18],[16,-26],[17,-13],[27,-18],[20,-1]],0x365f2e);poly([[9,-11],[7,-22],[16,-14],[21,-16],[17,-5]],0x80b74b);
  r(-6,1,8,3,0xc55b1e);r(1,-5,7,3,0xc55b1e);
 }else if(type==='BANANA'){
  poly([[-19,-24],[-9,-21],[-10,-7],[-4,5],[8,7],[18,-3],[24,-15],[28,-8],[22,10],[10,20],[-6,20],[-18,12],[-24,-3]],0x685021);
  poly([[-17,-19],[-13,-17],[-14,-4],[-8,9],[8,12],[21,2],[24,-9],[20,9],[9,17],[-5,17],[-15,10],[-20,-3]],0xf5ca32);
  poly([[-15,-15],[-12,-4],[-5,7],[8,9],[19,1],[10,13],[-6,12],[-15,4]],0xffeb75);r(-19,-23,8,5,0x667642);
 }else{
  // Missing texture fallback: neutral gold collectible token, with the correct name label.
  poly([[-15,-19],[15,-19],[22,-10],[22,10],[15,19],[-15,19],[-22,10],[-22,-10]],0x67491f);
  poly([[-13,-16],[13,-16],[19,-8],[19,8],[13,16],[-13,16],[-19,8],[-19,-8]],0xd6a63c);
  r(-9,-3,18,6,0xffe4a0);r(-3,-9,6,18,0xffe4a0);
 }
}
function addHQHostage(s){
 const counter=label(s,18,146,'',17).setOrigin(0,.5).setBackgroundColor('#192720').setPadding(8,5).setScrollFactor(0).setDepth(42);
 const toast=label(s,18,182,'',17).setOrigin(0,.5).setBackgroundColor('#192720').setPadding(8,5).setScrollFactor(0).setDepth(42).setVisible(false);
 let toastUntil=-1;
 const refresh=()=>{const collected=HQ_RESCUE_STATE.hostages.reduce((sum,h)=>sum+h.items.filter(item=>item.collected).length,0);counter.setText(`RESCUED: ${HQ_RESCUE_STATE.hostages.filter(h=>h.rescued).length} / ${HQ_HOSTAGES.length}   |   REWARDS: ${collected} / ${HQ_HOSTAGES.reduce((sum,h)=>sum+h.landings.length,0)}   |   HQ SCORE: ${HQ_RESCUE_STATE.score.toLocaleString('en-US')}`);};
 function announce(t,time){toast.setText(t).setVisible(true);toastUntil=time+2400;}
 const npcs=HQ_HOSTAGES.map((cfg,index)=>{
 const {x,y}=cfg,state=HQ_RESCUE_STATE.hostages[index];
 const shadow=s.add.ellipse(x,y+28,46,15,0x17251c,.65).setDepth(3);
 let art;
 if(s.textures.exists(cfg.key)){
  // Step B4-1: captive appearance; use the existing standing sprite on rescue.
  art=s.add.image(x,y+31,cfg.key).setOrigin(.5,1).setDepth(9);
  art.setScale(cfg.height/art.height);
 }else if(s.textures.exists('hq_veteran_sprite')){
  art=s.add.image(x,y,'hq_veteran_sprite').setOrigin(.5,.60).setDepth(9);
  art.setScale(78/art.height);
 }else{
 art=s.add.graphics().setPosition(x,y).setDepth(9);
 const rect=(x,y,w,h,c)=>{art.fillStyle(c);art.fillRect(x,y,w,h);};
 // Dark outlines, long pale hair/beard, tan clothing, bare feet.
 rect(-18,-34,36,32,0x292c25);rect(-14,-40,28,9,0x292c25);
 rect(-13,-37,26,10,0xe5dfc1);rect(-17,-29,7,24,0xc7c4a8);rect(10,-29,7,24,0xc7c4a8);
 rect(-10,-27,20,20,0xc49768);rect(-8,-25,16,13,0xe4b786);
 rect(-8,-22,4,4,0x36332a);rect(5,-22,4,4,0x36332a);
 rect(-12,-13,24,10,0xefe7ca);rect(-9,-3,18,10,0xd8d2b6);rect(-5,7,10,5,0xb7b59a);
 rect(-19,0,38,25,0x292c25);rect(-12,1,24,22,0x99734a);rect(-9,3,18,17,0xc7a16e);
 rect(-19,3,7,16,0xc49768);rect(12,3,7,16,0xc49768);rect(-20,17,8,5,0xe1b681);rect(12,17,8,5,0xe1b681);
 rect(-12,20,10,10,0x6f6048);rect(2,20,10,10,0x6f6048);rect(-15,28,13,5,0xd8b084);rect(2,28,13,5,0xd8b084);
 }
 const tag=label(s,x,y-57,`!  HOSTAGE ${String(index+1).padStart(2,'0')}`,14,'#ffdf8b').setStroke('#19231b',4).setDepth(12);
 const ring=s.add.ellipse(x,y+29,61,23,0xe4c46d,.06).setStrokeStyle(2,0xe4c46d,.75).setDepth(4).setVisible(false);
 const hint=label(s,x,y+53,'E  RESCUE',13,'#ffe1a0').setBackgroundColor('#223229').setPadding(5,3).setDepth(12).setVisible(false);
 const barrier=state.rescued?null:block(s,x,y+14,34,34);
 const thanks=label(s,x,y-70,'THANK YOU!',19).setStroke('#19231b',4).setDepth(13).setVisible(false);
 let releasedAt=null;
 const captiveBaseX=art.scaleX,captiveBaseY=art.scaleY;
 const hasRescueFrames=s.textures.exists('hq_rescue_frames');
 const standing=hasRescueFrames?s.add.image(x,y+31,'hq_rescue_frames',0).setOrigin(.5,124/128).setDepth(9).setVisible(false):s.textures.exists('hq_veteran_sprite')?s.add.image(x,y+31,'hq_veteran_sprite').setOrigin(.5,1).setDepth(9).setVisible(false):null;
 const standingScale=hasRescueFrames?.82:standing?78/standing.height:1;
 if(standing)standing.setScale(standingScale);
 const ropeFX=s.add.graphics().setDepth(14);
 const cheerFX=s.add.graphics().setDepth(13);
 const setNPCVisible=v=>{art.setVisible(v);shadow.setVisible(v);tag.setVisible(v);if(!v){ring.setVisible(false);hint.setVisible(false);thanks.setVisible(false);if(standing)standing.setVisible(false);ropeFX.clear();cheerFX.clear();}};
 setNPCVisible(!state.rescued);refresh();
 const drops=cfg.landings.map((land,i)=>{
  const icon=s.add.graphics().setDepth(15).setVisible(false),glow=s.add.graphics().setDepth(14),shade=s.add.ellipse(land.x,land.y,43,13,0x18271e,.55).setDepth(7).setVisible(false);
  const name=label(s,land.x,land.y-55,'',13).setStroke('#19231b',3).setDepth(12).setVisible(false);
  return {land,i,icon,glow,shade,name,type:null,sprite:null};
 });
 function hideDrop(d){if(d.sprite)d.sprite.setVisible(false);d.icon.setVisible(false);d.glow.clear();d.shade.setVisible(false);d.name.setVisible(false);}
 return {x,y,art,tag,ring,hint,drops,open:false,
  near(){return !state.rescued&&Phaser.Math.Distance.Between(s.player.x,s.player.y,x,y+10)<94;},
  rescue(time){
   if(!this.near())return false;
   state.rescued=true;
   const pool=HQ_RESCUE_ITEMS.slice();state.items=Array.from({length:3},()=>({...pool.splice(Math.floor(Math.random()*pool.length),1)[0],collected:false}));
   releasedAt=time;if(barrier){barrier.body.enable=false;barrier.destroy();}ring.setVisible(false);hint.setVisible(false);tag.setVisible(false);thanks.setVisible(false);refresh();announce('HOSTAGE RESCUED — collect the three rewards',time);ArcadeAudio.play('hostageRescue');return true;
  },
  animate(time,selected){
   if(!state.rescued){art.y=art.texture&&art.texture.key===cfg.key?y+31:y+Math.round(Math.sin(time/330));tag.y=y-57+Math.round(Math.sin(time/450)*3);ring.setVisible(this===selected);hint.setVisible(this===selected);}
   else if(releasedAt!==null){
    const age=Math.max(0,time-releasedAt),rise=Math.max(0,Math.min(1,(age-HQ_RESCUE_BREAK)/(HQ_RESCUE_RISE-HQ_RESCUE_BREAK))),smooth=rise*rise*(3-2*rise);
    const pose=rescueCelebration(age);
    ropeFX.clear();cheerFX.clear();
    if(age>=HQ_RESCUE_END){setNPCVisible(false);}
    else{
     // The captive artwork contains the rope. Hide it only during the transition;
     // use short-lived rope fragments instead of pretending to have native GIF frames.
     if(age<350){const t=age/350;for(let j=0;j<8;j++){
      const dir=j%2?1:-1,dx=dir*(9+(20+j*3)*t),dy=-8-(25+j%3*9)*t+40*t*t;
      ropeFX.lineStyle(3,0xc6af7b,1-t);ropeFX.lineBetween(x+dx,y+dy,x+dx+dir*7,y+dy-5);
     }ropeFX.lineStyle(2,0xffe6aa,.8*(1-t));ropeFX.strokeCircle(x,y-4,8+26*t);}
     const shake=age<HQ_RESCUE_BREAK?Math.sin(age/18)*3*(1-age/HQ_RESCUE_BREAK):0;
     const captiveY=art.texture&&art.texture.key===cfg.key?y+31:y;
     if(standing){
      art.setPosition(x+shake,captiveY).setScale(captiveBaseX,captiveBaseY).setAlpha(1-smooth).setVisible(rise<1);
      if(hasRescueFrames){
       standing.setFrame(rescueFrame(age)).setFlipX(age>=HQ_RESCUE_LEAVE).setVisible(rise>0).setPosition(x+pose.dx,y+31+pose.dy-pose.lift).setScale(standingScale,standingScale*(.68+.32*smooth)).setRotation(0).setAlpha(smooth*pose.alpha);
      }else{
       standing.setVisible(rise>0).setPosition(x+pose.dx,y+31+pose.dy-pose.lift).setScale(standingScale*pose.sx,standingScale*(.68+.32*smooth)*pose.sy).setRotation(pose.tilt).setAlpha(smooth*pose.alpha);
      }
     }else{art.setPosition(x+shake+pose.dx,captiveY+pose.dy-pose.lift).setRotation(pose.tilt).setAlpha(pose.alpha);}
     shadow.setPosition(x+pose.dx,y+28+pose.dy).setScale(1-pose.lift/100,1-pose.lift/100).setAlpha(.65*pose.alpha);
     thanks.setVisible(age>=HQ_RESCUE_RISE&&age<HQ_RESCUE_LEAVE).setPosition(x,y-70-pose.lift).setAlpha(Math.min(1,Math.max(0,(age-HQ_RESCUE_RISE)/100)));
     if(age>=HQ_RESCUE_RISE&&age<920){const t=(age-HQ_RESCUE_RISE)/440;for(let j=0;j<6;j++){const a=j*Math.PI/3;const px=x+Math.cos(a)*(19+25*t),py=y-38-pose.lift+Math.sin(a)*(12+15*t);cheerFX.fillStyle(0xffdd82,1-t);cheerFX.fillRect(px-2,py-5,4,10);cheerFX.fillRect(px-5,py-2,10,4);}}
     if(pose.throwPulse>0){cheerFX.lineStyle(2,0xffdb75,pose.throwPulse*.85);cheerFX.strokeCircle(x,y-18,9+pose.throwPulse*18);}
     if(pose.walk>0&&pose.alpha>0){for(let j=0;j<3;j++){cheerFX.fillStyle(0xd4c9a4,.22*pose.alpha);cheerFX.fillCircle(x+pose.dx-12-j*7,y+30+pose.dy,3+j);}}
    }
   }
   for(const d of drops){
    const item=state.items[d.i],launch=HQ_RESCUE_THROW+d.i*HQ_RESCUE_STAGGER;if(!item||item.collected||(releasedAt!==null&&time-releasedAt<launch)){hideDrop(d);continue;}
    if(d.type!==item.name){
     d.icon.clear();const key='hq_reward_'+rewardAssetName(item.name);
     if(s.textures.exists(key)){
      if(!d.sprite)d.sprite=s.add.image(d.land.x,d.land.y,key).setDepth(15).setVisible(false);
      else d.sprite.setTexture(key);
     }else{if(d.sprite){d.sprite.destroy();d.sprite=null;}paintRescueItem(d.icon,item.name);}
     d.name.setText(`${item.name} +${item.points}`);d.type=item.name;
    }
    const age=releasedAt===null?HQ_RESCUE_FLIGHT:Math.max(0,time-releasedAt-launch),u=Math.min(1,age/HQ_RESCUE_FLIGHT),landed=u>=1;
    if(landed&&Phaser.Math.Distance.Between(s.player.x,s.player.y+10,d.land.x,d.land.y)<=34){
     item.collected=true;HQ_RESCUE_STATE.score+=item.points;hideDrop(d);refresh();announce(`PICKED UP ${item.name}  +${item.points}`,time);ArcadeAudio.play(rewardAudioKey(item.name));continue;
    }
    const phase=time/240+d.i*1.7;
    const ix=x+(d.land.x-x)*u,iy=y+(d.land.y-y)*u-24-(landed?Math.sin(phase)*5:Math.sin(Math.PI*u)*85);
    const size=item.name==='GEM'?48:item.name==='COIN'?44:46;
    if(d.sprite){
     const spin=item.name==='COIN'&&landed?.35+.65*Math.abs(Math.cos(phase)):1;
     d.sprite.setPosition(ix,iy).setDisplaySize(size*spin,size).setRotation(landed?(item.name==='COIN'?0:Math.sin(phase*.75)*.075):Math.sin(Math.PI*u)*.3).setVisible(true);
     d.icon.setVisible(false);
    }else{d.icon.setPosition(ix,iy).setVisible(true);}
    d.shade.setVisible(landed);d.name.setVisible(landed);d.glow.clear();
    const pulse=.78+.22*Math.sin(phase);
    for(let j=0;j<3;j++){d.glow.fillStyle(0xffd15b,(.11-j*.025)*pulse);d.glow.fillCircle(ix,iy,24+j*8);}
    if(landed){d.glow.lineStyle(1,0xffcf65,.30*pulse);d.glow.strokeEllipse(d.land.x,d.land.y,43,13);}
    for(let j=0;j<5;j++){const a=j*Math.PI*2/5+time/650,px=ix+Math.cos(a)*29,py=iy+Math.sin(a)*29,k=1+Math.abs(Math.sin(phase+j))*2;d.glow.fillStyle(0xffe5a0,.65+.2*Math.sin(phase+j));d.glow.fillRect(px-k,py-1,k*2,2);d.glow.fillRect(px-1,py-k,2,k*2);}
   }
  }
 };
 });
 s.hqHostages={npcs,
  nearest(){let best=null,dist=Infinity;for(const n of npcs){if(!n.near())continue;const d=Phaser.Math.Distance.Between(s.player.x,s.player.y,n.x,n.y+10);if(d<dist){dist=d;best=n;}}return best;},
  animate(time){const selected=this.nearest();for(const n of npcs)n.animate(time,selected);if(time>=toastUntil)toast.setVisible(false);}
 };
}

// Step 5.1.7C2 — opening and collecting are separate; both persist across HQ visits.
const HQ_SUPPLY=[{x:520,y:405,weapon:0},{x:1135,y:400,weapon:1},{x:1420,y:674,weapon:2},{x:500,y:674,weapon:3},{x:1800,y:420,weapon:4}];
const hqCollected=new Set(),hqOpened=new Set();
const HQ_PICKUP_FLIGHT=680,HQ_PICKUP_RADIUS=34;
function supplyLanding(p){return {x:p.x,y:p.y+(p.y<HQ_MID?140:-140)};}
function playSupplyPickup(s,key){if(!ArcadeAudio.enabled)return;try{if(s.cache.audio.exists('supply_pickup_'+key)&&s.sound.play('supply_pickup_'+key,{volume:.9}))return;}catch(e){}ArcadeAudio.play('select');}
function addHQSupply(s){
 const count=label(s,18,74,'',17).setOrigin(0,.5).setBackgroundColor('#192720').setPadding(8,5).setScrollFactor(0).setDepth(42);
 const toast=label(s,18,110,'',17).setOrigin(0,.5).setBackgroundColor('#192720').setPadding(8,5).setScrollFactor(0).setDepth(42).setVisible(false);
 let toastUntil=-1;
 const refresh=()=>count.setText(`SUPPLIES: ${hqCollected.size} / ${HQ_SUPPLY.length}`);
 refresh();
 const boxes=HQ_SUPPLY.map((p,i)=>{
  const {x,y}=p;
  const shadow=s.add.ellipse(x,y+16,61,19,0x14251b,.65).setDepth(3);
  const art=s.add.graphics().setPosition(x,y).setDepth(8);
  const ring=s.add.ellipse(x,y+16,70,27,0xe4c46d,.05).setStrokeStyle(2,0xe4c46d,.75).setDepth(4).setVisible(false);
  const hint=label(s,x,y+40,'E  OPEN',13).setBackgroundColor('#223229').setPadding(5,3).setDepth(12).setVisible(false);
  const tag=label(s,x,y-36,'!  SUPPLY '+String(i+1).padStart(2,'0'),13).setStroke('#19231b',3).setDepth(12);
  const rewardKey='weapon_badge_'+WEAPONS[p.weapon].key;
  const icon=s.textures.exists(rewardKey)?s.add.image(x,y-28,rewardKey).setDisplaySize(46,46).setDepth(15):label(s,x,y-28,WEAPONS[p.weapon].key,32).setDepth(15);
  icon.setVisible(false);
  const glow=s.add.graphics().setDepth(14);
  block(s,x,y+3,52,34);
  const landing=supplyLanding(p);
  const pickupShadow=s.add.ellipse(landing.x,landing.y,42,13,0x15261b,.65).setDepth(7).setVisible(false);
  const pickupTag=label(s,landing.x,landing.y-54,'PICK UP',13).setStroke('#19231b',3).setDepth(12).setVisible(false);
  const box={...p,i,art,ring,hint,tag,icon,glow,landing,pickupShadow,pickupTag,opened:hqOpened.has(i),openedAt:null};
  function paint(){art.clear();const r=(x,y,w,h,c)=>{art.fillStyle(c);art.fillRect(x,y,w,h);};
   if(box.opened){r(-30,-25,60,20,0x30291d);r(-27,-23,54,14,0xa7844d);r(-23,-20,46,8,0x6b5031);r(-30,-8,60,31,0x34271b);r(-27,-5,54,24,0x92703d);r(-24,-5,48,9,0x29251b);r(-24,7,48,3,0xc3a36a);r(-24,15,48,3,0x60452c);}
   else{r(-30,-22,60,45,0x30291d);r(-27,-19,54,39,0xa77c44);r(-23,-15,46,30,0x896435);art.lineStyle(5,0x5c4025);art.lineBetween(-23,-14,23,15);art.lineBetween(23,-14,-23,15);r(-30,-23,60,8,0xc4a16a);r(-28,-17,56,3,0xe0bb79);r(-6,-13,12,11,0xdaba64);r(-3,-11,6,5,0x524127);}
   for(const dx of [-27,23])for(const dy of [16])r(dx,dy,4,4,0xd1ad6e);
   tag.setText(box.opened?'OPENED':'!  SUPPLY '+String(i+1).padStart(2,'0'));tag.setColor(box.opened?'#b0baac':'#ffdf8b');
  }
  box.paint=paint;paint();return box;
 });
 s.hqSupply={boxes,
  nearest(){let best=null,dist=90;for(const b of boxes){if(b.opened)continue;const d=Phaser.Math.Distance.Between(s.player.x,s.player.y,b.x,b.y);if(d<dist){dist=d;best=b;}}return best;},
  open(b,time){
   if(!b||b.opened||hqOpened.has(b.i))return false;
   b.opened=true;b.openedAt=time;hqOpened.add(b.i);b.paint();
   toast.setText('SUPPLY OPENED — walk to the badge to collect').setVisible(true);toastUntil=time+2200;
   // Opening plays only a quiet UI sound, not the weapon pickup voice.
   ArcadeAudio.play('door');return true;
  },
  collect(b,time){
   if(!b.opened||hqCollected.has(b.i)||(b.openedAt!==null&&time-b.openedAt<HQ_PICKUP_FLIGHT))return false;
   if(Phaser.Math.Distance.Between(s.player.x,s.player.y+10,b.landing.x,b.landing.y)>HQ_PICKUP_RADIUS)return false;
   hqCollected.add(b.i);weaponIndex=b.weapon;b.icon.setVisible(false);b.pickupTag.setVisible(false);b.pickupShadow.setVisible(false);b.glow.clear();refresh();
   const w=WEAPONS[b.weapon];toast.setText(`PICKED UP ${w.key} — ${w.name} EQUIPPED`).setVisible(true);toastUntil=time+2800;playSupplyPickup(s,w.key);return true;
  },
  animate(time,active,showHint=active){
   const near=showHint?this.nearest():null;
   for(const b of boxes){
    b.ring.setVisible(b===near);b.hint.setVisible(b===near);b.tag.y=b.y-36+(b.opened?0:Math.round(Math.sin(time/420+b.i)*3));b.glow.clear();
    if(!b.opened||hqCollected.has(b.i)){b.icon.setVisible(false);b.pickupTag.setVisible(false);b.pickupShadow.setVisible(false);continue;}
    const age=b.openedAt===null?HQ_PICKUP_FLIGHT:Math.max(0,time-b.openedAt),u=Math.min(1,age/HQ_PICKUP_FLIGHT),landed=u>=1;
    if(landed&&active&&this.collect(b,time))continue;
    const ix=b.x+(b.landing.x-b.x)*u,groundY=b.y+(b.landing.y-b.y)*u;
    const iy=groundY-24-(landed?Math.sin(time/210+b.i)*4:Math.sin(Math.PI*u)*90+4*(1-u));
    b.icon.setVisible(true).setPosition(ix,iy).setAlpha(1);b.pickupShadow.setVisible(landed);b.pickupTag.setVisible(landed);
    for(let j=0;j<3;j++){b.glow.fillStyle(0xffce55,(.10-j*.025)*( .85+.15*Math.sin(time/180)));b.glow.fillCircle(ix,iy,25+j*11);}
    for(let j=0;j<8;j++){const q=j*Math.PI/4+time/700,rad=landed?27:12+u*32;b.glow.fillStyle(j%2?0xffdd77:0xfff0b4,.8);b.glow.fillRect(ix+Math.cos(q)*rad,iy+Math.sin(q)*rad,3,3);}
   }
   if(time>=toastUntil)toast.setVisible(false);
  }
 };
}

// Step 5.1.7D — lightweight world-space ambient animation, HQ only.
function addHQAmbient(s){
 const light=s.add.graphics().setDepth(3),detail=s.add.graphics().setDepth(6);
 let previous=-Infinity;
 const rect=(g,x,y,w,h,c,a=1)=>{g.fillStyle(c,a);g.fillRect(Math.round(x),Math.round(y),w,h);};
 const circle=(g,x,y,r,c,a=1)=>{g.fillStyle(c,a);g.fillCircle(Math.round(x),Math.round(y),r);};
 const line=(g,x,y,X,Y,c,n=2,a=1)=>{g.lineStyle(n,c,a);g.lineBetween(Math.round(x),Math.round(y),Math.round(X),Math.round(Y));};
 const glow=(x,y,c,p,r=12)=>{for(let j=3;j>=1;j--)circle(light,x,y,r*j/3,c,p*(.08+j*.012));circle(detail,x,y,3,c,.45+.55*p);};
 s.updateAmbient=time=>{
  if(time-previous<33)return;previous=time;const t=time/1000;
  light.clear();detail.clear();
  // Pulse existing door bollards and pavement lamps; locked rooms stay amber.
  ROOMS.forEach((r,i)=>{const sign=r.y<HQ_MID?1:-1,p=.5+.5*Math.sin(t*2.6+i*.83),c=r.locked?0xe9af53:0xa6efb7;
   for(const dx of [-49,49])glow(r.x+dx,r.y+sign*78,c,p,14);
   // Roof-mounted warning beacon, clear of the centre title plate.
   const bx=r.x+130,by=r.y-72,q=(Math.sin(t*5.5+i*1.4)+1)/2;
   rect(detail,bx-5,by-4,10,8,0x26322b);glow(bx,by,r.locked?0xffbd55:0xff7551,q,17);
  });
  for(const x of [170,470,810,1110,1450,1750])for(const y of [432,648])glow(x,y,0xffd88a,.45+.45*Math.sin(t*1.8+x*.009+y*.03),13);
  // Gold/red anniversary flags, pixel stepped silhouettes with waving free edges.
  for(const [x,y,phase,col] of [[212,213,0,0xb85b42],[852,213,1.4,0xb6a15d],[1492,213,2.6,0xb85b42],[1492,753,4,0x6b9b91]]){
   line(detail,x+3,y+28,x+3,y-25,0x17251e,5);line(detail,x,y+27,x,y-26,0xb9bc9d,3);circle(detail,x,y-27,4,0xe6c674);
   for(let j=0;j<10;j++){const dy=Math.round(Math.sin(t*4-j*.48+phase)*3);rect(detail,x+2+j*4,y-23+dy,4,20,col);rect(detail,x+2+j*4,y-23+dy,4,3,0xf1cd85,.8);rect(detail,x+2+j*4,y-6+dy,4,3,0x342d25,.45);if(j>=3&&j<=6)rect(detail,x+2+j*4,y-15+dy,4,4,0xf1d18c);}
  }
  // Radar on garage roof: a rotating sweep, concentric rings and fixed screen.
  const rx=1072,ry=216,a=t*2.0;
  circle(detail,rx,ry,25,0x1b2925);circle(detail,rx,ry,22,0x294537);detail.lineStyle(2,0x839a79);detail.strokeCircle(rx,ry,22);detail.lineStyle(1,0x65886a,.65);detail.strokeCircle(rx,ry,12);
  line(detail,rx-20,ry,rx+20,ry,0x63896c,1,.7);line(detail,rx,ry-20,rx,ry+20,0x63896c,1,.7);
  for(let j=0;j<9;j++){const p=a-j*.12;line(detail,rx,ry,rx+21*Math.cos(p),ry+21*Math.sin(p),0x9aef92,2,(9-j)*.075);}
  circle(detail,rx,ry,3,0xd4e9a9);circle(detail,rx+8,ry-9,2,0xb8ed99,.35+.55*Math.pow(Math.max(0,Math.cos(a+1)),4));
  // Existing helicopter's rotor is drawn here instead of baked into the facility.
  const hx=960,hy=975,spin=t*14;
  detail.fillStyle(0x9ba998,.08);detail.fillCircle(hx,hy,79);
  for(let k=0;k<4;k++){const p=spin+k*Math.PI/2;const ex=hx+79*Math.cos(p),ey=hy+79*Math.sin(p);line(detail,hx,hy,ex,ey,0x25342d,7,.85);line(detail,hx,hy,ex,ey,0xaab7a4,3,.8);line(detail,hx+65*Math.cos(p),hy+65*Math.sin(p),ex,ey,0xe4c670,4,.95);}
  circle(detail,hx,hy,8,0xc3bd93);circle(detail,hx,hy,4,0x4b5c50);
  // Roof vent exhaust: small, translucent pixel puffs, reused Graphics object.
  for(const [x,y,offset] of [[890,208,0],[890,748,1.2],[1530,208,2.3]])for(let j=0;j<5;j++){
   const u=((t*.48+j/5+offset)%1),px=x+u*28+Math.sin(u*8+offset)*5,py=y-u*49,r=3+u*10,alpha=(1-u)*.23;
   rect(detail,px-r,py-r*.55,r*2,r*1.1,0xaab8aa,alpha);rect(detail,px-r*.6,py-r,r*1.2,r*2,0xaab8aa,alpha*.7);
  }
  // Soft rotating guard-post searchlights; decorative only, below the player.
  for(const [x,y,offset] of [[96,260,0],[1824,810,Math.PI]]){
   const a=(x<500?Math.PI/2:-Math.PI/2)+Math.sin(t*.65+offset)*.45,power=.07;
   for(let j=0;j<3;j++){const r=100-j*13,spread=.22-j*.045;light.fillStyle(0xffe1a0,power);light.fillTriangle(x,y,x+Math.cos(a-spread)*r,y+Math.sin(a-spread)*r,x+Math.cos(a+spread)*r,y+Math.sin(a+spread)*r);}
   glow(x+22,y+18,0xffca75,.6+.35*Math.sin(t*3+offset),12);
  }
 };
 s.updateAmbient(0);
}

class Hub extends Phaser.Scene{
 constructor(){super('Hub');}
 preload(){preload.call(this);}
 create(){
  drawHQ(this);
  drawHQFacilities(this);
  for(const r of ROOMS){
   const sign=r.y<HQ_MID?1:-1;r.doorY=r.y+sign*90;r.approachY=r.y+sign*135;
   drawHQBuilding(this,r,sign);
  }
  const r=returnRoom;setupPlayer(this,r?r.x:640,r?r.approachY:HQ_MID);returnRoom=null;
  this.physics.world.setBounds(0,0,HQ_W,HQ_H);
  for(const room of ROOMS)block(this,room.x,room.y,300,180);
  for(const [x,y,w,h] of HQ_PROPS)block(this,x,y,w,h);
  addHQHostage(this);
  addHQSupply(this);
  addHQAmbient(this);
  // Only the outdoor map uses a scrolling camera. The original Room/Arena classes are untouched.
  this.cameras.main.setBounds(0,0,HQ_W,HQ_H);this.cameras.main.startFollow(this.player,true,.14,.14);this.cameras.main.centerOn(this.player.x,this.player.y);
  this.add.rectangle(W/2,27,W,54,0x192720,.95).setScrollFactor(0).setDepth(40);
  label(this,W/2,26,'MISSION HQ  /  ANNIVERSARY BASE',24).setScrollFactor(0).setDepth(41);
  this.add.rectangle(W/2,H-34,W,68,0x192720,.95).setScrollFactor(0).setDepth(40);
  this.prompt=label(this,W/2,H-46,'Explore HQ — HISTORY MUSEUM is open to the east',19).setScrollFactor(0).setDepth(41);
  label(this,W/2,H-17,'WASD / ARROWS: MOVE    SHIFT: RUN    1–4: HERO    E: INTERACT    M: MAP',16,'#ffffff').setScrollFactor(0).setDepth(41);
  addHQMinimap(this);this.cameras.main.fadeIn(180,12,18,16);
 }
 update(time){const hostages=this.hqHostages;const enterPressed=Phaser.Input.Keyboard.JustDown(this.keys.enter);
  this.updateAmbient(time);this.updateMap();hostages.animate(time);const npc=hostages.nearest();this.hqSupply.animate(time,true,!npc);
  move(this);const r=ROOMS.find(r=>Phaser.Math.Distance.Between(this.player.x,this.player.y,r.x,r.approachY)<82);
  if(npc){this.prompt.setText('Press E to rescue the hostage');if(enterPressed)npc.rescue(time);return;}
  const supply=this.hqSupply.nearest();
  if(supply){this.prompt.setText('Press E to open SUPPLY '+String(supply.i+1).padStart(2,'0'));if(enterPressed)this.hqSupply.open(supply,time);return;}
  this.prompt.setText(r?(r.locked?`${r.name} — COMING SOON`:`Press E to enter ${r.name}`):(HQ_RESCUE_STATE.hostages.every(h=>h.rescued&&h.items.length===3&&h.items.every(item=>item.collected))?'All hostages rescued and rewards collected!':HQ_RESCUE_STATE.hostages.every(h=>h.rescued)?'All hostages rescued — collect remaining rewards':`Explore HQ — rescue ${HQ_HOSTAGES.length} hostages and find five supply crates`));
  if(r&&!r.locked&&enterPressed){ArcadeAudio.play('door');this.scene.start(r.id==='arena'?'Arena':r.id==='history'?'Museum':r.id==='media'?'MediaGallery':'Room',{id:r.id});}
 }
}
// Step 5.1.3: personnel gallery, using the original character textures.
function buildHeroGallery(s){
 const profiles=[
  {name:'MARCO ROSSI',role:'FIELD COMMANDER',bio:'A dependable front-line hero and a classic face of Metal Slug.',feature:'Blond hair, white headband and red vest',accent:0xc66a50,ink:'#f2aa91'},
  {name:'TARMA ROVING',role:'VEHICLE SPECIALIST',bio:'A skilled mechanic and Marco’s trusted teammate.',feature:'Brown hair, dark sunglasses and field gear',accent:0xc6a06a,ink:'#e4c592'},
  {name:'ERI KASAMOTO',role:'SPECIAL OPERATIONS',bio:'A resourceful soldier known for her confident, energetic style.',feature:'Green bandana and long blond hair',accent:0x80a86a,ink:'#b6d7a1'},
  {name:'FIO GERMI',role:'INTELLIGENCE OPERATIVE',bio:'A capable team member with a distinctive cap and round glasses.',feature:'Tan cap, round glasses and brown hair',accent:0x77a7bc,ink:'#b2dce8'}
 ];
 s.heroCards=[];
 const g=s.add.graphics();
 // Display lighting rails and a decorative floor guide; no new obstacles.
 g.fillStyle(0x182824);g.fillRect(85,150,1110,207);
 g.lineStyle(2,0x526d62);g.lineBetween(85,146,1195,146);g.lineBetween(85,359,1195,359);
 for(let i=0;i<4;i++){
  const x=640+(i-1.5)*250,p=profiles[i];
  s.add.rectangle(x+5,255,222,204,0x15211e,.85);
  const card=s.add.rectangle(x,250,220,204,0x263632).setStrokeStyle(2,0x89968a).setInteractive({useHandCursor:true});
  s.add.rectangle(x,152,212,5,p.accent);
  s.add.rectangle(x,227,198,128,0x1c2b27).setStrokeStyle(1,0x536d60);
  const light=s.add.rectangle(x,163,90,3,p.accent,.75);
  s.add.ellipse(x,273,122,20,0x101b18).setStrokeStyle(2,p.accent,.6);
  s.add.image(x,224,...texture(HEROES[i],0)).setScale(.96);
  label(s,x-82,176,`0${i+1}`,18,p.ink);
  label(s,x+80,176,'ID',12,'#9cae9f');
  label(s,x,294,p.name,18);
  label(s,x,314,p.role,12,p.ink);
  const status=label(s,x,337,'SELECT',14).setBackgroundColor('#26312a').setPadding(16,4).setInteractive({useHandCursor:true});
  const choose=()=>selectHero(s,i);
  card.on('pointerdown',choose);status.on('pointerdown',choose);
  card.on('pointerover',()=>{if(heroIndex!==i)card.setStrokeStyle(3,p.accent);});
  card.on('pointerout',()=>s.refreshHeroUI());
  s.heroCards.push({card,status,light});
 }
 s.add.rectangle(645,455,1090,136,0x182321);
 s.add.rectangle(640,450,1080,130,0x233330).setStrokeStyle(2,0x84998a);
 const accent=s.add.rectangle(640,387,1076,4,profiles[heroIndex].accent);
 s.add.rectangle(170,450,124,116,0x182724).setStrokeStyle(1,0x647e70);
 const portrait=s.add.image(170,450,...texture(HEROES[heroIndex],0)).setScale(.92).setDepth(20);
 const name=label(s,245,405,'',24).setOrigin(0,.5).setDepth(20);
 const role=label(s,245,432,'',16,'#9cc7a3').setOrigin(0,.5).setDepth(20);
 const bio=label(s,245,459,'',17,'#ffffff').setOrigin(0,.5).setDepth(20);
 const feature=label(s,245,486,'',15,'#d4c9ad').setOrigin(0,.5).setDepth(20);
 label(s,1140,406,'EQUIPPED',15,'#a8d9a5').setOrigin(1,.5).setDepth(20);
 label(s,1140,488,'SAME COMBAT CONTROLS',12,'#b8c9bb').setOrigin(1,.5).setDepth(20);
 s.player.setPosition(640,565);s.player.body.reset(640,565);s.playerName.setPosition(640,619);
 s.refreshHeroUI=()=>{
  s.heroCards.forEach(({card,status,light},i)=>{const active=i===heroIndex;card.setStrokeStyle(active?4:2,active?0xffcf62:0x89968a);card.setFillStyle(active?0x494331:0x263632);light.setAlpha(active?1:.55);status.setText(active?'SELECTED':'SELECT').setBackgroundColor(active?'#705322':'#26312a');});
  const p=profiles[heroIndex];portrait.setTexture(...texture(HEROES[heroIndex],0));accent.setFillStyle(p.accent);name.setText(p.name);role.setText(p.role).setColor(p.ink);bio.setText(p.bio);feature.setText('APPEARANCE: '+p.feature);
 };
 s.refreshHeroUI();
 // Preserve the original personnel-room collision and exit arrangement.
 block(s,640,450,1080,130);for(let i=0;i<4;i++)block(s,640+(i-1.5)*250,250,200,190);
}

class Room extends Phaser.Scene{
 constructor(){super('Room');}
 init(data){this.room=ROOMS.find(r=>r.id===data.id)||ROOMS[0];}
 create(){this.refreshHeroUI=null;const r=this.room;floor(this,0x454b42);if(r.id==='heroes'||r.id==='garage'||r.id==='armoury')decorateHeroes(this);this.add.rectangle(640,55,1200,78,r.id==='heroes'?0x243735:r.color).setStrokeStyle(3,0x9ba69b);this.add.rectangle(640,94,1200,3,0xc7a65e);this.add.rectangle(30,360,40,620,0x29302a);this.add.rectangle(1250,360,40,620,0x29302a);label(this,640,49,r.id==='heroes'?'HEROES  /  PERSONNEL CENTRE':r.name,32);label(this,640,107,r.id==='heroes'?'Press 1–4 or click a character to select your hero':r.id==='garage'?'Press 1–5 or click a vehicle to inspect it':r.id==='armoury'?'Press 1–5 or click a weapon to equip':'Weapon simulator — coming in Step 3.5',17,'#e1e4d7');this.heroCards=[];
 if(r.id==='garage'||r.id==='armoury'||r.id==='heroes'){ /* Gallery built after player setup. */ }else if(r.id==='arena'){this.add.rectangle(640,340,1040,365,0x303a35).setStrokeStyle(3,0xc0ad76);label(this,640,295,'2D WEAPON SIMULATOR',30);label(this,640,345,'Side-view combat will be added in Step 3.5',20,'#ffffff');}else{const n=r.items.length;for(let i=0;i<n;i++){const x=640+(i-(n-1)/2)*(n>4?170:250);if(r.id==='heroes'){this.add.rectangle(x+5,257,212,198,0x17211e);this.add.rectangle(x,250,214,198,0x58645b).setStrokeStyle(2,0x89968a);}const card=this.add.rectangle(x,250,n>4?145:200,190,r.id==='heroes'?0x263632:r.color).setStrokeStyle(2,0xb6b8a0);if(r.id==='heroes'){this.add.ellipse(x,281,118,24,0x101b18).setStrokeStyle(2,0x718677);this.add.image(x,235,...texture(HEROES[i],0)).setScale(.96);label(this,x-76,178,String(i+1),23,'#ffffff').setBackgroundColor('#705322').setPadding(7,3);const status=label(this,x,365,'SELECT',16).setBackgroundColor('#26312a').setPadding(12,5).setInteractive({useHandCursor:true});card.setInteractive({useHandCursor:true});const choose=()=>selectHero(this,i);card.on('pointerdown',choose);status.on('pointerdown',choose);card.on('pointerover',()=>{if(heroIndex!==i)card.setStrokeStyle(3,0xffffff);});card.on('pointerout',()=>this.refreshHeroUI());this.heroCards.push({card,status});}label(this,x,316,r.items[i],n>4?20:17);}}
 this.add.rectangle(640,640,130,45,0x202820).setStrokeStyle(2,0xffbc38).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.leave());label(this,640,640,'EXIT',22);setupPlayer(this,640,525);if(r.id==='garage')buildGarage(this);if(r.id==='armoury')buildArmoury(this);if(r.id==='heroes'){buildHeroGallery(this);
 }block(this,30,360,40,620);block(this,1250,360,40,620);block(this,640,55,1200,78);this.prompt=label(this,640,690,'ESC: RETURN TO HQ',18,'#ffffff').setDepth(25);button(this,1130,110,'RETURN TO HQ',()=>this.leave());this.cameras.main.fadeIn(180,12,18,16);}
 leave(){ArcadeAudio.play('door');returnRoom=this.room;this.scene.start('Hub');}
 update(){move(this);const near=Phaser.Math.Distance.Between(this.player.x,this.player.y,640,620)<80;this.prompt.setText(near?'E: EXIT   |   ESC: RETURN TO HQ':this.room.id==='armoury'?'WASD: MOVE   |   1–5: EQUIP WEAPON   |   ESC: RETURN':this.room.id==='garage'?'WASD: MOVE   |   1–5: INSPECT VEHICLE   |   ESC: RETURN':this.room.id==='heroes'?'WASD / ARROWS: MOVE   |   SHIFT: RUN   |   1–4: SELECT   |   ESC: RETURN':'WASD / ARROWS: MOVE   |   SHIFT: RUN   |   E: EXIT   |   ESC: RETURN');if(Phaser.Input.Keyboard.JustDown(this.keys.exit)||(near&&Phaser.Input.Keyboard.JustDown(this.keys.enter)))this.leave();}
}
const WEAPONS=[
 {key:'H',name:'HEAVY MACHINE GUN',desc:'Rapid streams of golden light bullets.',ms:100},
 {key:'L',name:'LASER GUN',desc:'Thin, changing-colour energy beam.',ms:60},
 {key:'F',name:'FLAME SHOT',desc:'Individual rising fireballs.',ms:520},
 {key:'S',name:'SHOTGUN',desc:'A brief, dense fan of bright particles.',ms:600},
 {key:'R',name:'ROCKET LAUNCHER',desc:'Flying rockets with drifting smoke trails.',ms:450}
];
let weaponIndex=0;
// Weapon switch announcements: reuse the original HQ pickup MP3s in Arena only.
function installArenaWeaponVoice(s){
 let current=null;
 const stop=()=>{const old=current;current=null;if(old){try{old.stop();}catch(e){}try{old.destroy();}catch(e){}}};
 s.stopWeaponVoice=stop;
 s.playWeaponVoice=key=>{
  stop();if(!ArcadeAudio.enabled)return;
  const asset='supply_pickup_'+key;
  try{
   if(s.cache.audio.exists(asset)){
    const voice=s.sound.add(asset,{volume:.9,loop:false});current=voice;
    if(voice.play())return;
    stop();
   }
  }catch(e){stop();}
  ArcadeAudio.play('select');
 };
 s.events.once('shutdown',()=>{stop();s.stopWeaponVoice=null;s.playWeaponVoice=null;});
}
function weaponCards(s,y,arena=false){
 if(arena)installArenaWeaponVoice(s);
 const cards=WEAPONS.map((w,i)=>{
  const x=184+i*228;
  const card=s.add.rectangle(x,y,212,arena?78:160,0x263632).setStrokeStyle(2,0x829589).setInteractive({useHandCursor:true});
  const badgeKey='weapon_badge_'+w.key;
  if(arena && s.textures.exists(badgeKey)){
   // Keep the original card hit area and keyboard selection; badge is decorative.
   s.add.image(x-70,y,badgeKey).setDisplaySize(62,62);
   label(s,x+28,y-20,`${i+1} / ${w.key}`,21);
   const names={H:'HEAVY\nMACHINE GUN',L:'LASER GUN',F:'FLAME SHOT',S:'SHOTGUN',R:'ROCKET\nLAUNCHER'};
   label(s,x+28,y+13,names[w.key]||w.name,15);
  }else if(!arena && s.textures.exists(badgeKey)){
   // ARMOURY: key above, existing weapon badge centered, name below.
   label(s,x,y-57,`${i+1} / ${w.key}`,32);
   s.add.image(x,y+1,badgeKey).setDisplaySize(84,84);
   label(s,x,y+59,w.name,15);
  }else{
   label(s,x,y-(arena?15:42),`${i+1} / ${w.key}`,arena?23:45);
   label(s,x,y+(arena?15:35),w.name,15);
  }
  card.on('pointerdown',()=>s.chooseWeapon(i));card.on('pointerover',()=>{if(weaponIndex!==i)card.setStrokeStyle(3,0xd3bb80);});card.on('pointerout',()=>card.setStrokeStyle(weaponIndex===i?4:2,weaponIndex===i?0xffcf62:0x829589));return card;
 });
 const info=label(s,640,y+(arena?61:120),'',18,'#e3e7dc');
 s.chooseWeapon=i=>{if(weaponIndex!==i){if(arena)s.playWeaponVoice(WEAPONS[i].key);else ArcadeAudio.play('select');}weaponIndex=i;cards.forEach((c,j)=>{c.setFillStyle(j===i?0x494331:0x263632);c.setStrokeStyle(j===i?4:2,j===i?0xffcf62:0x829589);});info.setText(`${WEAPONS[i].name}  |  ${WEAPONS[i].desc}`);};s.chooseWeapon(weaponIndex);
}
function buildArmoury(s){weaponCards(s,250);label(s,640,410,'EQUIPPED FOR COMBAT ARENA  /  UNLIMITED AMMO',20);block(s,640,250,1130,160);s.player.body.reset(640,540);}
// Step 3.6.4: static industrial hangar artwork, behind all actors and FX.
function drawArenaBackdrop(s){
 const g=s.add.graphics();
 const rect=(x,y,w,h,c,a=1)=>{g.fillStyle(c,a);g.fillRect(x,y,w,h);};
 const line=(x1,y1,x2,y2,c,w=1,a=1)=>{g.lineStyle(w,c,a);g.lineBetween(x1,y1,x2,y2);};
 const bolt=(x,y)=>{rect(x,y,4,4,0x101b1c);rect(x,y,2,2,0x758580);};
 // Deep steel wall, recessed bays and ceiling structure.
 rect(32,235,1216,400,0x172322);
 rect(36,239,1208,331,0x253633);
 for(let i=0;i<7;i++){
  const x=42+i*172;
  rect(x,280,164,282,0x172624);
  rect(x+5,285,154,272,0x354540);
  rect(x+9,289,146,264,0x263834);
  rect(x+9,289,146,5,0x52645a);
  rect(x+9,548,146,5,0x142321);
  // Recessed horizontal metal cladding.
  for(let y=310;y<542;y+=46){rect(x+12,y,140,2,0x172824);rect(x+12,y+2,140,1,0x40534a);}
  for(const xx of [x+15,x+145])for(const yy of [297,541])bolt(xx,yy);
  // Muted status lamps above the clear firing lane.
  rect(x+30,298,106,13,0x14221f);rect(x+35,302,96,4,0x4a7969);rect(x+38,302,90,2,0x83a995);
 }
 // Alternating machinery and recessed shutters; no obstacles or collisions.
 for(const x of [90,606,950]){
  rect(x,335,80,163,0x192824);rect(x+4,339,72,155,0x394b42);
  rect(x+9,344,62,144,0x202e29);
  for(let y=350;y<478;y+=12){rect(x+12,y,56,5,0x111e1b);rect(x+12,y+5,56,2,0x48584e);}
  for(const yy of [342,486]){bolt(x+5,yy);bolt(x+70,yy);}
 }
 for(const x of [263,779]){
  rect(x,329,90,203,0x152321);rect(x+5,334,80,193,0x42534a);
  rect(x+11,342,68,178,0x2b3935);
  for(let y=348;y<514;y+=15){rect(x+14,y,62,3,0x172623);rect(x+14,y+3,62,2,0x4c5b50);}
  rect(x+38,413,14,36,0x192b26);rect(x+41,418,8,24,0x6d7866);
 }
 // Structural columns and overhead pipes.
 for(let x=36;x<1244;x+=172){
  rect(x,277,12,290,0x12201f);rect(x+2,280,4,284,0x4c6055);rect(x+9,280,3,284,0x26332f);
  for(let y=318;y<550;y+=72){rect(x-2<36?36:x-2,y,15,9,0x526056);}
 }
 rect(36,273,1208,13,0x121e1d);rect(36,274,1208,4,0x55675e);
 rect(36,283,1208,3,0x394a43);
 for(let x=75;x<1200;x+=145){rect(x,272,9,17,0x718074);rect(x+2,274,4,12,0x3a4841);}
 // Service conduit at the base of the wall.
 rect(36,542,1208,22,0x172623);rect(36,545,1208,6,0x495c50);
 rect(36,546,1208,2,0x6f7b64);rect(36,558,1208,3,0x34443b);
 for(let x=76;x<1220;x+=94){rect(x,542,9,24,0x293933);rect(x+1,543,3,22,0x657464);}
 // Low-profile supply crates in the distant wall plane.
 for(const [x,w,h] of [[65,68,42],[138,58,32],[1060,66,36],[1132,78,52]]){
  const y=565-h;rect(x,y,w,h,0x17231e);rect(x+3,y+3,w-6,h-6,0x535b40);
  rect(x+6,y+6,w-12,h-12,0x3b4835);rect(x+3,y+3,w-6,3,0x83896a);
  rect(x+9,y+4,5,h-8,0x707755);rect(x+w-14,y+4,5,h-8,0x707755);
  rect(x+w/2-6,y+10,12,4,0xa5a481);line(x+12,y+h-8,x+w-12,y+9,0x657153,3);
 }
 // Walkable platform stays at the original y=580 character baseline.
 rect(32,570,1216,65,0x3e4942);rect(32,570,1216,10,0x667368);
 rect(32,570,1216,3,0xb0b7a0);rect(32,578,1216,2,0x242e29);
 for(let x=36;x<1244;x+=64){
  const w=Math.min(60,1244-x);rect(x,583,w,29,0x4b584e);rect(x,583,w,2,0x667469);
  rect(x,610,w,2,0x28372f);bolt(x+4,587);
  for(let xx=x+12;xx<x+w-4;xx+=12)line(xx,600,xx+5,594,0x58675b,2);
 }
 rect(32,615,1216,20,0x1e2e29);rect(32,615,1216,2,0x79856e);
 // Safety stripes on the platform fascia, never in the shooting lane.
 for(const x0 of [36,1148])for(let j=0;j<6;j++){
  const x=x0+j*16;g.fillStyle(0xa48b48);g.fillTriangle(x,619,x+10,619,x,631);g.fillTriangle(x+10,619,x+10,631,x,631);
 }
 rect(240,620,800,11,0x263832);for(let x=260;x<1040;x+=26)rect(x,623,13,4,0x3e5146);
 // Slim HUD strip behind existing AMMO, SOUND and RETURN controls.
 rect(36,239,1208,32,0x192825);rect(36,269,1208,2,0x657768);
 rect(32,235,1216,2,0x859183);rect(32,633,1216,2,0x859183);
 return g;
}

// Step 4.5.4C: free weapon test artwork. The playfield coordinates remain unchanged.
function drawChallengeBackdrop(s){
 if(!s.textures.exists('boss_challenge_hangar'))return drawArenaBackdrop(s);
 // Fit the cropped wall and platform to the existing combat viewport. The
 // platform surface overlaps the fixed actor foot baseline (y=580).
 s.add.image(640,456.5,'boss_challenge_hangar').setDisplaySize(1208,357);
 const g=s.add.graphics();
 g.fillStyle(0x192825,1);g.fillRect(32,235,1216,43);
 g.fillStyle(0x657768,1);g.fillRect(36,269,1208,2);
 g.fillStyle(0x859183,1);g.fillRect(32,235,1216,2);g.fillRect(32,633,1216,2);
 g.fillStyle(0x172322,1);g.fillRect(32,278,4,355);g.fillRect(1244,278,4,355);
 return g;
}

// Step 4.5: simplified original arcade training tank, drawn in a single coordinate system.
function drawTrainingBoss(g,t,stage,hitAge,alpha){
 const offset=hitAge<110?Math.sin(hitAge/13)*4:0;
 const flash=hitAge<65;const c=flash?0xf8f5d9:[0x89956b,0x79845c,0x666e4d,0x535a40][stage];
 const R=(x,y,w,h,color,a=1)=>{g.fillStyle(color,a*alpha);g.fillRect(x+offset,y,w,h);};
 const C=(x,y,r,color,a=1)=>{g.fillStyle(color,a*alpha);g.fillCircle(x+offset,y,r);};
 const L=(x1,y1,x2,y2,color,w=2,a=1)=>{g.lineStyle(w,color,a*alpha);g.lineBetween(x1+offset,y1,x2+offset,y2);};
 g.fillStyle(0x101a15,.55*alpha);g.fillEllipse(1035,577,368,19);
 R(859,527,353,50,0x18221b);R(869,533,333,38,0x363e30);R(880,538,310,28,0x59634e);
 for(let i=0;i<8;i++){const x=889+i*43;C(x,552,17,0x222c23);C(x,552,13,0x79836a);C(x,552,7,0x444d3d);C(x,552,3,0xb1b398);}
 for(let x=866;x<1207;x+=14){R(x,527,9,6,0x899178);R(x,570,9,5,0x727c66);}
 g.fillStyle(0x202b22,alpha);g.fillTriangle(857+offset,527,908+offset,466,908+offset,527);R(904,466,262,63,0x202b22);g.fillTriangle(1163+offset,466,1214+offset,527,1163+offset,527);
 g.fillStyle(c,alpha);g.fillTriangle(865+offset,523,911+offset,472,911+offset,523);R(908,472,254,51,c);g.fillTriangle(1159+offset,472,1205+offset,523,1159+offset,523);
 R(886,518,307,8,0x414a36);R(912,474,242,5,0xb5ba99);R(920,486,100,25,0x434f3b);R(924,489,92,18,c);R(1040,486,109,25,0x434f3b);R(1044,489,101,18,c);
 for(let x=931;x<1146;x+=31)C(x,515,3,0xc1c3a4);
 R(960,410,169,70,0x253127);R(968,405,153,67,c);R(975,411,139,6,0xb6bd9b);R(984,430,128,32,0x687453);R(988,433,120,24,c);R(1030,393,53,13,0x344331);R(1035,394,42,4,0x9ca785);
 R(820,421,160,31,0x202a22);R(825,425,149,23,c);R(828,427,145,4,0xc4c9a7);R(823,422,16,29,0x424d3d);R(824,428,6,17,0x141e18);R(943,419,22,35,0x4b5945);
 R(1102,421,16,14,0x253127);R(1105,424,10,8,stage===3?0xf4552c:0xe8ba5f);
 for(let x=1155;x<1190;x+=9)R(x,496,4,15,0x323d2e);
 if(stage>=1){L(1036,435,1024,449,0x2c3026,4);L(1024,449,1043,459,0x2c3026,4);L(1043,459,1032,475,0x2c3026,4);R(1115,491,16,7,0x383e30);}
 if(stage>=2){L(951,486,966,499,0x2b3025,5);L(966,499,951,513,0x2b3025,5);R(1082,411,23,9,0x363a2b);R(1170,507,18,10,0x34372a);}
 if(stage>=3){R(1005,405,24,9,0x33372b);L(1115,472,1090,492,0x22281f,5);L(1090,492,1112,515,0x22281f,5);R(926,480,18,14,0x35392b);}
}
function drawTrainingBossDamage(g,t,stage,dying){
 if(stage===0)return;
 const points=stage===1?[[1110,407]]:stage===2?[[1110,407],[1159,485]]:[[1020,405],[1110,407],[1159,485],[928,481]];
 points.forEach(([x,y],i)=>{
  for(let j=0;j<5;j++){const q=((t/900+j/5+i*.19)%1);const a=(1-q)*.52;g.fillStyle(stage>=2?0x333c36:0x9ca398,a);g.fillCircle(x+q*24+Math.sin(q*8+i)*7,y-q*58,7+q*15);}
  if(stage>=2){const h=15+Math.sin(t/85+i*2)*6+(dying?12:0);g.fillStyle(0xb43614,.9);g.fillTriangle(x-13,y,x+Math.sin(t/120+i)*8,y-h-12,x+14,y);g.fillStyle(0xff9424);g.fillTriangle(x-9,y,x+4,y-h,x+10,y);g.fillStyle(0xffe67b);g.fillTriangle(x-4,y,x,y-h*.55,x+5,y);}
 });
}
function drawBossBlast(g,x,y,r,a,seed){
 if(a<=0)return;
 const palette=[0xb33214,0xf16b19,0xffb42b,0xffe27a,0xfff8d8];
 for(let i=0;i<24;i++){const angle=i*2.399+seed*.3,dist=r*Math.sqrt(i/24)*.75;g.fillStyle(palette[i%5],a);g.fillCircle(x+Math.cos(angle)*dist,y+Math.sin(angle)*dist,r*(.22+(i%3)*.065));}
}

class Arena extends Phaser.Scene{
 constructor(){super('Arena');}
 init(data){this.challenge=data?.challenge==='normal'||data?.challenge==='hard'?data.challenge:null;}
 create(){
  this.add.rectangle(640,360,1280,720,0x263632);this.add.rectangle(640,55,1200,70,0x182420).setStrokeStyle(2,0x829589);label(this,640,50,this.challenge?'LEVEL CHALLENGE / '+(this.challenge==='hard'?'STAGE 02 — HARD':'STAGE 01 — NORMAL'):'COMBAT ARENA / FREE WEAPON TEST',32);weaponCards(this,145,true);
  if(this.challenge)drawArenaBackdrop(this);else drawChallengeBackdrop(this);this.ammoLabel=label(this,150,257,'AMMO: ∞',22);this.stageStartedAt=null;this.stageFinishedAt=null;this.resultOpened=false;label(this,440,665,'A/D: MOVE   J: JUMP   S: CROUCH   W: AIM UP',20);label(this,440,695,'SPACE: FIRE   1–5: SWITCH   |   ESC: '+(this.challenge?'LEVEL SELECT':'RETURN TO HQ'),17);button(this,1140,257,'RETURN',()=>this.leave());
  challengeButton(this,1090,675,300,62,this.challenge?'LEVEL SELECT':'LEVEL CHALLENGE',this.challenge?'CHOOSE ANOTHER STAGE':'NORMAL / HARD',()=>this.openChallengeSelect());audioButton(this,940,257);this.enemyMode=0;this.enemyEnabled=true;this.enemy=null;this.kills=0;this.enemyNext=0;this.killLabel=label(this,420,257,"KILLS: 000",19);this.enemyToggle=button(this,680,257,"ENEMY: SOLDIER",()=>this.cycleEnemy());
  this.dir=1;this.px=240;this.py=580;this.vy=0;this.pose=-1;this.up=false;this.nextShot=0;this.flashUntil=0;this.shotgunFlashUntil=0;this.shotgunBurst=null;this.particles=[];this.beamUntil=0;this.beamColor=0;this.fireY=0;this.shotSerial=0;this.boss=null;this.playerDownAt=null;this.invulnerableUntil=0;this.deaths=0;this.hardAttack=null;this.hardNext=0;this.hardAttackIndex=0;this.hardFX=this.add.graphics().setDepth(14);this.hardStatus=label(this,345,305,"",17).setDepth(16).setVisible(false);this.hardHint=label(this,345,334,"",16).setDepth(16).setVisible(false);this.bossArt=this.add.graphics().setDepth(9);this.bossFX=this.add.graphics().setDepth(13);this.bossHud=this.add.graphics().setDepth(15);this.bossLabel=label(this,940,300,"",18).setDepth(16).setVisible(false);this.bossReset=button(this,1130,300,"RESET BOSS",()=>{if(this.challenge)this.scene.restart({challenge:this.challenge});else this.resetBoss();}).setVisible(false);this.bossReset.disableInteractive();this.g=this.add.graphics().setDepth(12);this.player=this.add.sprite(this.px,580,'combat_'+HEROES[heroIndex],0).setOrigin(.5,1).setScale(1.45).setDepth(10);this.keys=this.input.keyboard.addKeys('A,D,W,S,J,UP,DOWN,LEFT,RIGHT,SPACE,ONE,TWO,THREE,FOUR,FIVE,ESC');this.input.keyboard.resetKeys();this.cameras.main.fadeIn(180,12,18,16);
  if(HEROES[heroIndex]==='eri'){label(this,1160,30,'ERI V4',14,'#a8e9b5').setDepth(31);console.warn('[ERI V4] Arena entered; pose asset:',this.textures.get('pose_eri').getSourceImage().src);}
  // Step 4.5.3A: keep safe practice available, with live soldier combat on demand.
  this.soldierLive=true;this.soldierAttack=null;this.soldierShots=[];this.soldierNext=0;
  this.mummyLive=true;this.mummyAttack=null;this.mummyPuffs=[];this.mummyNext=0;
  this.dogLive=true;this.dogAttack=null;this.dogPuffs=[];this.dogNext=0;
  this.soldierToggle=button(this,1090,305,'SOLDIER: LIVE',()=>this.toggleSoldierLive());
  this.normalRun=this.challenge==='normal'?{wave:0,defeated:0,plan:[{mode:0,count:3,name:'SOLDIERS'},{mode:1,count:2,name:'MUMMIES'},{mode:2,count:2,name:'MUMMY DOGS'}]}:null;
  this.hardRun=this.challenge==='hard'?{wave:0,defeated:0,spawned:0,next:0,enemies:[],shots:[],plan:[{modes:[0,0,0,0,0],name:'SOLDIERS'},{modes:[0,1,1,0,1],name:'SOLDIERS + MUMMIES'},{modes:[2,1,2,1,2],name:'MUMMIES + DOGS'}]}:null;
  this.syncSoldierMode();
  if(this.challenge){
   if(this.normalRun)this.startNormalWave(0,this.time.now);else this.startHardWave(0,this.time.now);
   this.enemyToggle.setText(this.challenge==='hard'?'STAGE 02: HARD':'STAGE 01: NORMAL').disableInteractive();
   this.enemyToggle.setBackgroundColor('#26312a');
  }
 }
 openChallengeSelect(){ArcadeAudio.play('door');this.scene.start('ChallengeSelect');}
 leave(){if(this.challenge){this.openChallengeSelect();return;}ArcadeAudio.play('door');returnRoom=ROOMS.find(r=>r.id==='arena');this.scene.start('Hub');}
 spawn(x,y,vx,vy,life,kind,r=3){this.particles.push({x,y,vx,vy,life,max:life,kind,r,dir:this.dir,up:this.up,smoke:0,shotId:this.shotSerial});}
 muzzle(){if(this.pose>=0){const offsets={marco:[[42.0,63.0],[41.0,45.0],[31.5,118.0]],tarma:[[43,61.5],[41,45.5],[30.5,121]],eri:[[53.5,64],[57.5,53],[47,112]],fio:[[35,53.5],[37,42.0],[27.0,121]]};const [dx,dy]=offsets[HEROES[heroIndex]][this.pose];return [this.player.x+this.dir*dx*1.45,this.player.y-dy*1.45];}const frame=Number(this.player.frame.name)||0;const offsets={marco:[[36,49],[37,48],[36,48],[36,48]],tarma:[[37,48],[37,49],[37,49],[37,49]],fio:[[34,48],[35,48],[35,48],[35,48]],eri:[[38,57],[38,57],[38,57],[38,57]]};const [dx,dy]=offsets[HEROES[heroIndex]][frame%4];return [this.player.x+this.dir*dx*1.45,this.player.y-dy*1.45];}
 shoot(t){this.shotSerial++;ArcadeAudio.play(WEAPONS[weaponIndex].key);const [x,y]=this.muzzle(),d=this.dir,u=this.up;const emit=(vx,vy,life,kind,r)=>this.spawn(x,y,u?vy*d:vx,u?-Math.abs(vx):vy,life,kind,r);this.flashUntil=t+45;this.nextShot=t+WEAPONS[weaponIndex].ms;
  if(weaponIndex===0)emit(d*950,0,1400,'bullet');
  if(weaponIndex===1){this.beamUntil=t+75;this.beamShotId=this.shotSerial;this.beamColor=(this.beamColor+1)%4;}
  if(weaponIndex===2)emit(d*390,0,850,'fireball',58);
  if(weaponIndex===3){
   this.shotgunFlashUntil=t+125;this.shotgunBurst={x,y,d,up:u};
   for(let i=0;i<155;i++){const speed=520+Math.random()*840;const angle=(Math.random()-.5)*0.48;emit(d*speed*Math.cos(angle),speed*Math.sin(angle),250+Math.random()*135,'pellet',2+Math.random()*3);}
  }
  if(weaponIndex===4)emit(d*570,0,2100,'rocket');
 }
 // Step 3.7.4: soldier, mummy, mummy dog; sprite frames 0–7.
 cycleEnemy(){if(this.challenge)return;this.setEnemyMode((this.enemyMode+1)%6);}
 setEnemyMode(mode){
  const previous=this.enemyMode;
  this.enemyMode=mode;
  this.enemyEnabled=this.enemyMode!==5;
  if(previous===3||previous===4||this.isBossMode()){this.particles=[];this.beamUntil=0;this.flashUntil=0;this.shotgunFlashUntil=0;}
  this.clearHardMode();this.clearSoldierAttack();this.clearMummyAttack();this.clearDogAttack();
  if(this.isBossMode()){this.px=240;this.py=580;this.vy=0;this.dir=1;this.resetBoss();}
  else{this.boss=null;this.bossArt.clear();this.bossFX.clear();this.bossHud.clear();this.bossLabel.setVisible(false);this.bossReset.setVisible(false).disableInteractive();}
  if(this.enemy){this.enemy.sprite.destroy();this.enemy=null;}
  this.enemyNext=0;
  this.enemyToggle.setText(['ENEMY: SOLDIER','ENEMY: MUMMY','ENEMY: MUMMY DOG','BOSS: NORMAL','BOSS: HARD','ENEMY: OFF'][this.enemyMode]);
  this.syncSoldierMode();ArcadeAudio.play('select');
 }

 // Step 4.5.6A: a finite, sequential NORMAL stage, using the original single-enemy engine.
 startNormalWave(index,t){
  const run=this.normalRun;run.wave=index;run.defeated=0;
  const wave=run.plan[index];
  this.particles=[];this.beamUntil=0;this.flashUntil=0;this.shotgunFlashUntil=0;this.shotgunBurst=null;
  this.setEnemyMode(wave?wave.mode:3);
  this.enemyToggle.setText('STAGE 01: NORMAL').disableInteractive();
  this.soldierToggle.setVisible(false).disableInteractive();
  this.bossReset.setText('RESTART').setVisible(true).setInteractive({useHandCursor:true});
  if(wave){this.enemyNext=t+950;this.soldierLive=true;this.mummyLive=true;this.dogLive=true;this.soldierNext=t+1900;this.mummyNext=t+1900;this.dogNext=t+1900;}
  this.updateNormalHud(t);
 }
 advanceNormalWaves(t){
  const run=this.normalRun;if(!run||run.wave>=run.plan.length)return;
  const wave=run.plan[run.wave];
  if(run.defeated>=wave.count&&!this.enemy&&t>=this.enemyNext)this.startNormalWave(run.wave+1,t);
 }

 // Step 4.5.6B: independent concurrent enemies, finite HARD waves.
 startHardWave(index,t){
  const r=this.hardRun;for(const e of r.enemies)e.sprite.destroy();r.enemies=[];r.shots=[];
  r.wave=index;r.defeated=0;r.spawned=0;r.next=t+900;
  this.particles=[];this.beamUntil=0;this.flashUntil=0;this.shotgunFlashUntil=0;this.shotgunBurst=null;
  if(index>=r.plan.length){
   const deaths=this.deaths;this.setEnemyMode(4);this.deaths=deaths;
   this.invulnerableUntil=t+2000;this.hardNext=t+2350;
  }else{this.enemyMode=5;this.enemyEnabled=false;this.boss=null;this.bossArt.clear();this.bossFX.clear();this.hardFX.clear();}
  this.enemyToggle.setText('STAGE 02: HARD').disableInteractive();
  this.soldierToggle.setVisible(false).disableInteractive();
  this.bossReset.setText('RESTART').setVisible(true).setInteractive({useHandCursor:true});
  this.bossLabel.setVisible(true);this.hardStatus.setVisible(true);this.hardHint.setVisible(true);
  if(index<r.plan.length)this.drawHardWaveHud(t,'ENEMIES INCOMING...');
 }
 clearHardWaveAttacks(next){const r=this.hardRun;if(!r)return;r.shots=[];for(const e of r.enemies){e.attack=null;e.next=Math.max(e.next,next);}}
 spawnHardWaveEnemy(t){
  const r=this.hardRun,w=r.plan[r.wave];if(r.spawned>=w.modes.length||r.enemies.length>=3||t<r.next)return;
  const mode=w.modes[r.spawned],dog=mode===2,mummy=mode===1,key=dog?'mummy_dog':mummy?'mummy_enemy':'rebel_soldier';
  if(!this.textures.exists(key)){r.missing=true;return;}
  // Alternate entry sides, but avoid spawning immediately on top of the player or another enemy.
  let options=r.spawned%2?[100,1180]:[1180,100];
  const free=x=>Math.abs(this.px-x)>120&&r.enemies.every(e=>Math.abs(e.sprite.x-x)>95);
  const x=options.find(free);if(x===undefined){r.next=t+150;return;}
  const dir=this.px>=x?1:-1,sprite=this.add.sprite(x,580,key,0).setOrigin(.5,1).setScale(1.30).setDepth(9).setFlipX(dir>0);
  r.enemies.push({sprite,state:'alive',mode,dog,born:t,dir,speed:dog?155:mummy?55:90,walkMs:dog?85:mummy?180:110,next:t+1100,attack:null});
  r.spawned++;r.next=t+750;
 }
 drawHardWaveHud(t,hint){
  const r=this.hardRun,w=r.plan[r.wave],g=this.bossHud;if(!w)return;
  this.hardStatus.setText('WAVE '+(r.wave+1)+' / 3  |  DOWN: '+String(this.deaths).padStart(2,'0')).setVisible(true);
  this.hardHint.setText(hint).setVisible(true);
  this.bossLabel.setText(w.name+'  '+r.defeated+' / '+w.modes.length).setVisible(true);
  g.clear();g.fillStyle(0x14201b,.95);g.fillRect(660,320,540,29);g.lineStyle(2,0xb9a56c);g.strokeRect(660,320,540,29);
  if(r.defeated){g.fillStyle(0xe2a45c);g.fillRect(665,325,530*r.defeated/w.modes.length,19);}
  for(let i=1;i<w.modes.length;i++){g.lineStyle(1,0x17231e,.8);g.lineBetween(665+i*530/w.modes.length,325,665+i*530/w.modes.length,344);}
 }
 animateHardWaveDeath(e,t,dt){
  const p=e.sprite,age=t-e.hitAt,clamp=x=>Phaser.Math.Clamp(x,90,1190);
  if(e.dog){
   if(age<110){p.setFrame(5);p.x=clamp(e.hitX-e.dir*25*(age/110));}
   else if(age<790){const q=(age-110)/680;p.setFrame(6).setOrigin(.5,.656250);p.x=clamp(e.hitX-e.dir*(25+145*q));p.y=580-83.75-Math.abs(Math.sin(q*Math.PI*2))*32;p.setAngle(-e.dir*720*q);}
   else{p.setFrame(7).setOrigin(.5,1).setAngle(0);p.x=clamp(e.hitX-e.dir*170);p.y=580;}
   p.setAlpha(age<1000?1:Math.max(0,1-(age-1000)/250));if(age>=1250){p.destroy();return false;}
  }else{p.setFrame(age<100?5:age<240?6:7);if(age<240)p.x=clamp(p.x-e.dir*65*dt);p.setAlpha(age<480?1:Math.max(0,1-(age-480)/220));if(age>=700){p.destroy();return false;}}
  return true;
 }
 updateHardWaves(t,dt){
  const r=this.hardRun,w=r.plan[r.wave],g=this.hardFX;g.clear();
  r.enemies=r.enemies.filter(e=>e.state==='alive'||this.animateHardWaveDeath(e,t,dt));
  const recovering=this.updatePlayerRecovery(t);const protectedPlayer=recovering||t<this.invulnerableUntil;
  if(r.defeated>=w.modes.length&&!r.enemies.length){
   if(!r.clearAt){r.clearAt=t+900;r.shots=[];}
   if(t>=r.clearAt&&!recovering){r.clearAt=0;this.startHardWave(r.wave+1,t);return;}
   this.drawHardWaveHud(t,recovering?'DOWN! RESPAWN IN '+Math.max(0,Math.ceil((2000-(t-this.playerDownAt))/1000))+'s':'WAVE CLEAR — NEXT INCOMING');return;
  }
  this.spawnHardWaveEnemy(t);
  let hint=protectedPlayer?(recovering?'DOWN! RESPAWN IN '+Math.max(0,Math.ceil((2000-(t-this.playerDownAt))/1000))+'s':'RESPAWN PROTECTION'):'DODGE / JUMP / KEEP MOVING';
  if(protectedPlayer)this.clearHardWaveAttacks(t+500);
  for(const e of r.enemies){
   if(e.state!=='alive')continue;
   const p=e.sprite,dx=this.px-p.x,range=[400,205,125][e.mode];
   if(!e.attack&&Math.abs(dx)>range){
    e.dir=Math.sign(dx);let x=Phaser.Math.Clamp(p.x+e.dir*e.speed*dt,90,1190);
    // Do not pile up enemies approaching from the same side.
    if(r.enemies.some(o=>o!==e&&o.state==='alive'&&Math.abs(o.sprite.x-x)<65&&Math.abs(o.sprite.x-x)<Math.abs(o.sprite.x-p.x)))x=p.x;
    p.x=x;p.setFrame(1+Math.floor((t-e.born)/e.walkMs)%4).setFlipX(e.dir>0);
   }else{if(!e.attack&&Math.abs(dx)>4)e.dir=Math.sign(dx);p.setFrame(0).setFlipX(e.dir>0);}
   if(protectedPlayer)continue;
   if(!e.attack&&Math.abs(dx)<=range+10&&t>=e.next)e.attack={dir:e.dir,fireAt:t+[650,750,500][e.mode],emitted:0};
   const a=e.attack;if(!a)continue;
   const x=p.x+a.dir*[44,43,54][e.mode],y=p.y-[80,102,36][e.mode];
   const color=[0xff9053,0xca9bf1,0xbfe970][e.mode];
   if(t<a.fireAt){const blink=.3+.45*Math.abs(Math.sin(t/70));g.lineStyle(2,color,blink);g.lineBetween(x,y,e.mode===0?(a.dir<0?42:1238):Phaser.Math.Clamp(x+a.dir*(e.mode===1?155:115),35,1245),y);g.fillStyle(color,blink);g.fillCircle(x,y,8);g.fillRect(p.x-3,p.y-(e.dog?105:150),6,18);hint=['WARNING: RIFLE — CROUCH','WARNING: POISON — BACK AWAY','WARNING: LOW GAS — JUMP'][e.mode];continue;}
   const count=[1,5,4][e.mode],step=[0,85,65][e.mode];
   while(a.emitted<count&&t>=a.fireAt+a.emitted*step){const i=a.emitted++;r.shots.push({mode:e.mode,x,y,ox:x,dir:a.dir,born:a.fireAt+i*step,seed:i});if(i===0)ArcadeAudio.play(['H','mummyGas','dogGas'][e.mode]);}
   if(a.emitted>=count){e.attack=null;e.next=t+[1850,2100,1450][e.mode];}
  }
  const remaining=[];
  for(const p of r.shots){
   const age=t-p.born;if(age<0)continue;let hit=false;
   if(p.mode===0){const old=p.x;p.x+=p.dir*510*dt;if(p.x<35||p.x>1245||age>2800)continue;
    if(age<110){g.fillStyle(0xffad35,.8);g.fillTriangle(p.ox,p.y-13,p.ox+p.dir*35,p.y,p.ox,p.y+13);}
    g.fillStyle(0xff6c35,.65);g.fillRoundedRect(p.x-12,p.y-5,24,10,3);g.fillStyle(0xfff0a5);g.fillRect(p.x-6,p.y-2,12,4);
    hit=this.hardPlayerHit(old,p.y,p.x,p.y,8,5);
   }else{
    const dog=p.mode===2,duration=dog?1000:1300;if(age>=duration)continue;
    const q=age/duration,fade=Math.min(1,(1-q)*3),rad=dog?9+30*Math.min(1,q*2.7):12+44*Math.min(1,q*2.3);
    const x=p.x+p.dir*(dog?145*q-32*q*q:170*q-30*q*q),y=p.y+(dog?Math.sin(q*9+p.seed)*3:-17*q+Math.sin(q*8+p.seed)*5);
    const rx=Math.min(rad,x-35,1245-x),ry=dog?Math.min(rad*.48,21):rad*.72;if(rx<=0)continue;
    const palette=dog?[0x5c8e2d,0x83b83b,0xadd85c,0xd5ed91]:[0x70439c,0x9965c2,0xbc88de,0xd6afe9];
    g.fillStyle(dog?0x416a21:0x653d90,.35*fade);g.fillEllipse(x,y,rx*2,ry*2);
    for(let j=0;j<16;j++){const a=j*2.399+p.seed*.9+q*3,d=Math.sqrt((j+.5)/16)*.65,size=Math.max(3,Math.min(rx,ry)*(.23+j%4*.06));g.fillStyle(palette[j%4],fade*(.18+j%3*.08));g.fillEllipse(x+Math.cos(a)*rx*d,y+Math.sin(a)*ry*d,size*2,size*(dog?1.3:1.5));}
    const top=this.py-(this.pose===1?55:116),bottom=this.py-5,nx=Math.max(this.px-25,Math.min(this.px+25,x)),ny=Math.max(top,Math.min(bottom,y));hit=fade>=.25&&((nx-x)/rx)**2+((ny-y)/ry)**2<=1;
   }
   if(hit&&this.knockDown(t)){g.clear();hint='DOWN! RESPAWN IN 2s';break;}
   remaining.push(p);
  }
  if(this.playerDownAt===null)r.shots=remaining;else r.shots=[];
  this.drawHardWaveHud(t,r.missing?'MISSING ENEMY ASSET':hint);
 }
 hardWaveSegment(x0,y0,x1,y1,pad,t){
  let best=null,first=Infinity;
  for(const e of this.hardRun.enemies){if(e.state!=='alive')continue;const p=e.sprite,cx=p.x-e.dir*7;
   let bounds=[[cx-32-pad,cx+32+pad],[p.y-132-pad,p.y-12+pad]];
   if(e.dog){const bb=[[12,65,115,124],[17,66,110,124],[11,65,117,124],[13,65,114,124],[14,67,114,124]], [l,top,r,bottom]=bb[Number(p.frame.name)||0]||bb[0],sx=p.flipX?-1:1,xL=p.x+(l-64)*1.3*sx,xR=p.x+(r-64)*1.3*sx;bounds=[[Math.min(xL,xR)-pad,Math.max(xL,xR)+pad],[p.y+(top-128)*1.3-pad,p.y+(bottom-128)*1.3+pad]];}
   let lo=0,hi=1;for(const [i,start,end] of [[0,x0,x1],[1,y0,y1]]){const d=end-start,[a,b]=bounds[i];if(Math.abs(d)<1e-8){if(start<a||start>b){lo=2;break;}}else{const k1=(a-start)/d,k2=(b-start)/d;lo=Math.max(lo,Math.min(k1,k2));hi=Math.min(hi,Math.max(k1,k2));if(lo>hi)break;}}
   if(lo<=hi&&lo<first){first=lo;best=e;}
  }
  if(!best)return false;
  if(best.dog&&Math.abs(x1-x0)>1e-8)best.dir=-Math.sign(x1-x0);
  best.state='dying';best.attack=null;best.hitAt=t;best.hitX=best.sprite.x;best.sprite.setFrame(5);this.hardRun.defeated++;this.kills++;this.killLabel.setText('KILLS: '+String(this.kills).padStart(3,'0'));return true;
 }

 updateNormalHud(t){
  const run=this.normalRun;if(!run)return;
  this.hardStatus.setVisible(true);this.hardHint.setVisible(true);
  if(run.wave>=run.plan.length){
   this.hardStatus.setText(this.boss?.state==='destroyed'?'STAGE 01 COMPLETE  |  8 / 8':'FINAL BOSS  |  SAFE TRAINING');
   return;
  }
  const wave=run.plan[run.wave],g=this.bossHud;
  this.hardStatus.setText('WAVE '+(run.wave+1)+' / 3  |  SAFE');
  if(!this.enemyEnabled)this.hardHint.setText('MISSING ENEMY ASSET');
  else if(run.defeated>=wave.count)this.hardHint.setText('WAVE CLEAR — NEXT INCOMING');
  else if(!this.enemy)this.hardHint.setText('ENEMY INCOMING...');
  this.bossLabel.setVisible(true).setText(wave.name+'  '+run.defeated+' / '+wave.count);
  g.clear();g.fillStyle(0x14201b,.95);g.fillRect(660,320,540,29);g.lineStyle(2,0xb9a56c);g.strokeRect(660,320,540,29);
  if(run.defeated) {g.fillStyle(0x83be62);g.fillRect(665,325,530*run.defeated/wave.count,19);}
  for(let i=1;i<wave.count;i++){g.lineStyle(1,0x17231e,.8);g.lineBetween(665+i*530/wave.count,325,665+i*530/wave.count,344);}
 }
 updateEnemy(t,dt){
  if(this.hardRun&&this.hardRun.wave<3){this.updateHardWaves(t,dt);return;}
  this.advanceNormalWaves(t);
  if(this.isBossMode()){this.updateBoss(t);if(this.enemyMode===4)this.updateHardMode(t,dt);return;}
  if(!this.enemyEnabled)return;
  if(!this.enemy){if(this.normalRun&&this.normalRun.defeated>=this.normalRun.plan[this.normalRun.wave].count)return;if(t<this.enemyNext)return;
   const mummy=this.enemyMode===1,dog=this.enemyMode===2, key=dog?'mummy_dog':mummy?'mummy_enemy':'rebel_soldier';
   if(!this.textures.exists(key)){this.enemyEnabled=false;this.enemyToggle.setText('ENEMY: MISSING');return;}
   const x=this.px>1000?Math.min(1180,this.px+30):1160;
   const sprite=this.add.sprite(x,580,key,0).setOrigin(.5,1).setScale(1.30).setDepth(9);
   this.enemy={sprite,state:'alive',born:t,dir:-1,dog,speed:dog?155:mummy?55:90,walkMs:dog?85:mummy?180:110};return;
  }
  const e=this.enemy,p=e.sprite;
  if(e.state==='dying'){
   const age=t-e.hitAt;
   if(e.dog){
    // Two complete backward rolls, using the tucked pose and a centered pivot.
    if(age<110){p.setFrame(5);p.x=Phaser.Math.Clamp(e.hitX-e.dir*25*(age/110),90,1190);}
    else if(age<790){const q=(age-110)/680;const bounce=Math.abs(Math.sin(q*Math.PI*2));p.setFrame(6).setOrigin(.5,0.656250);p.x=Phaser.Math.Clamp(e.hitX-e.dir*(25+145*q),90,1190);p.y=580-83.75-bounce*32;p.setAngle(-e.dir*720*q);}
    else{p.setFrame(7).setOrigin(.5,1).setAngle(0);p.x=Phaser.Math.Clamp(e.hitX-e.dir*170,90,1190);p.y=580;}
    p.setAlpha(age<1000?1:Math.max(0,1-(age-1000)/250));
    if(age>=1250){p.destroy();this.enemy=null;this.enemyNext=t+850;}return;
   }
   p.setFrame(age<100?5:age<240?6:7);
   if(age<240)p.x=Phaser.Math.Clamp(p.x-e.dir*65*dt,90,1190);
   p.setAlpha(age<480?1:Math.max(0,1-(age-480)/220));
   if(age>=700){p.destroy();this.enemy=null;this.enemyNext=t+850;}return;
  }
  const dx=this.px-p.x;
  if(this.enemyMode===0&&this.soldierLive&&(this.soldierAttack||Math.abs(dx)<=400)){if(!this.soldierAttack&&Math.abs(dx)>4)e.dir=Math.sign(dx);p.setFrame(0).setFlipX(e.dir>0);return;}
  if(this.enemyMode===1&&this.mummyLive&&(this.mummyAttack||Math.abs(dx)<=205)){
   if(!this.mummyAttack&&Math.abs(dx)>4)e.dir=Math.sign(dx);p.setFrame(0).setFlipX(e.dir>0);return;
  }
  if(this.enemyMode===2&&this.dogLive&&(this.dogAttack||Math.abs(dx)<=125)){
   if(!this.dogAttack&&Math.abs(dx)>4)e.dir=Math.sign(dx);p.setFrame(0).setFlipX(e.dir>0);return;
  }
  if(Math.abs(dx)>(this.enemyMode===2&&this.dogLive?125:145)){e.dir=Math.sign(dx);p.x=Phaser.Math.Clamp(p.x+e.dir*e.speed*dt,90,1190);p.setFrame(1+Math.floor((t-e.born)/e.walkMs)%4).setFlipX(e.dir>0);}
  else{p.setFrame(0);}
 }

 updatePlayerRecovery(t){
  // The downed player cannot move/fire; the boss HP persists through respawn.
  if(this.playerDownAt!==null){
   const age=t-this.playerDownAt,q=Math.min(1,age/340);
   this.player.x=Math.max(95,this.downX-45*q);this.player.y=this.downY+(580-this.downY)*q;
   this.player.setAngle(-90*q).setAlpha(age<1450?1:Math.max(.1,1-(age-1450)/550));
   this.hardHint.setText('DOWN!  RESPAWN IN '+Math.max(0,Math.ceil((2000-age)/1000))+'s');
   if(age>=2000){this.playerDownAt=null;this.px=240;this.py=580;this.dir=1;this.vy=0;this.pose=-1;this.up=false;this.player.setPosition(240,580).setAngle(0).setAlpha(1).clearTint().setFlipX(false);this.invulnerableUntil=t+2000;this.hardNext=t+1100;this.hardAttack=null;this.soldierNext=t+1100;this.mummyNext=t+1100;this.dogNext=t+1100;}
   return true;
  }
  this.player.setAlpha(t<this.invulnerableUntil?(Math.floor(t/95)%2?.38:1):1);
  return false;
 }
 clearSoldierAttack(){this.soldierAttack=null;this.soldierShots=[];this.soldierNext=0;}
 syncSoldierMode(){
  const visible=this.enemyMode>=0&&this.enemyMode<=2;
  this.soldierToggle.setVisible(visible);if(visible)this.soldierToggle.setInteractive({useHandCursor:true});else this.soldierToggle.disableInteractive();
  const mummy=this.enemyMode===1,dog=this.enemyMode===2,live=dog?this.dogLive:mummy?this.mummyLive:this.soldierLive;
  this.soldierToggle.setText((dog?'DOG: ':mummy?'MUMMY: ':'SOLDIER: ')+(live?'LIVE':'SAFE'));
  if(visible){this.hardStatus.setVisible(true);this.hardHint.setVisible(true);this.hardStatus.setText(live?'LIVE TRAINING  |  DOWN: 00':'SAFE TRAINING');this.hardHint.setText(live?(dog?'JUMP OVER LOW GAS':mummy?'KEEP AWAY FROM POISON':'DUCK OR JUMP TO DODGE'):'ENEMY ATTACKS DISABLED');if(dog)this.dogNext=this.time.now+1800;else if(mummy)this.mummyNext=this.time.now+1800;else this.soldierNext=this.time.now+1800;}
 }
 toggleSoldierLive(){
  if(this.challenge)return;
  if(this.enemyMode<0||this.enemyMode>2)return;
  if(this.enemyMode===2)this.dogLive=!this.dogLive;else if(this.enemyMode===1)this.mummyLive=!this.mummyLive;else this.soldierLive=!this.soldierLive;
  this.clearHardMode();this.clearSoldierAttack();this.clearMummyAttack();this.clearDogAttack();this.syncSoldierMode();ArcadeAudio.play('select');
 }
 updateSoldierCombat(t,dt){
  const g=this.hardFX;g.clear();
  if(!this.soldierLive)return;
  this.hardStatus.setText('LIVE TRAINING  |  DOWN: '+String(this.deaths).padStart(2,'0'));
  if(this.updatePlayerRecovery(t))return;
  this.hardHint.setText(t<this.invulnerableUntil?'RESPAWN PROTECTION':'DUCK OR JUMP TO DODGE');
  const e=this.enemy;
  if(this.soldierAttack&&(!e||e.state!=='alive'))this.soldierAttack=null;
  if(!this.soldierAttack&&e?.state==='alive'&&Math.abs(this.px-e.sprite.x)<=440&&t>=this.soldierNext){
   const dir=this.px>=e.sprite.x?1:-1;e.dir=dir;e.sprite.setFlipX(dir>0);
   this.soldierAttack={dir,fireAt:t+650};
  }
  const a=this.soldierAttack;
  if(a&&e?.state==='alive'){
   const x=e.sprite.x+a.dir*44,y=e.sprite.y-80;
   if(t<a.fireAt){
    const blink=.25+.5*Math.abs(Math.sin(t/75));g.lineStyle(2,0xff9053,blink);g.lineBetween(x,y,a.dir<0?42:1238,y);
    g.fillStyle(0xffcc67,blink);g.fillRect(e.sprite.x-3,e.sprite.y-150,6,18);g.fillRect(e.sprite.x-3,e.sprite.y-128,6,6);
    this.hardHint.setText('WARNING: RIFLE SHOT — CROUCH!');
   }else{
    this.soldierShots.push({x,y,dir:a.dir,born:t,ox:x});this.soldierAttack=null;this.soldierNext=t+1850;ArcadeAudio.play('H');
   }
  }
  const remaining=[];
  for(const p of this.soldierShots){
   const age=t-p.born,old=p.x;p.x+=p.dir*510*dt;
   if(age<110){g.fillStyle(0xffad35,.8);g.fillTriangle(p.ox,p.y-13,p.ox+p.dir*35,p.y,p.ox,p.y+13);g.fillStyle(0xfff4b9);g.fillCircle(p.ox,p.y,6);}
   if(p.x<35||p.x>1245||age>2800)continue;
   g.fillStyle(0xff6c35,.65);g.fillRoundedRect(p.x-12,p.y-5,24,10,3);g.fillStyle(0xfff0a5);g.fillRect(p.x-6,p.y-2,12,4);
   const top=this.py-(this.pose===1?55:116),bottom=this.py-5;
   const hit=Math.min(old,p.x)-8<=this.px+25&&Math.max(old,p.x)+8>=this.px-25&&p.y+5>=top&&p.y-5<=bottom;
   if(hit){if(this.knockDown(t)){g.clear();return;}continue;}
   remaining.push(p);
  }
  this.soldierShots=remaining;
 }
 // Step 4.5.3B: bounded, expanding fictional arcade poison clouds.
 clearMummyAttack(){this.mummyAttack=null;this.mummyPuffs=[];this.mummyNext=0;}
 updateMummyCombat(t,dt){
  const g=this.hardFX;g.clear();if(!this.mummyLive)return;
  this.hardStatus.setText('LIVE TRAINING  |  DOWN: '+String(this.deaths).padStart(2,'0'));
  if(this.updatePlayerRecovery(t))return;
  const protectedPlayer=t<this.invulnerableUntil;
  this.hardHint.setText(protectedPlayer?'RESPAWN PROTECTION':'KEEP AWAY FROM POISON');
  const e=this.enemy,alive=e?.state==='alive';
  if(this.mummyAttack&&!alive)this.mummyAttack=null;
  if(!this.mummyAttack&&alive&&Math.abs(this.px-e.sprite.x)<=215&&t>=this.mummyNext){
   const dir=this.px>=e.sprite.x?1:-1;e.dir=dir;e.sprite.setFlipX(dir>0);
   this.mummyAttack={dir,fireAt:t+750,emitted:0};
  }
  const a=this.mummyAttack;
  if(a&&alive){
   const x=e.sprite.x+a.dir*43,y=e.sprite.y-102;
   if(t<a.fireAt){
    const blink=.30+.45*Math.abs(Math.sin(t/70));
    g.fillStyle(0xa965df,blink*.35);g.fillCircle(x,y,15+5*Math.sin(t/90));
    g.lineStyle(2,0xca9bf1,blink);g.lineBetween(x,y,x+a.dir*155,y);
    g.fillStyle(0xdfb1ff,blink);g.fillRect(e.sprite.x-3,e.sprite.y-153,6,18);g.fillRect(e.sprite.x-3,e.sprite.y-130,6,6);
    if(!protectedPlayer)this.hardHint.setText('WARNING: POISON — BACK AWAY!');
   }else{
    // A short burst of five clouds; each grows, drifts, and fades independently.
    while(a.emitted<5&&t>=a.fireAt+a.emitted*85){
     const i=a.emitted++;this.mummyPuffs.push({x,y,dir:a.dir,born:a.fireAt+i*85,seed:i});
     if(i===0)ArcadeAudio.play('mummyGas');
    }
    if(a.emitted===5){this.mummyAttack=null;this.mummyNext=t+2100;}
   }
  }
  const remaining=[];
  for(const p of this.mummyPuffs){
   const age=t-p.born;if(age<0||age>=1300)continue;
   const q=age/1300,fade=Math.min(1,(1-q)*3),r=12+44*Math.min(1,q*2.3);
   // Analytical path, independent of frame rate; the visible core is the hit area.
   const x=p.x+p.dir*(170*q-30*q*q),y=p.y-17*q+Math.sin(q*8+p.seed)*5;
   if(x<35||x>1245)continue;
   const rx=Math.min(r,x-35,1245-x),ry=r*.72;if(rx<=0)continue;
   g.fillStyle(0x653d90,.32*fade);g.fillEllipse(x,y,rx*2,ry*2);
   for(let j=0;j<18;j++){
    const angle=j*2.399+p.seed*.8+q*2,dist=Math.sqrt((j+.5)/18)*.65;
    const cx=x+Math.cos(angle)*rx*dist,cy=y+Math.sin(angle)*ry*dist;
    const size=Math.max(3,Math.min(rx,ry)*(.23+(j%4)*.06));
    g.fillStyle([0x70439c,0x9965c2,0xbc88de,0xd6afe9][j%4],fade*(.16+(j%3)*.08));
    g.fillEllipse(cx,cy,size*2,size*1.5);
   }
   const top=this.py-(this.pose===1?55:116),bottom=this.py-5;
   const nearX=Math.max(this.px-25,Math.min(this.px+25,x)),nearY=Math.max(top,Math.min(bottom,y));
   const hit=((nearX-x)/rx)**2+((nearY-y)/ry)**2<=1;
   if(fade>=.25&&hit&&this.knockDown(t)){g.clear();return;}
   remaining.push(p);
  }
  this.mummyPuffs=remaining;
 }
 // Step 4.5.3C: low fictional arcade gas, aligned to the existing dog sprite's mouth.
 clearDogAttack(){this.dogAttack=null;this.dogPuffs=[];this.dogNext=0;}
 updateDogCombat(t,dt){
  const g=this.hardFX;g.clear();if(!this.dogLive)return;
  this.hardStatus.setText('LIVE TRAINING  |  DOWN: '+String(this.deaths).padStart(2,'0'));
  if(this.updatePlayerRecovery(t))return;
  const protectedPlayer=t<this.invulnerableUntil;
  this.hardHint.setText(protectedPlayer?'RESPAWN PROTECTION':'J: JUMP OVER LOW GAS');
  const e=this.enemy,alive=e?.state==='alive';
  if(this.dogAttack&&!alive)this.dogAttack=null;
  if(!this.dogAttack&&alive&&Math.abs(this.px-e.sprite.x)<=135&&t>=this.dogNext){
   const dir=this.px>=e.sprite.x?1:-1;e.dir=dir;e.sprite.setFlipX(dir>0);
   this.dogAttack={dir,fireAt:t+500,emitted:0};
  }
  const a=this.dogAttack;
  if(a&&alive){
   const x=e.sprite.x+a.dir*54,y=e.sprite.y-36;
   if(t<a.fireAt){
    const blink=.3+.5*Math.abs(Math.sin(t/65));
    g.fillStyle(0xa9d54b,blink*.4);g.fillCircle(x,y,10+3*Math.sin(t/80));
    g.lineStyle(2,0xbfe970,blink);g.lineBetween(x,y,Phaser.Math.Clamp(x+a.dir*115,35,1245),y);
    g.fillStyle(0xd9f48e,blink);g.fillRect(e.sprite.x-3,e.sprite.y-105,6,17);g.fillRect(e.sprite.x-3,e.sprite.y-84,6,6);
    if(!protectedPlayer)this.hardHint.setText('WARNING: LOW GAS — JUMP!');
   }else{
    while(a.emitted<4&&t>=a.fireAt+a.emitted*65){
     const i=a.emitted++;this.dogPuffs.push({x,y,dir:a.dir,born:a.fireAt+i*65,seed:i});
     if(i===0)ArcadeAudio.play('dogGas');
    }
    if(a.emitted===4){this.dogAttack=null;this.dogNext=t+1450;}
   }
  }
  const remaining=[];
  for(const p of this.dogPuffs){
   const age=t-p.born;if(age<0||age>=1000)continue;
   const q=age/1000,fade=Math.min(1,(1-q)*3),r=9+30*Math.min(1,q*2.7);
   const x=p.x+p.dir*(145*q-32*q*q),y=p.y+Math.sin(q*9+p.seed)*3;
   if(x<35||x>1245)continue;
   const rx=Math.min(r,x-35,1245-x),ry=Math.min(r*.48,21);if(rx<=0)continue;
   g.fillStyle(0x416a21,.42*fade);g.fillEllipse(x,y,rx*2,ry*2);
   for(let j=0;j<16;j++){
    const angle=j*2.399+p.seed*.9+q*3,dist=Math.sqrt((j+.5)/16)*.68;
    const cx=x+Math.cos(angle)*rx*dist,cy=y+Math.sin(angle)*ry*dist;
    const size=Math.max(3,Math.min(rx,ry)*(.25+(j%4)*.07));
    g.fillStyle([0x5c8e2d,0x83b83b,0xadd85c,0xd5ed91][j%4],fade*(.19+(j%3)*.1));
    g.fillEllipse(cx,cy,size*2,size*1.3);
   }
   const top=this.py-(this.pose===1?55:116),bottom=this.py-5;
   const nearX=Math.max(this.px-25,Math.min(this.px+25,x)),nearY=Math.max(top,Math.min(bottom,y));
   const hit=((nearX-x)/rx)**2+((nearY-y)/ry)**2<=1;
   if(fade>=.25&&hit&&this.knockDown(t)){g.clear();return;}
   remaining.push(p);
  }
  this.dogPuffs=remaining;
 }
 isBossMode(){return this.enemyMode===3||this.enemyMode===4;}
 clearHardMode(){
  this.playerDownAt=null;this.invulnerableUntil=0;this.deaths=0;this.hardAttack=null;this.hardNext=0;this.hardAttackIndex=0;
  this.hardFX.clear();this.hardStatus.setVisible(false);this.hardHint.setVisible(false);
  this.player.setAngle(0).setAlpha(1).clearTint().setOrigin(.5,1);
 }
 knockDown(t){
  if(this.normalRun)return false; // NORMAL is safe practice even during the three enemy waves.
  const activeWave=this.hardRun&&this.hardRun.wave<3;
  const activeBoss=this.enemyMode===4&&this.boss?.state==='alive';
  const activeSoldier=this.enemyMode===0&&this.soldierLive;
  const activeMummy=this.enemyMode===1&&this.mummyLive;
  const activeDog=this.enemyMode===2&&this.dogLive;
  if((!activeWave&&!activeBoss&&!activeSoldier&&!activeMummy&&!activeDog)||this.playerDownAt!==null||t<this.invulnerableUntil)return false;
  this.deaths++;this.playerDownAt=t;this.downX=this.px;this.downY=this.py;this.vy=0;
  this.particles=[];this.beamUntil=0;this.flashUntil=0;this.shotgunFlashUntil=0;this.hardAttack=null;
  if(activeWave){this.clearHardWaveAttacks(t+3100);}
  if(activeSoldier){this.clearSoldierAttack();this.soldierNext=t+3100;}
  if(activeMummy){this.clearMummyAttack();this.mummyNext=t+3100;}
  if(activeDog){this.clearDogAttack();this.dogNext=t+3100;}
  this.player.setTexture('combat_'+HEROES[heroIndex],0).setTint(0xff9999);
  ArcadeAudio.play('bossBoom');this.cameras.main.shake(130,.004);return true;
 }
 // Advanced arcade attacks, HARD only. All transient state belongs to hardAttack.
 hardPlayerHit(x0,y0,x1,y1,rx,ry){
  const top=this.py-(this.pose===1?55:116),bottom=this.py-5;
  let lo=0,hi=1;
  for(const [u,v,l,r] of [[x0,x1,this.px-25-rx,this.px+25+rx],[y0,y1,top-ry,bottom+ry]]){
   const d=v-u;if(Math.abs(d)<1e-8){if(u<l||u>r)return false;}else{const p=(l-u)/d,q=(r-u)/d;lo=Math.max(lo,Math.min(p,q));hi=Math.min(hi,Math.max(p,q));if(lo>hi)return false;}
  }return true;
 }
 updateHardMode(t,dt){
  const b=this.boss,g=this.hardFX;g.clear();if(!b)return;
  this.hardStatus.setText((this.hardRun?'FINAL BOSS':'LEVEL 2 / HARD')+'  |  DOWN: '+String(this.deaths).padStart(2,'0'));
  if(this.updatePlayerRecovery(t))return;
  if(b.state!=='alive'){this.hardAttack=null;this.hardHint.setText(b.state==='destroyed'?(this.hardRun?'LEVEL 2 CLEAR — 16 / 16!':'LEVEL 2 CLEAR!'):'TARGET DESTROYING...');return;}
  if(t<this.invulnerableUntil){this.hardAttack=null;this.hardNext=Math.max(this.hardNext,this.invulnerableUntil+350);this.hardHint.setText('RESPAWN PROTECTION');return;}
  this.hardHint.setText('J: JUMP   |   S: CROUCH');
  const ratio=b.hp/b.max,phase=ratio<=.25?2:ratio<=.5?1:0;
  const delay=[1150,850,600][phase],finish=()=>{this.hardAttack=null;this.hardNext=t+delay;};
  if(!this.hardAttack&&t>=this.hardNext){
   const kind=['low','high','homing','blast','burst'][this.hardAttackIndex++%5];
   this.hardAttack={kind,phase:'warn',fireAt:t+(kind==='blast'?[1250,1100,950][phase]:[1000,850,750][phase]),x:822,y:kind==='low'?559:490,speed:[470,550,640][phase],shots:[],emitted:0,target:Phaser.Math.Clamp(this.px,130,755)};
  }
  const a=this.hardAttack;if(!a)return;
  const blink=.25+.5*Math.abs(Math.sin(t/75));
  const hints={low:'GROUND SHOT — JUMP!',high:'HIGH SHOT — CROUCH!',homing:'HOMING ORB — KEEP MOVING!',blast:'DANGER ZONE — MOVE AWAY!',burst:'BURST — LOW / HIGH / LOW'};
  this.hardHint.setText((a.phase==='warn'?'WARNING: ':'')+hints[a.kind]);
  if(a.phase==='warn'){
   if(a.kind==='blast'){
    g.fillStyle(0xd83d25,blink*.38);g.fillRect(a.target-85,522,170,58);g.lineStyle(3,0xff6747,blink);g.strokeRect(a.target-85,522,170,58);g.lineBetween(a.target,385,a.target,520);
   }else if(a.kind==='homing'){
    g.lineStyle(2,0xffb54b,blink);g.strokeCircle(this.px,this.py-55,36);g.lineBetween(822,490,this.px,this.py-55);g.fillStyle(0xff9c43,blink);g.fillCircle(822,490,15);
   }else{
    for(const y of (a.kind==='burst'?[559,490]:[a.y])){g.lineStyle(3,0xff6145,blink);g.lineBetween(42,y,822,y);g.fillStyle(0xff9c43,blink);g.fillRect(813,y-10,22,20);}
   }
   if(t>=a.fireAt){a.phase='shot';a.started=t;a.next=t;if(a.kind==='homing'){a.x=822;a.y=455;a.angle=Math.PI;ArcadeAudio.play('R');}if(a.kind==='blast')ArcadeAudio.play('bossBoom');}
   return;
  }
  const age=t-a.started;
  if(a.kind==='blast'){
   const q=Math.min(1,age/650);drawBossBlast(g,a.target,550,35+60*q,1-q,Math.floor(age/50));
   if(age<300&&Math.abs(this.px-a.target)<105&&this.py>500&&this.knockDown(t)){this.hardNext=t+3100;return;}
   if(age>=650)finish();return;
  }
  if(a.kind==='homing'){
   const ox=a.x,oy=a.y;
   if(age<850){const desired=Math.atan2(this.py-55-a.y,this.px-a.x);const diff=Math.atan2(Math.sin(desired-a.angle),Math.cos(desired-a.angle));a.angle+=Math.max(-2.6*dt,Math.min(2.6*dt,diff));}
   const speed=270+phase*45;a.x+=Math.cos(a.angle)*speed*dt;a.y+=Math.sin(a.angle)*speed*dt;
   for(let i=6;i>=1;i--){g.fillStyle(0xff632e,(7-i)*.055);g.fillCircle(a.x-Math.cos(a.angle)*i*8,a.y-Math.sin(a.angle)*i*8,8+i);}
   g.fillStyle(0xff9434,.65);g.fillCircle(a.x,a.y,14);g.fillStyle(0xffe589);g.fillCircle(a.x,a.y,8);g.fillStyle(0xffffff);g.fillCircle(a.x,a.y,3);
   if(this.hardPlayerHit(ox,oy,a.x,a.y,12,12)&&this.knockDown(t)){this.hardNext=t+3100;return;}
   if(age>3400||a.x<35||a.x>1245||a.y<365||a.y>580)finish();return;
  }
  const count=a.kind==='burst'?3:1;
  if(a.emitted<count&&t>=a.next){a.shots.push({x:822,y:a.kind==='burst'?[559,490,559][a.emitted]:a.y});a.emitted++;a.next=t+[520,450,400][phase];ArcadeAudio.play('bossBoom');}
  for(const p of a.shots){const ox=p.x;p.x-=a.speed*dt;g.fillStyle(0xe84c28,.3);g.fillEllipse(p.x+10,p.y,66,27);g.fillStyle(0xff9631);g.fillRoundedRect(p.x-12,p.y-8,32,16,4);g.fillStyle(0xffefb0);g.fillRect(p.x-10,p.y-4,19,8);
   if(this.hardPlayerHit(ox,p.y,p.x,p.y,15,7)&&this.knockDown(t)){this.hardNext=t+3100;return;}
  }
  a.shots=a.shots.filter(p=>p.x>=35);
  if(a.emitted===count&&!a.shots.length)finish();
 }
 resetBoss(){
  if(!this.isBossMode())return;
  const max=this.enemyMode===4?350:200;
  this.clearHardMode();
  if(this.challenge){if(!this.normalRun&&!this.hardRun){this.kills=0;this.killLabel.setText('KILLS: 000');}this.px=240;this.py=580;this.vy=0;this.dir=1;}
  if(this.challenge==='normal'){this.hardStatus.setVisible(true).setText('LEVEL 1 / NORMAL');this.hardHint.setVisible(true).setText('DESTROY THE TARGET');}
  if(this.enemyMode===4){this.px=240;this.py=580;this.vy=0;this.dir=1;this.hardNext=this.time.now+1800;this.hardStatus.setVisible(true);this.hardHint.setVisible(true);}
  this.boss={hp:max,max,state:'alive',hits:new Set(),hitAt:-Infinity,impactX:0,impactY:0,kind:'bullet',boomStep:-1,sparks:[]};
  this.particles=[];this.beamUntil=0;this.flashUntil=0;this.shotgunFlashUntil=0;this.bossLabel.setVisible(true);this.bossReset.setVisible(true).setInteractive({useHandCursor:true});
 }
 bossSegment(x0,y0,x1,y1,pad,t,kind,shotId){
  const b=this.boss;if(!b||b.state!=='alive')return false;
  const damage={bullet:2,laser:3,fireball:15,pellet:20,rocket:25}[kind];if(!damage||!Number.isFinite(shotId))return false;
  // The hull, turret and cannon have separate hit rectangles. Sweep each projectile.
  let first=Infinity;
  for(const [l,r,top,bottom] of [[860,1210,468,578],[972,1128,405,486],[820,984,423,451]]){
   let lo=0,hi=1;for(const [start,end,a,z] of [[x0,x1,l-pad,r+pad],[y0,y1,top-pad,bottom+pad]]){const d=end-start;if(Math.abs(d)<1e-8){if(start<a||start>z){lo=2;break;}}else{const k1=(a-start)/d,k2=(z-start)/d;lo=Math.max(lo,Math.min(k1,k2));hi=Math.min(hi,Math.max(k1,k2));}}
   if(lo<=hi)first=Math.min(first,lo);
  }
  if(!Number.isFinite(first))return false;
  // Visual pellets share one shot ID; beam frames and lingering fireballs also share one.
  if(b.hits.has(shotId))return true;
  b.hits.add(shotId);b.hp=Math.max(0,b.hp-damage);b.hitAt=t;b.impactX=x0+(x1-x0)*first;b.impactY=y0+(y1-y0)*first;b.kind=kind;
  b.sparks.push({t,x:b.impactX,y:b.impactY,kind,damage});if(b.sparks.length>40)b.sparks.shift();
  if(kind==='rocket')ArcadeAudio.play('bossBoom');else ArcadeAudio.play('bossHit');
  if(b.hp===0){b.state='dying';b.deathAt=t;if(this.challenge)this.stageFinishedAt=t;this.kills++;this.killLabel.setText('KILLS: '+String(this.kills).padStart(3,'0'));}
  return true;
 }
 updateBoss(t){
  const b=this.boss;if(!b)return;
  const art=this.bossArt,fx=this.bossFX,hud=this.bossHud;art.clear();fx.clear();hud.clear();
  const ratio=b.hp/b.max,stage=ratio>.75?0:ratio>.5?1:ratio>.25?2:3;
  const age=b.state==='alive'?0:t-b.deathAt;
  if(b.state==='dying'&&age>=1800)b.state='destroyed';
  const alive=b.state==='alive',dying=b.state==='dying';
  if(this.challenge==='normal')this.hardHint.setText(alive?'DESTROY THE TARGET':dying?'TARGET DESTROYING...':'LEVEL 1 CLEAR!');
  this.bossLabel.setText(alive?(this.enemyMode===4?'HARD: ':'NORMAL: ')+b.hp+' / '+b.max:dying?'BOSS DESTROYING...':'BOSS DESTROYED!');
  hud.fillStyle(0x14201b,.95);hud.fillRect(660,320,540,29);hud.lineStyle(2,0xb9a56c);hud.strokeRect(660,320,540,29);
  const barColor=[0x83be62,0xe2c94f,0xf29535,0xe34735][stage];
  hud.fillStyle(barColor,stage===3&&alive?.65+.35*Math.abs(Math.sin(t/100)):1);hud.fillRect(665,325,530*ratio,19);
  for(let i=1;i<4;i++){hud.lineStyle(1,0x17231e,.75);hud.lineBetween(665+i*132.5,325,665+i*132.5,344);}
  if(alive||dying){drawTrainingBoss(art,t,stage,t-b.hitAt,dying?Math.max(0,1-age/1650):1);drawTrainingBossDamage(fx,t,stage,dying);}
  b.sparks=b.sparks.filter(s=>t-s.t<420);
  for(const s of b.sparks){const q=(t-s.t)/420,a=1-q;const rocket=s.kind==='rocket',flame=s.kind==='fireball',laser=s.kind==='laser';
   if(rocket||flame){drawBossBlast(fx,s.x,s.y,(rocket?49:30)*(.3+q*.7),a,Math.floor(q*12));}
   else{fx.fillStyle(laser?0x9cdbff:0xffce55,a*.55);fx.fillCircle(s.x,s.y,(s.kind==='pellet'?28:12)*(1+q));fx.fillStyle(0xffffff,a);fx.fillCircle(s.x,s.y,5*(1-q)+1);}
   for(let j=0;j<9;j++){const angle=j*2.399+s.t*.017,dist=(15+j*3)*q;fx.fillStyle(j%2?0xffc649:0xffffdd,a);fx.fillRect(s.x+Math.cos(angle)*dist,s.y+Math.sin(angle)*dist+18*q*q,3,3);}
  }
  if(dying){
   const step=Math.floor(age/220);if(step!==b.boomStep){b.boomStep=step;ArcadeAudio.play('bossBoom');if(this.cameras.main.shake)this.cameras.main.shake(100,.003);}
   for(let i=0;i<8;i++){const elapsed=age-i*220;if(elapsed>=0&&elapsed<650){const q=elapsed/650;drawBossBlast(fx,890+(i*83)%280,440+(i*47)%100,35+q*65,1-q,i);}}
   for(let i=0;i<28;i++){const q=age/1800,angle=i*2.399;const x=1035+Math.cos(angle)*(20+q*200),y=490+Math.sin(angle)*(20+q*150)+q*q*100;if(y<580){fx.fillStyle(i%2?0x7c8367:0x3d4738,1-q);fx.fillRect(x,y,7+i%6,4+i%4);}}
  }
  // Reuse the existing label; show an unmistakable victory result at the top.
 }
 enemyHit(t){const e=this.enemy;if(!e||e.state!=='alive')return false;e.state='dying';e.hitAt=t;e.hitX=e.sprite.x;e.sprite.setFrame(5);this.kills++;if(this.normalRun&&this.normalRun.wave<3)this.normalRun.defeated++;this.killLabel.setText('KILLS: '+String(this.kills).padStart(3,'0'));return true;}
 enemySegment(x0,y0,x1,y1,pad,t,kind,shotId){if(this.hardRun&&this.hardRun.wave<3)return this.hardWaveSegment(x0,y0,x1,y1,pad,t);if(this.isBossMode())return this.bossSegment(x0,y0,x1,y1,pad,t,kind,shotId);const e=this.enemy;if(!e||e.state!=='alive')return false;
  const p=e.sprite,cx=p.x-e.dir*7;
  const dogBounds=[[12, 65, 115, 124], [17, 66, 110, 124], [11, 65, 117, 124], [13, 65, 114, 124], [14, 67, 114, 124]];
  let bounds=[[cx-32-pad,cx+32+pad],[p.y-132-pad,p.y-12+pad]];
  if(e.dog){const [l,top,r,bottom]=dogBounds[Number(p.frame.name)||0]||dogBounds[0];const sx=p.flipX?-1:1;const xL=p.x+(l-64)*1.3*sx,xR=p.x+(r-64)*1.3*sx;bounds=[[Math.min(xL,xR)-pad,Math.max(xL,xR)+pad],[p.y+(top-128)*1.3-pad,p.y+(bottom-128)*1.3+pad]];}
  // Swept segment versus rectangle: catches fast shots without tunnelling.
  let lo=0,hi=1;for(const [i,start,end] of [[0,x0,x1],[1,y0,y1]]){const d=end-start,[a,b]=bounds[i];if(Math.abs(d)<1e-8){if(start<a||start>b)return false;}else{const k1=(a-start)/d,k2=(b-start)/d;lo=Math.max(lo,Math.min(k1,k2));hi=Math.min(hi,Math.max(k1,k2));if(lo>hi)return false;}}
  if(e.dog && Math.abs(x1-x0)>1e-8)e.dir=-Math.sign(x1-x0);
  return this.enemyHit(t);
 }
 update(t,delta){const k=this.keys;if(Phaser.Input.Keyboard.JustDown(k.ESC)){this.leave();return;}if(this.challenge){if(this.stageStartedAt===null)this.stageStartedAt=t;this.ammoLabel.setText('∞  |  TIME '+missionTime((this.stageFinishedAt??t)-this.stageStartedAt)).setFontSize(18);}[k.ONE,k.TWO,k.THREE,k.FOUR,k.FIVE].forEach((key,i)=>{if(Phaser.Input.Keyboard.JustDown(key))this.chooseWeapon(i);});const dt=Math.min(delta,50)/1000;if(this.playerDownAt===null){const v=Number(k.D.isDown||k.RIGHT.isDown)-Number(k.A.isDown||k.LEFT.isDown);if(v)this.dir=v;const grounded=this.py>=580;const crouch=grounded&&(k.S.isDown||k.DOWN.isDown);if(grounded&&!crouch&&Phaser.Input.Keyboard.JustDown(k.J)){this.vy=-650;ArcadeAudio.play('jump');}this.vy+=1600*dt;this.py=Math.min(580,this.py+this.vy*dt);if(this.py>=580)this.vy=0;this.up=!crouch&&(k.W.isDown||k.UP.isDown);this.pose=this.up?2:crouch?1:this.py<580?0:-1;this.px=Phaser.Math.Clamp(this.px+(crouch?0:v)*250*dt,95,this.isBossMode()?790:1185);this.player.setTexture((this.pose<0?'combat_':'pose_')+HEROES[heroIndex],this.pose<0?(v?Math.floor(t/110)%4:0):this.pose).setFlipX(this.dir<0);if(HEROES[heroIndex]==='eri'){const signature=this.player.texture.key+':'+this.player.frame.name;if(this.eriPoseDiagnostic!==signature){this.eriPoseDiagnostic=signature;console.warn('[ERI V4 POSE]',this.pose===1?'CROUCH':this.pose===2?'AIM UP':this.pose===0?'JUMP':'MOVE/IDLE','texture='+this.player.texture.key,'frame='+this.player.frame.name);}}this.player.x=this.px-(t<this.flashUntil&&!this.up?this.dir*3:0);this.player.y=this.py;}this.updateEnemy(t,dt);if(this.challenge&&this.boss?.state==='destroyed'&&!this.resultOpened){this.resultOpened=true;this.scene.start('ChallengeResult',{challenge:this.challenge,kills:this.kills,deaths:this.deaths,elapsedMs:Math.max(0,(this.stageFinishedAt??t)-this.stageStartedAt),hero:HEROES[heroIndex]});return;}if(!this.hardRun){if(this.enemyMode===0)this.updateSoldierCombat(t,dt);if(this.enemyMode===1)this.updateMummyCombat(t,dt);if(this.enemyMode===2)this.updateDogCombat(t,dt);}this.updateNormalHud(t);if(this.playerDownAt===null&&k.SPACE.isDown&&t>=this.nextShot)this.shoot(t);const g=this.g;g.clear();const [mx,my]=this.muzzle();if(weaponIndex===3&&t<(this.shotgunFlashUntil||0)){
   const a=(this.shotgunFlashUntil-t)/125;
   const {x,y,d,up}=this.shotgunBurst; if(up){g.fillStyle(0xff9728,a*.30);g.fillEllipse(x,y-105,98,225);g.fillStyle(0xffcb42,a*.68);g.fillTriangle(x-17,y,x-43,y-180,x+45,y-145);g.fillTriangle(x+17,y,x+43,y-180,x-45,y-145);g.fillStyle(0xfff4a0,a*.95);g.fillTriangle(x-13,y,x,y-145,x+13,y);g.fillEllipse(x,y-50,38,100);g.fillStyle(0xffffff,Math.min(1,a*1.5));g.fillEllipse(x,y-33,19,65);}else{
   // Local arcade burst: wide golden halo, jagged white core, no full-screen flash.
   g.fillStyle(0xff9728,a*.30);g.fillEllipse(x+d*105,y,225,98);
   g.fillStyle(0xffcb42,a*.68);g.fillTriangle(x,y-17,x+d*180,y-43,x+d*145,y+45);g.fillTriangle(x,y+17,x+d*180,y+43,x+d*145,y-45);
   g.fillStyle(0xfff4a0,a*.95);g.fillTriangle(x,y-13,x+d*145,y,x,y+13);g.fillEllipse(x+d*50,y,100,38);
   g.fillStyle(0xffffff,Math.min(1,a*1.5));g.fillEllipse(x+d*33,y,65,19);}
  }else if(t<this.flashUntil&&weaponIndex!==1&&weaponIndex!==3){g.fillStyle(0xffa329);if(this.up)g.fillTriangle(mx-10,my,mx,my-25,mx+10,my);else g.fillTriangle(mx,my-10,mx+this.dir*25,my,mx,my+10);g.fillStyle(0xfff3bb);if(this.up)g.fillRect(mx-3,my-15,6,15);else g.fillRect(Math.min(mx,mx+this.dir*15),my-3,15,6);}
 if(this.playerDownAt===null&&k.SPACE.isDown&&weaponIndex===1&&t<this.beamUntil){this.enemySegment(mx,my,this.up?mx:(this.dir>0?1245:35),this.up?235:my,2,t,'laser',this.beamShotId);const color=[0x4376ff,0xff4141,0xffdf43,0x52e779][this.beamColor];g.lineStyle(12,color,.15);g.lineBetween(mx,my,this.up?mx:(this.dir>0?1245:35),this.up?235:my);g.lineStyle(7,color,.35);g.lineBetween(mx,my,this.up?mx:(this.dir>0?1245:35),this.up?235:my);g.lineStyle(3,color,1);g.lineBetween(mx,my,this.up?mx:(this.dir>0?1245:35),this.up?235:my);g.lineStyle(1,0xffffff,.8);g.lineBetween(mx,my,this.up?mx:(this.dir>0?1245:35),this.up?235:my);g.fillStyle(color,.35);g.fillCircle(mx,my,12);g.fillStyle(color);g.fillCircle(mx,my,7);}
 const extra=[];for(const p of this.particles){const oldX=p.x,oldY=p.y;p.life-=delta;if(p.kind==='fireball'){const q=1-Math.max(0,p.life/p.max);if(p.up){p.vy=-(390-170*q)-300*q*q;p.vx=0;}else{p.vy=-300*q*q;p.vx=p.dir*(390-170*q);}}p.x+=p.vx*dt;p.y+=p.vy*dt;
 if(p.life>0&&p.kind!=='smoke'&&p.kind!=='flame'){
  const q=1-Math.max(0,p.life/p.max);
  const pad=p.kind==='fireball'?p.r*Math.min(1,.25+q*4)*(q<.55?1:Math.max(.08,1-(q-.55)/.45)):p.kind==='rocket'?20:p.kind==='bullet'?8:p.r;
  if(this.enemySegment(oldX,oldY,p.x,p.y,pad,t,p.kind,p.shotId)&&p.kind!=='fireball'){p.life=0;continue;}
 }
 if(p.life<=0||p.x<32||p.x>1248||p.y<235||p.y>570)continue;const a=p.life/p.max;if(p.kind==='bullet'){g.fillStyle(0xffaa26);g.fillRoundedRect(p.x-(p.up?5:15),p.y-(p.up?15:5),p.up?10:30,p.up?30:10,3);g.fillStyle(0xfff4be);g.fillRect(p.x-(p.up?3:10),p.y-(p.up?10:3),p.up?6:20,p.up?20:6);}else if(p.kind==='fireball'){
 const q=1-a, growth=Math.min(1,.25+q*4), shrink=q<.55?1:Math.max(.08,1-(q-.55)/.45), radius=p.r*growth*shrink;
 const step=Math.floor(q*18); const alpha=Math.min(1,a*4);
 // Coherent pixel cloud: a single moving projectile, not a stream of particles.
 for(let j=0;j<150;j++){
  const u=((j*73+step*17)%151)/151, angle=j*2.399963+step*.12;
  const rr=Math.sqrt(u)*radius*(.82+.18*Math.sin(j*3.1+step));
  const xx=p.x+Math.cos(angle)*rr, yy=p.y+Math.sin(angle)*rr*.88;
  const size=Math.max(3,Math.round(radius*(.13+(j%5)*.035)/3)*3);
  const palette=q<.55?[0x9f1908,0xe33b08,0xff8110,0xffc52b,0xffef81]:[0x701809,0xa62409,0xe3440a,0xff8a15,0xffbd2b];
  const color=palette[(j*7+step)%palette.length];
  g.fillStyle(color,alpha);g.fillRect(Math.round(xx/3)*3,Math.round(yy/3)*3,size,size);
 }
 }else if(p.kind==='pellet'){g.fillStyle(0xffa52c,a*.45);g.fillRect(p.x-p.r,p.y-p.r,p.r*4,p.r*3);g.fillStyle(0xffe78a,Math.min(1,a*1.5));g.fillRect(p.x,p.y,p.r*2.8,p.r*1.5);g.fillStyle(0xffffff,Math.min(1,a*1.7));g.fillRect(p.x,p.y,p.r*1.5,p.r*.8);}else if(p.kind==='rocket'){if(p.up){g.fillStyle(0x515b50);g.fillRect(p.x-7,p.y-16,14,32);g.fillStyle(0xd5d7c3);g.fillRect(p.x-5,p.y-14,10,28);g.fillStyle(0xf4b84a);g.fillTriangle(p.x-7,p.y-16,p.x,p.y-27,p.x+7,p.y-16);g.fillStyle(0xffad35);g.fillTriangle(p.x-4,p.y+16,p.x,p.y+29,p.x+4,p.y+16);p.smoke+=delta;if(p.smoke>24){p.smoke=0;extra.push({x:p.x,y:p.y+14,vx:(Math.random()-.5)*40,vy:20,life:400,max:400,kind:'smoke',r:5,dir:p.dir});}}else{g.fillStyle(0x515b50);g.fillRect(p.x-16,p.y-7,32,14);g.fillStyle(0xd5d7c3);g.fillRect(p.x-14,p.y-5,28,10);g.fillStyle(0xf4b84a);g.fillTriangle(p.x+p.dir*16,p.y-7,p.x+p.dir*27,p.y,p.x+p.dir*16,p.y+7);g.fillStyle(0xffad35);g.fillTriangle(p.x-p.dir*16,p.y-4,p.x-p.dir*29,p.y,p.x-p.dir*16,p.y+4);p.smoke+=delta;if(p.smoke>24){p.smoke=0;extra.push({x:p.x-p.dir*14,y:p.y,vx:-p.dir*20,vy:(Math.random()-.5)*40,life:400,max:400,kind:'smoke',r:5,dir:p.dir});}}}else if(p.kind==='smoke'){const z=p.r+(1-a)*15;g.fillStyle(0x9da9a3,a*.5);g.fillCircle(p.x,p.y,z);g.fillStyle(0xe1e3da,a*.7);g.fillCircle(p.x+p.dir*2,p.y-2,z*.7);}}
 this.particles=this.particles.filter(p=>p.life>0&&p.x>=32&&p.x<=1248&&p.y>=235&&p.y<=570).concat(extra);
 }
}

// Step 4.5.4: separate challenge selection, with the existing Arena combat engine.
function challengeButton(s,x,y,w,h,title,sub,action){
 const bg=s.add.rectangle(x,y,w,h,0x233128).setStrokeStyle(2,0xd9b95d).setDepth(30).setInteractive({useHandCursor:true});
 label(s,x,y-9,title,21,'#ffdb8a').setDepth(31);
 label(s,x,y+14,sub,14,'#d2d8c8').setDepth(31);
 bg.on('pointerover',()=>bg.setFillStyle(0x55472b).setStrokeStyle(3,0xffd36e));
 bg.on('pointerout',()=>bg.setFillStyle(0x233128).setStrokeStyle(2,0xd9b95d));
 bg.on('pointerdown',action);return bg;
}
class ChallengeSelect extends Phaser.Scene{
 constructor(){super('ChallengeSelect');}
 create(){
  floor(this,0x283833);
  this.add.rectangle(640,55,1200,70,0x182420).setStrokeStyle(2,0x829589);
  label(this,640,49,'LEVEL CHALLENGE / MISSION SELECT',34);
  label(this,640,113,'CHOOSE YOUR TRAINING CHALLENGE',21,'#dce1d0');
  const levels=[
   {x:350,mode:'normal',number:'01',name:'NORMAL',tag:'3 WAVES + FINAL BOSS',hp:200,color:0x88b57a,lines:['3 soldiers / 2 mummies / 2 dogs','No player damage','Unlimited ammunition','Defeat all 8 targets to clear']},
   {x:930,mode:'hard',number:'02',name:'HARD',tag:'3 MIXED WAVES + FINAL BOSS',hp:350,color:0xe18a59,lines:['15 enemies / up to 3 at once','Five-pattern boss / 16 total targets','One hit down / automatic respawn','Kills and boss HP persist']}
  ];
  for(const l of levels){
   const bg=this.add.rectangle(l.x,355,520,438,0x1e2c27).setStrokeStyle(2,l.color).setInteractive({useHandCursor:true});
   this.add.rectangle(l.x,157,514,38,l.color);
   label(this,l.x,157,'STAGE '+l.number,20,'#18241e');
   label(this,l.x,218,l.name,46,'#ffdb8a');
   label(this,l.x,259,l.tag,20,'#e0e2cb');
   this.add.rectangle(l.x,306,444,45,0x354438).setStrokeStyle(1,0x819078);
   label(this,l.x,306,'BOSS HP: '+l.hp,24,'#ffdb8a');
   l.lines.forEach((line,i)=>label(this,l.x,360+i*34,line,20,'#d9e0d1'));
   const start=()=>this.startChallenge(l.mode);
   challengeButton(this,l.x,524,400,62,'START STAGE '+l.number,l.mode==='hard'?'LIVE COMBAT':'SAFE TRAINING',start);
   bg.on('pointerover',()=>bg.setStrokeStyle(4,l.color));bg.on('pointerout',()=>bg.setStrokeStyle(2,l.color));bg.on('pointerdown',start);
  }
  challengeButton(this,640,638,340,58,'BACK TO ARENA','FREE WEAPON TEST',()=>this.back());
  label(this,640,695,'1: NORMAL   |   2: HARD   |   ESC: BACK',18,'#e5e3d5');
  this.keys=this.input.keyboard.addKeys('ONE,TWO,ESC');this.input.keyboard.resetKeys();this.cameras.main.fadeIn(180,12,18,16);
 }
 startChallenge(mode){ArcadeAudio.play('select');this.scene.start('Arena',{challenge:mode});}
 back(){ArcadeAudio.play('door');this.scene.start('Arena',{challenge:null});}
 update(){const k=this.keys;if(Phaser.Input.Keyboard.JustDown(k.ESC))this.back();else if(Phaser.Input.Keyboard.JustDown(k.ONE))this.startChallenge('normal');else if(Phaser.Input.Keyboard.JustDown(k.TWO))this.startChallenge('hard');}
}

// Step 4.5.7: pure score calculation; timer stops on the final hit.
function missionTime(ms){const sec=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}
function missionResult(data){
 const hard=data.challenge==='hard',target=hard?16:8;
 const kills=Math.max(0,Math.min(target,Math.floor(Number(data.kills)||0))),deaths=Math.max(0,Math.floor(Number(data.deaths)||0)),elapsedMs=Math.max(0,Number(data.elapsedMs)||0),seconds=Math.ceil(elapsedMs/1000);
 const cleared=kills===target;
 const killScore=Math.max(0,kills-(cleared?1:0))*1000+(cleared?(hard?8000:5000):0);
 const timeBonus=cleared?Math.max(0,(hard?150:90)-seconds)*50:0;
 const penalty=deaths*500,score=Math.max(0,killScore+timeBonus-penalty);
 const rank=!cleared?'—':seconds<=(hard?100:60)&&deaths===0?'S':seconds<=(hard?150:90)&&deaths<=2?'A':seconds<=(hard?240:150)&&deaths<=5?'B':'C';
 return {hard,target,kills,deaths,elapsedMs,killScore,timeBonus,penalty,score,rank,cleared,hero:String(data.hero||'').toUpperCase()};
}
class ChallengeResult extends Phaser.Scene{
 constructor(){super('ChallengeResult');}
 init(data){this.challenge=data.challenge==='hard'?'hard':'normal';this.result=missionResult({...data,challenge:this.challenge});this.leaving=false;}
 create(){
  const r=this.result;
  floor(this,0x283833);
  this.add.rectangle(640,360,1196,662,0x182720).setStrokeStyle(3,0xd9b95d);
  this.add.rectangle(640,94,1150,102,0x344438).setStrokeStyle(1,0x829589);
  label(this,640,79,r.cleared?'MISSION COMPLETE!':'MISSION RESULTS',46,'#ffdb8a');
  label(this,640,121,'STAGE '+(r.hard?'02 — HARD':'01 — NORMAL')+'   |   '+r.hero,20,'#d5e0ce');
  this.add.rectangle(292,358,352,398,0x26372d).setStrokeStyle(2,0xbda76c);
  label(this,292,190,'COMBAT RANK',22,'#d2d8c8');
  const rankColor={S:'#ffdb71',A:'#a9d18e',B:'#a6c7e5',C:'#e6b08e','—':'#d2d8c8'}[r.rank];
  label(this,292,337,r.rank,170,rankColor).setStroke('#101c16',7);
  label(this,292,482,{S:'EXCELLENT',A:'GREAT WORK',B:'GOOD WORK',C:'MISSION CLEARED','—':'INCOMPLETE'}[r.rank],23,rankColor);
  label(this,292,524,'30 YEARS. ONE MORE MISSION.',15,'#d8d1ad');
  const rows=[['CLEAR TIME',missionTime(r.elapsedMs)],['TARGETS DEFEATED',r.kills+' / '+r.target],['TIMES DOWN',String(r.deaths).padStart(2,'0')],['TARGET SCORE',r.killScore.toLocaleString('en-US')],['TIME BONUS','+'+r.timeBonus.toLocaleString('en-US')],['DOWN PENALTY','−'+r.penalty.toLocaleString('en-US')]];
  rows.forEach(([name,value],i)=>{const y=180+i*47;this.add.rectangle(843,y,670,42,i%2?0x24352b:0x2c4033);label(this,530,y,name,20,'#d9e0d1').setOrigin(0,.5);label(this,1156,y,value,23,i===5?'#e6a18a':'#ffdb8a').setOrigin(1,.5);});
  this.add.rectangle(843,515,670,82,0x394a35).setStrokeStyle(2,0xd9b95d);
  label(this,530,515,'TOTAL SCORE',23).setOrigin(0,.5);label(this,1156,515,r.score.toLocaleString('en-US'),42,'#ffdb8a').setOrigin(1,.5);
  challengeButton(this,292,622,352,64,'RETRY STAGE','ENTER / R',()=>this.retry());
  challengeButton(this,648,622,300,64,'LEVEL SELECT','ESC',()=>this.select());
  challengeButton(this,1000,622,340,64,'FREE WEAPON TEST','BACK TO ARENA',()=>this.arena());
  this.keys=this.input.keyboard.addKeys('ENTER,R,ESC');this.input.keyboard.resetKeys();this.cameras.main.fadeIn(220,12,18,16);
 }
 go(scene,data){if(this.leaving)return;this.leaving=true;ArcadeAudio.play('select');this.scene.start(scene,data);}
 retry(){this.go('Arena',{challenge:this.challenge});}
 select(){this.go('ChallengeSelect');}
 arena(){this.go('Arena',{challenge:null});}
 update(){const k=this.keys;if(Phaser.Input.Keyboard.JustDown(k.ESC))this.select();else if(Phaser.Input.Keyboard.JustDown(k.ENTER)||Phaser.Input.Keyboard.JustDown(k.R))this.retry();}
}

// Step 4.2: a self-contained interactive history gallery. Original exhibition
// graphics; factual summaries adapted from SNK's 30th anniversary history.
const HISTORY_SOURCE='https://www.snk-corp.co.jp/us/anniversary/metalslug30th/history/';
const HISTORY=[
 {year:'1996',title:'METAL SLUG',tag:'THE ARCADE ORIGIN',platform:'NEOGEO MVS',mark:'01',color:0x93603c,desc:'The original run-and-gun game established the series’ rescue missions, expressive pixel animation and compact SV-001 tank.'},
 {year:'1998',title:'METAL SLUG 2',tag:'FOUR HEROES',platform:'NEOGEO MVS',mark:'02',color:0x686d40,desc:'Eri and Fio joined Marco and Tarma. New vehicles and mummy transformations expanded the original formula.'},
 {year:'1999',title:'METAL SLUG X',tag:'REFINED ACTION',platform:'NEOGEO MVS',mark:'X',color:0x775c91,desc:'A revised Metal Slug 2 with reworked enemy placements, additional weapons and new challenges.',art:'history_x'},
 {year:'2000',title:'METAL SLUG 3',tag:'BRANCHING ROUTES',platform:'NEOGEO MVS',mark:'03',color:0x447b74,desc:'Branching paths, more vehicles and varied enemies made repeat playthroughs rewarding.'},
 {year:'2002',title:'METAL SLUG 4',tag:'SCORE CHALLENGE',platform:'NEOGEO MVS',mark:'04',color:0x8a574d,desc:'The Metalish Gauge and medal system introduced new ways to pursue high scores.'},
 {year:'2003',title:'METAL SLUG 5',tag:'NEW MACHINES',platform:'NEOGEO MVS',mark:'05',color:0x536f82,desc:'A new enemy faction and the debut of the Slug Gunner brought a fresh setting and vehicle design.'},
 {year:'2006',title:'METAL SLUG 6',tag:'NEW ARCADE ERA',platform:'ATOMISWAVE',mark:'06',color:0x8b7140,desc:'Ralf and Clark joined the roster. Weapon storage and new difficulty and scoring systems changed the gameplay.'},
 {year:'2008',title:'METAL SLUG 7',tag:'HANDHELD ACTION',platform:'NINTENDO DS',mark:'07',color:0x527887,desc:'The main series reached Nintendo DS, with a new campaign and a Combat School featuring training challenges.'},
 {year:'2009',title:'METAL SLUG XX',tag:'PORTABLE LEGACY',platform:'PSP',mark:'XX',color:0x776a89,desc:'A revised handheld entry continued the classic 2D action and expanded the Combat School experience.'},
 {year:'2014',title:'METAL SLUG DEFENSE',tag:'MOBILE STRATEGY',platform:'iOS / ANDROID',mark:'D',color:0x69794a,desc:'The franchise explored mobile strategy while retaining familiar characters, machines and pixel-art presentation.'},
 {year:'2016',title:'METAL SLUG ATTACK',tag:'TACTICAL EXPANSION',platform:'iOS / ANDROID',mark:'A',color:0x8f624a,desc:'A tower-defense spin-off built around team formation, unit development and strategic battles.'},
 {year:'2024',title:'METAL SLUG TACTICS',tag:'A NEW PERSPECTIVE',platform:'PC / CONSOLES',mark:'T',color:0x507779,desc:'A tactical RPG from Leikir Studio and Dotemu reinterpreted the familiar series through turn-based combat.'}
];
function museumBackdrop(s){
 const g=s.add.graphics();g.fillStyle(0x242e2d);g.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=40)for(let x=0;x<W;x+=40){g.fillStyle(((x+y)/40)%2?0x343e3b:0x303b38);g.fillRect(x+1,y+1,38,38);}
 // Brass-edged walkway and wall cases, outside the exhibit cards.
 g.fillStyle(0x414641);g.fillRect(48,250,1184,74);g.fillRect(48,445,1184,72);
 g.lineStyle(2,0x99865a,.7);for(const y of [250,324,445,517])g.lineBetween(48,y,1232,y);
 for(const x of [30,1250]){g.fillStyle(0x192523);g.fillRect(x-18,96,36,580);for(let y=145;y<660;y+=90){g.fillStyle(0x7f7460);g.fillRect(x-10,y,20,36);g.fillStyle(0xffd58c,.65);g.fillRect(x-5,y+4,10,28);}}
 g.fillStyle(0x242f2b);g.fillRect(48,96,1184,30);g.fillRect(48,320,1184,22);
 g.lineStyle(1,0x9b8a5c);g.strokeRect(48,96,1184,30);g.strokeRect(48,320,1184,22);
}
class Museum extends Phaser.Scene{
 constructor(){super('Museum');}
 create(){
  this.modal=null;this.current=-1;this.visited=new Set();this.cards=[];
  museumBackdrop(this);this.add.rectangle(640,48,1200,72,0x25312d).setStrokeStyle(2,0xc8a75e);
  label(this,640,34,'HISTORY MUSEUM  /  30TH ANNIVERSARY',30);
  label(this,640,65,'1996 — 2026  |  A legacy of pixel art and arcade action',17,'#d9d9c6');
  label(this,640,110,'01 — THE CLASSIC ARCADE ERA',16);
  label(this,640,331,'02 — NEW PLATFORMS AND NEW DIRECTIONS',15);
  setupPlayer(this,640,570);
  block(this,30,386,36,580);block(this,1250,386,36,580);block(this,640,48,1200,72);
  for(let i=0;i<HISTORY.length;i++){
   const d=HISTORY[i],x=185+(i%6)*182,y=i<6?185:390;
   this.add.rectangle(x+4,y+4,160,112,0x192320);
   const card=this.add.rectangle(x,y,160,112,0x25332e).setStrokeStyle(2,0x8c9384).setInteractive({useHandCursor:true});
   this.add.rectangle(x,y-29,144,43,d.color).setStrokeStyle(1,0x9d9a78);
   label(this,x-49,y-29,d.mark,24,'#ffda81');label(this,x+25,y-29,d.year,22,'#ffffff');
   label(this,x,y+6,d.title,d.title.length>17?11:14);
   label(this,x,y+25,d.tag,10,'#a9c6b3');
   const status=label(this,x,y+43,'E / CLICK',11,'#dbd7c6');
   card.on('pointerdown',()=>{if(!this.modal)this.open(i);});
   this.cards.push({x,y,card,status});block(this,x,y,160,112);
  }
  // Anniversary monument and two thematic information plaques.
  this.add.rectangle(225,575,278,91,0x202e28).setStrokeStyle(2,0xc1a05a);
  this.add.ellipse(225,562,214,40,0x655738).setStrokeStyle(2,0xe0c479);
  label(this,225,560,'30 YEARS',28);label(this,225,595,'1996 — 2026',15,'#e4d7b5');
  block(this,225,575,278,91);
  const legacy=this.add.rectangle(1055,575,278,91,0x202e28).setStrokeStyle(2,0x938c70).setInteractive({useHandCursor:true});
  label(this,1055,553,'PIXEL ART & ARCADE LEGACY',15);label(this,1055,580,'Hand-drawn animation',13,'#d8e5d8');label(this,1055,600,'Click / E to read more',12,'#b9c6b7');
  legacy.on('pointerdown',()=>{if(!this.modal)this.open(HISTORY.length);});block(this,1055,575,278,91);
  this.add.rectangle(640,640,135,44,0x202820).setStrokeStyle(2,0xffbc38).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.leave());label(this,640,640,'EXIT',22);
  this.count=label(this,150,82,'VIEWED 0 / 12',14,'#9ec6a7');
  button(this,1120,82,'RETURN TO HQ',()=>{if(!this.modal)this.leave();});
  this.prompt=label(this,640,682,'WASD: MOVE   |   E / CLICK: INSPECT   |   ESC: RETURN',17,'#ffffff').setDepth(25);
  this.cameras.main.fadeIn(180,12,18,16);
 }
 nearest(){let idx=-1,min=120;for(let i=0;i<this.cards.length;i++){const c=this.cards[i],d=Phaser.Math.Distance.Between(this.player.x,this.player.y,c.x,c.y);if(d<min){min=d;idx=i;}}const ld=Phaser.Math.Distance.Between(this.player.x,this.player.y,1055,575);if(ld<min)idx=HISTORY.length;return idx;}
 open(i){
  if(this.modal)this.close(false);this.current=i;this.player.body.setVelocity(0,0);this.player.anims.stop();ArcadeAudio.play('select');
  const d=HISTORY[i]||{year:'1996 — 2026',title:'PIXEL ART & ARCADE LEGACY',tag:'30TH ANNIVERSARY',platform:'SERIES DESIGN',mark:'30',color:0x7d693d,desc:'Expressive frame-by-frame animation, readable character silhouettes, vivid effects and short action stages define the classic arcade identity. REBORN celebrates that design through an interactive student exhibition.'};
  if(i<HISTORY.length){this.visited.add(i);this.cards[i].status.setText('VIEWED');this.count.setText(`VIEWED ${this.visited.size} / ${HISTORY.length}`);}
  const items=[];const keep=o=>{items.push(o);return o.setDepth(100+items.length);};
  keep(this.add.rectangle(640,360,W,H,0x101714,.83).setInteractive());
  keep(this.add.rectangle(640,360,920,455,0x23322d).setStrokeStyle(3,0xe1bd67));
  keep(this.add.rectangle(640,160,908,48,0x17241f));
  keep(label(this,640,160,d.title,30));
  keep(label(this,640,204,`${d.year}   |   ${d.platform}`,20,'#b6d2bb'));
  keep(this.add.rectangle(378,345,290,218,0x192623).setStrokeStyle(2,0x8b987e));
  if(d.art&&this.textures.exists(d.art)){
   keep(this.add.image(378,345,d.art).setDisplaySize(260,205));
  }else{
   keep(this.add.rectangle(378,345,264,192,d.color).setStrokeStyle(2,0xd6b873));
   keep(label(this,378,327,d.mark,74,'#ffe1a0'));keep(label(this,378,403,d.year,23,'#f6ead2'));
  }
  keep(label(this,760,258,d.tag,20));
  keep(this.add.text(555,290,d.desc,{fontFamily:'Arial',fontSize:'23px',color:'#f0f1e5',wordWrap:{width:465},lineSpacing:8}));
  keep(label(this,640,470,d.art?'Gameplay reference: student-recorded footage':'Exhibition graphic: original student display plaque',14,'#b3c0af'));
  keep(label(this,640,496,'Historical reference: SNK 30th Anniversary History',15,'#d1c8ae'));
  keep(button(this,340,545,'PREVIOUS',()=>this.open((i+HISTORY.length)%(HISTORY.length+1))));
  keep(button(this,640,545,'CLOSE / ESC',()=>this.close()));
  keep(button(this,940,545,'NEXT',()=>this.open((i+1)%(HISTORY.length+1))));
  this.modal=items;
 }
 close(sound=true){if(!this.modal)return;for(const o of this.modal)o.destroy();this.modal=null;this.current=-1;if(sound)ArcadeAudio.play('select');}
 leave(){this.close(false);ArcadeAudio.play('door');returnRoom=ROOMS.find(r=>r.id==='history');this.scene.start('Hub');}
 update(){
  if(this.modal){this.player.body.setVelocity(0,0);if(Phaser.Input.Keyboard.JustDown(this.keys.exit)||Phaser.Input.Keyboard.JustDown(this.keys.enter))this.close();return;}
  move(this);const near=Phaser.Math.Distance.Between(this.player.x,this.player.y,640,640)<78;const i=this.nearest();
  for(let j=0;j<this.cards.length;j++){const c=this.cards[j];c.card.setStrokeStyle(j===i?3:2,j===i?0xffcf62:0x8c9384);}
  this.prompt.setText(near?'E: EXIT   |   ESC: RETURN TO HQ':i>=0?'E: INSPECT '+(HISTORY[i]?.title||'ARCADE LEGACY')+'   |   ESC: RETURN':'WASD: MOVE   |   E / CLICK: INSPECT   |   ESC: RETURN');
  if(Phaser.Input.Keyboard.JustDown(this.keys.exit)){this.leave();return;}
  if(Phaser.Input.Keyboard.JustDown(this.keys.enter)){if(near)this.leave();else if(i>=0)this.open(i);}
 }
}
// Step 5.1 (first pass): small optional HQ map; no changes to world collision.
function addHQMinimap(s){
 const g=s.add.graphics().setScrollFactor(0).setDepth(42),dot=s.add.circle(0,0,4,0xffcf62).setStrokeStyle(1,0xffffff).setScrollFactor(0).setDepth(44);
 const x=1018,y=68,w=242,h=136,scale=w/HQ_W;
 g.fillStyle(0x14211d,.92);g.fillRect(x-7,y-7,w+14,h+31);g.lineStyle(1,0xb6a368);g.strokeRect(x-7,y-7,w+14,h+31);
 g.fillStyle(0x364b3d);g.fillRect(x,y,w,h);g.fillStyle(0x65726a);g.fillRect(x,y+450*scale,w,180*scale);for(const k of [566,1206])g.fillRect(x+k*scale,y,148*scale,h);
 const tags=[];for(const r of ROOMS){g.fillStyle(r.color);g.fillRect(x+(r.x-150)*scale,y+(r.y-90)*scale,300*scale,180*scale);g.lineStyle(1,r.locked?0x9d9277:0xe5c680);g.strokeRect(x+(r.x-150)*scale,y+(r.y-90)*scale,300*scale,180*scale);tags.push(label(s,x+r.x*scale,y+r.y*scale,r.id==='history'?'HIS':r.id==='media'?'MED':r.id==='heroes'?'HER':r.id==='garage'?'GAR':r.id==='armoury'?'ARM':'ARE',10,'#ffffff').setScrollFactor(0).setDepth(43));}
 const hint=label(s,x+w/2,y+h+12,'HQ MAP   |   M: HIDE / SHOW',11).setScrollFactor(0).setDepth(43);const all=[g,dot,hint,...tags];
 s.mapKey=s.input.keyboard.addKey('M');s.updateMap=()=>{if(Phaser.Input.Keyboard.JustDown(s.mapKey)){const visible=!g.visible;all.forEach(o=>o.setVisible(visible));}dot.setPosition(x+s.player.x*scale,y+s.player.y*scale);};s.updateMap();
}


// Media Gallery — HTML5 player over a dedicated Phaser scene, loaded on demand.
class MediaGallery extends Phaser.Scene{
 constructor(){super('MediaGallery');}
 create(){
  this.leaving=false;
  floor(this,0x202e2d);
  this.add.rectangle(640,45,1200,66,0x253632).setStrokeStyle(2,0xc8a75e);
  label(this,640,34,'MEDIA GALLERY',29);
  label(this,640,66,'30TH ANNIVERSARY  /  PROJECT TRAILER',15,'#d9dfd5');
  this.add.rectangle(640,362,976,544,0x111b1c).setStrokeStyle(3,0xc8a75e);
  this.add.rectangle(640,362,944,512,0x0a1010).setStrokeStyle(2,0x688078);
  for(const x of [130,1150]){
   this.add.rectangle(x,362,38,390,0x293c3a).setStrokeStyle(2,0x526a62);
   for(let y=207;y<=517;y+=62)this.add.rectangle(x,y,18,4,0x9eaa79,.8);
  }
  const status=label(this,640,646,'Loading trailer…',17,'#d9dfd5');
  label(this,640,678,'ONE MORE MISSION',19);
  button(this,1106,45,'RETURN TO HQ',()=>this.leave());
  label(this,1106,678,'ESC: RETURN TO HQ',14,'#c2cfc8');
  // The source project contains arcade effects, but no continuous HQ music.
  // Stop any remaining sound from the previous scene before viewing.
  this.sound.stopAll();
  const video=document.createElement('video');
  this.trailer=video;
  video.controls=true;
  video.playsInline=true;
  video.preload='auto';
  video.muted=!ArcadeAudio.enabled;
  video.setAttribute('aria-label','Metal Slug: Reborn anniversary promotional video');
  Object.assign(video.style,{
   position:'fixed',display:'block',zIndex:'1000',background:'#080d0d',
   objectFit:'contain',imageRendering:'auto',margin:'0',padding:'0',border:'0',
   boxSizing:'border-box'
  });
  const canvas=this.game.canvas;
  const sync=()=>{
   const r=canvas.getBoundingClientRect();
   // Video region is in the same 1280x720 logical coordinates as the scene.
   Object.assign(video.style,{
    left:(r.left+192*r.width/W)+'px',
    top:(r.top+110*r.height/H)+'px',
    width:(896*r.width/W)+'px',
    height:(504*r.height/H)+'px'
   });
  };
  const onKey=e=>{
   if(e.key!=='Escape'||document.fullscreenElement||video.webkitDisplayingFullscreen)return;
   e.preventDefault();this.leave();
  };
  const onVisibility=()=>{if(document.hidden)video.pause();};
  const playingStatus=()=>status.setText(video.muted?'Now playing — use the speaker control to unmute':'Now playing');
  video.addEventListener('playing',playingStatus);
  video.addEventListener('volumechange',()=>{if(!video.paused&&!video.ended)playingStatus();});
  video.addEventListener('pause',()=>{if(!video.ended)status.setText('Paused — press play to resume');});
  video.addEventListener('ended',()=>status.setText('Trailer complete — replay or return to HQ'));
  video.addEventListener('error',()=>status.setText('Video unavailable — check assets/video/anniversary_trailer_web.mp4'));
  document.body.appendChild(video);
  video.src='assets/video/anniversary_trailer_web.mp4';
  // Try audible playback first. If autoplay policy blocks it, try muted playback.
  const tryAutoplay=async()=>{
   try{
    await video.play();
   }catch(error){
    if(this.leaving||this.trailer!==video)return;
    if(error.name==='NotAllowedError'&&!video.muted){
     video.muted=true;
     try{await video.play();return;}catch(retryError){
      if(this.leaving||this.trailer!==video)return;
     }
    }
    if(!video.error)status.setText('Press play to watch the trailer');
   }
  };
  sync();this.scale.on('resize',sync);
  window.addEventListener('resize',sync);
  window.addEventListener('scroll',sync,true);
  window.addEventListener('keydown',onKey);
  document.addEventListener('visibilitychange',onVisibility);
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(sync):null;
  if(observer)observer.observe(canvas);
  this.events.once('shutdown',()=>{
   this.scale.off('resize',sync);
   window.removeEventListener('resize',sync);
   window.removeEventListener('scroll',sync,true);
   window.removeEventListener('keydown',onKey);
   document.removeEventListener('visibilitychange',onVisibility);
   if(observer)observer.disconnect();
   video.pause();video.removeAttribute('src');video.load();video.remove();
   this.trailer=null;
  });
  tryAutoplay();
 }
 leave(){
  if(this.leaving)return;
  this.leaving=true;
  if(this.trailer)this.trailer.pause();
  ArcadeAudio.play('door');
  returnRoom=ROOMS.find(r=>r.id==='media');
  this.scene.start('Hub');
 }
}

new Phaser.Game({type:Phaser.AUTO,parent:'game-container',width:W,height:H,backgroundColor:'#344438',pixelArt:true,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{gravity:{x:0,y:0},debug:false}},scene:[Hub,Room,Arena,Museum,ChallengeSelect,ChallengeResult,MediaGallery]});
