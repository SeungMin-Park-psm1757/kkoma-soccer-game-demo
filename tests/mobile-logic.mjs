import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import vm from 'node:vm';

const listeners={canvas:{},document:{},screen:{}};
const element=()=>{
  const classes=new Set(),attributes=new Map();
  return {classList:{add(...names){names.forEach(name=>classes.add(name));},remove(...names){names.forEach(name=>classes.delete(name));},toggle(name,force){if(force===undefined)force=!classes.has(name);force?classes.add(name):classes.delete(name);return force;},contains(name){return classes.has(name);}},
    attributes,addEventListener(){},setAttribute(name,value){attributes.set(name,value);},innerHTML:'',textContent:''};
};
const drawImages=[];
const audioInstances=[];
function createScratchCanvas(){
  let sourceImage=null;
  const scratchContext={drawImage(image){sourceImage=image;},getImageData(){
    const data=new Uint8ClampedArray(128*136*4),mask=sourceImage?.src?.includes('national-kit-mask-v1.png');
    for(let offset=0;offset<data.length;offset+=4){data[offset]=mask?255:217;data[offset+1]=mask?255:40;data[offset+2]=mask?255:54;data[offset+3]=255;}
    return {data};
  },putImageData(){}};
  return {width:0,height:0,dataset:{},getContext:()=>scratchContext};
}
let nextTimerId=0;
const pendingTimers=new Map();
function advanceTimer(delay){
  const entry=[...pendingTimers].find(([,timer])=>timer.delay===delay);
  assert.ok(entry,`ending timer ${delay}ms is scheduled`);
  pendingTimers.delete(entry[0]);entry[1].callback();
}
class AudioStub{
  constructor(){this.src='';this.loop=false;this.volume=1;this.preload='';this.paused=true;this.currentTime=0;audioInstances.push(this);}
  play(){this.paused=false;return Promise.resolve();}
  pause(){this.paused=true;}
}
let forcedRandom=null,simulationSeed=null;
const vmMath=Object.create(Math);vmMath.random=()=>{
  if(forcedRandom!==null)return forcedRandom;
  if(simulationSeed!==null){simulationSeed=(Math.imul(simulationSeed,1664525)+1013904223)>>>0;return simulationSeed/4294967296;}
  return Math.random();
};
const ctx=new Proxy({setTransform(){},drawImage(...args){drawImages.push(args);}},
  {get(target,key){return key in target?target[key]:()=>{};}});
const canvas={...element(),getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:390,height:844}),
  setPointerCapture(){},addEventListener(type,fn){listeners.canvas[type]=fn;}};
const screen={...element(),addEventListener(type,fn){listeners.screen[type]=fn;}};
const backButton={...element(),addEventListener(type,fn){if(type==='click')listeners.back=fn;}};
const elements=new Map([['#pitch',canvas],['#screen',screen],['#back-button',backButton]]);
const document={hidden:false,querySelector(selector){if(!elements.has(selector))elements.set(selector,element());return elements.get(selector);},
  addEventListener(type,fn){listeners.document[type]=fn;},createElement(name){return name==='canvas'?createScratchCanvas():element();}};
const storage=new Map([['kkoma-cup-round','2'],['kkoma-muted','false']]);
const spriteManifest=JSON.parse(readFileSync(new URL('../assets/players/manifest.json',import.meta.url),'utf8'));
class ImageStub{constructor(){this.complete=true;this.naturalWidth=128;this.src='';}}
const context={document,window:{},Image:ImageStub,Audio:AudioStub,Math:vmMath,devicePixelRatio:1,ResizeObserver:class{observe(){}},
  localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},
  requestAnimationFrame(){},setTimeout(callback,delay){const id=++nextTimerId;pendingTimers.set(id,{callback,delay});return id;},clearTimeout(id){pendingTimers.delete(id);},advanceTimer,fetch:async()=>({json:async()=>spriteManifest})};
vm.runInNewContext(readFileSync(new URL('../ending-content.js',import.meta.url),'utf8'),context,{filename:'ending-content.js'});
const source=readFileSync(new URL('../game.js',import.meta.url),'utf8').replace(/\}\)\(\);\s*$/,
  'globalThis.testApi={countries,matchKits,colorDistance,project,isOffsidePosition,inPenaltyArea,beginOffsideFreeKick,beginGoalKick,updateRestart,beginPenaltyKick,shootPenaltyKick,kick,startMatch,beginShootout,advanceShootout,finishShootoutKick,chooseShootoutDive,shootoutIsOver,aiTuning,AI_MODES,startTutorialExercise,enterTutorialDestination,resetPositions,resetTutorialScene,updateMatch,drawPlayer,teamSprite,colorizeUniformPixels,teamArtCacheSize:()=>uniformSpriteCache.size,playerSprites,tryManualTackle,updateHud,showHome,showTutorial,showTeams,pauseGame,finishMatch,scoreGoal,showEnding,cupComparisons,readCupJourney,playMusic,musicTracks,musicState:()=>({mode:musicMode,src:musicAudio?.src,paused:musicAudio?.paused,loop:musicAudio?.loop}),advanceTimer,game:()=>game,pointer:()=>pointer,playersInPlay,appScreen:()=>appScreen,tutorialSession:()=>tutorialSession,screen,tutorialOverlay:document.querySelector("#tutorial-overlay"),tackleButton:document.querySelector("#tackle-button"),dragHint:document.querySelector("#drag-hint"),directionHint:document.querySelector("#attack-direction"),setCamera:y=>{cameraY=y},setCupRound:value=>{cupRound=value},setCountry:value=>{selectedCountry=value}};})();');
vm.runInNewContext(source,context,{filename:'game.js'});
const t=context.testApi;

assert.equal(typeof t.playMusic,'function','music playback is wired into the game');
assert.ok(existsSync(new URL('../assets/ui/home-player-v1.webp',import.meta.url)),'generated home key visual exists');
t.showHome();assert.match(t.screen.innerHTML,/data-home-mascot[^>]*assets\/ui\/home-player-v1\.webp/,'home screen uses the generated character key visual');
// Reproduction: the old tutorial only showed cards and could not launch focused practice.
t.showTutorial();
for(const step of ['move','pass','shot','tackle'])assert.match(t.screen.innerHTML,new RegExp(`data-action="tutorial-step"[^>]*data-step="${step}"`),`${step} practice is selectable`);
assert.match(t.screen.innerHTML,/data-action="tutorial-all"/,'tutorial offers a guided full sequence');
for(const track of [...t.musicTracks.menu,...t.musicTracks.match])assert.ok(existsSync(new URL(`../${track}`,import.meta.url)),`music asset exists: ${track}`);
for(const [mode,tracks] of Object.entries(t.musicTracks)){
  for(let i=0;i<tracks.length;i++){
    forcedRandom=(i+.2)/tracks.length;t.playMusic(mode,true);
    assert.equal(t.musicState().src,tracks[i],`${mode} playlist randomly selects track ${i+1}`);
    assert.equal(t.musicState().mode,mode);
    assert.equal(t.musicState().loop,true,'background music loops');
    assert.equal(t.musicState().paused,false,'selected music starts');
  }
}
forcedRandom=null;
t.startMatch();assert.equal(t.musicState().mode,'match','starting a match switches to match music');
const matchTrack=t.musicState().src;
t.pauseGame();assert.equal(t.musicState().paused,true,'pause stops background music');
listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'resume'}}:null}});
assert.equal(t.musicState().src,matchTrack,'resume keeps the selected match track');
assert.equal(t.musicState().paused,false,'resume restarts background music');
t.pauseGame();
listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'mute'}}:null}});
assert.equal(storage.get('kkoma-muted'),'true','mute setting is persisted');
assert.equal(t.musicState().paused,true,'mute stops background music');
t.playMusic('match');assert.equal(t.musicState().paused,true,'muted music cannot start');
listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'mute'}}:null}});
listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'resume'}}:null}});
assert.equal(t.musicState().paused,false,'unmute and resume restore background music');

assert.equal(t.countries.length,48);
for(const country of t.countries){
  const values=Object.values(country.rating);
  assert.equal(values.length,3,country.name);
  assert.ok(values.every(value=>value>=.94&&value<=1.06),country.name);
  assert.ok(values.reduce((a,b)=>a+b,0)>=2.98&&values.reduce((a,b)=>a+b,0)<=3.06,country.name);
  for(const key of ['primary','secondary','shorts','socks','trim','gkPrimary']){
    assert.match(country.kit[key],/^#[0-9a-f]{6}$/i,`${country.name} ${key}`);
    assert.match(country.awayKit[key],/^#[0-9a-f]{6}$/i,`${country.name} away ${key}`);
  }
}
for(const home of t.countries)for(const away of t.countries){
  if(home===away)continue;
  const kits=t.matchKits(home,away);
  assert.ok(t.colorDistance(kits[0].primary,kits[1].primary)>=100,`${home.name} / ${away.name} clash`);
}

let stamp=1000,id=1;
function setup(x,y,mateX,mateY,attackDir=-1){
  t.startMatch();const game=t.game(),p=game.players[6],mate=game.players[9];
  game.attackDir=attackDir;game.period=attackDir===-1?1:2;
  for(const player of game.players){player.x=player.side===0?32:-32;player.y=player.side===0?96:(attackDir===-1?15:90);player.homeX=player.x;player.homeY=player.y;}
  p.x=x;p.y=y;mate.x=mateX;mate.y=mateY;
  game.ball.owner=p;game.ball.x=x;game.ball.y=y;game.ball.vx=game.ball.vy=0;
  t.setCamera(y);return {game,p,mate};
}
function event(x,y,time){return {pointerId:id,clientX:x,clientY:y,timeStamp:time,preventDefault(){}};}
function clickAction(action){listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action}}:null}});}
function drag(p,dx,dy,duration){
  const start=t.project(p.x,p.y),begin=stamp;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+dx,start.y+dy,begin+duration));
  const preview=t.game().aim;
  assert.equal(preview.startScreenX,start.x);
  assert.equal(preview.startScreenY,start.y);
  assert.equal(preview.rawScreenX,start.x+dx);
  assert.equal(preview.rawScreenY,start.y+dy);
  listeners.canvas.pointerup(event(start.x+dx,start.y+dy,begin+duration+1));
  stamp+=1000;id++;return preview;
}
function toward(p,mate,pixels){
  const a=t.project(p.x,p.y),b=t.project(mate.x,mate.y),length=Math.hypot(b.x-a.x,b.y-a.y);
  return [(b.x-a.x)*pixels/length,(b.y-a.y)*pixels/length];
}
function advance(seconds){for(let n=0;n<seconds*60;n++)t.updateMatch(1/60);}

for(let n=0;n<20;n++){
  const {game,p,mate}=setup(0,55,5+(n%3),50-(n%2));
  const [dx,dy]=toward(p,mate,25+n%5),preview=drag(p,dx,dy,75);
  assert.equal(preview.kind,'pass',`short pass ${n}`);
  assert.equal(preview.target,mate,`short target ${n}`);
  assert.equal(game.ball.lastKicker,p);
  advance(.7);assert.equal(game.ball.owner,mate,`short receive ${n}`);
}
for(let n=0;n<20;n++){
  const {game,p,mate}=setup(-10,62,9+(n%3),48-(n%3));
  const [dx,dy]=toward(p,mate,48+n%8),preview=drag(p,dx,dy,95);
  assert.equal(preview.kind,'pass',`diagonal pass ${n}`);
  assert.equal(preview.target,mate,`diagonal target ${n}`);
  advance(1.4);assert.equal(game.ball.owner,mate,`diagonal receive ${n}`);
}
for(let n=0;n<20;n++){
  const {game,p,mate}=setup(20,68,-16-(n%3),41-(n%3));
  const [dx,dy]=toward(p,mate,90+n%8),preview=drag(p,dx,dy,130);
  assert.equal(preview.kind,'pass',`long pass ${n}`);
  assert.equal(preview.target,mate,`long target ${n}`);
  advance(2.4);assert.equal(game.ball.owner,mate,`long receive ${n}`);
}
for(const [period,dir,y,swipe] of [[1,-1,18,-105],[2,1,87,105]])for(let n=0;n<20;n++){
  const {game,p}=setup((n%5-2)*.7,y,25,50,dir),before=game.score[0];
  const preview=drag(p,(n%5-2)*2,swipe,100);
  assert.equal(preview.kind,'shot',`${period} shot ${n}`);
  assert.equal(preview.toY,dir===-1?0:105);
  advance(1);assert.equal(game.score[0],before+1,`${period} goal ${n}`);
}

{
  const {game,p,mate}=setup(0,55,6,49);let [dx,dy]=toward(p,mate,30);
  drag(p,dx,dy,65);game.ball.owner=mate;
  const next=game.players[10];next.x=-8;next.y=42;
  [dx,dy]=toward(mate,next,32);
  assert.equal(drag(mate,dx,dy,65).kind,'pass','pass immediately after pass');
}
{
  const {game,p}=setup(0,80,20,50),start=t.project(p.x,p.y),begin=stamp,startY=p.y;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x,start.y-95,begin+80));
  for(let n=0;n<120;n++)t.updateMatch(1/60);
  assert.ok(p.y<startY-15,'held upward drag keeps moving beyond the old fixed target limit');
  assert.equal(game.ball.owner,p,'held dribble keeps possession before release');
  listeners.canvas.pointercancel(event(start.x,start.y-95,begin+2080));
  id++;stamp+=3000;
}
{
  const {game,p}=setup(0,55,20,50);
  for(const player of game.players)if(player!==p)player.speed=0;
  const start=t.project(p.x,p.y),begin=stamp;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+65,start.y,begin+80));
  for(let n=0;n<300;n++)t.updateMatch(1/60);
  assert.ok(p.x>20,'a held drag keeps moving past the original 14-unit target');
  assert.ok(p.x<=33,'held drag stays inside the right field boundary');
  assert.equal(game.ball.owner,p,'long held drag keeps the ball');
  listeners.canvas.pointermove(event(start.x-65,start.y,begin+5080));
  for(let n=0;n<60;n++)t.updateMatch(1/60);
  assert.ok(p.x<25,'player can immediately reverse direction after reaching the edge');
  listeners.canvas.pointercancel(event(start.x-65,start.y,begin+6080));
  id++;stamp+=7000;
}
{
  const {game,p}=setup(0,55,20,50),start=t.project(p.x,p.y);
  listeners.canvas.pointerdown(event(start.x,start.y,stamp));
  listeners.canvas.pointermove(event(start.x+35,start.y-15,stamp+50));
  p.manualUntil=game.elapsed+4;p.tackleUntil=game.elapsed+4;p.kickUntil=game.elapsed+4;
  t.resetPositions(1);
  assert.equal(t.pointer(),null,'kickoff resets the active pointer');
  assert.equal(game.aim,null,'kickoff resets the aim guide');
  for(const player of game.players){
    assert.equal(player.manualUntil,0,'kickoff clears manual movement');
    assert.equal(player.tackleUntil,0,'kickoff clears tackle pressure');
    assert.equal(player.kickUntil,0,'kickoff clears stale kick animation');
  }
  assert.equal(game.ball.owner.side,1,'kickoff still assigns the requested side possession');
  id++;stamp+=1000;
}
{
  const {game,p}=setup(0,55,20,50),start=t.project(p.x,p.y);
  for(const player of game.players)if(player!==p)player.speed=0;
  listeners.canvas.pointerdown(event(start.x,start.y,stamp));
  listeners.canvas.pointermove(event(start.x,start.y-1000,stamp+50));
  for(let n=0;n<360;n++)t.updateMatch(1/60);
  assert.ok(p.y>=1&&p.y<=104,'held drag clamps the player inside the full pitch');
  listeners.canvas.pointermove(event(start.x,start.y,stamp+6050));
  for(let n=0;n<60;n++)t.updateMatch(1/60);
  assert.ok(p.y>1,'player can move away from the goal line');
  listeners.canvas.pointercancel(event(start.x,start.y,stamp+7050));
  id++;stamp+=8000;
}
{
  const {game,p,mate}=setup(0,55,10,50),start=t.project(p.x,p.y),target=t.project(mate.x,mate.y),begin=stamp;
  const dx=target.x-start.x,dy=target.y-start.y,length=Math.hypot(dx,dy),scale=70/length;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+dx*scale,start.y+dy*scale,begin+80));
  for(let n=0;n<72;n++)t.updateMatch(1/60);
  const preview=game.aim;
  assert.equal(preview.kind,'pass','held drag previews release pass even after a long hold');
  assert.ok(Math.abs(preview.x-p.x)<.01,'pass guide stays anchored to the moving player while finger is held still');
  listeners.canvas.pointerup(event(start.x+dx*scale,start.y+dy*scale,begin+1280));
  assert.equal(game.ball.lastKicker,p,'releasing a held drag performs the pass');
  id++;stamp+=2000;
}
{
  const {game,p,mate}=setup(0,55,8,50),start=t.project(p.x,p.y),target=t.project(mate.x,mate.y),begin=stamp;
  for(const player of game.players)if(player!==p&&player!==mate)player.speed=0;
  const dx=target.x-start.x,dy=target.y-start.y;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(target.x,target.y,begin+180));
  assert.equal(game.aim.kind,'pass','finger over a teammate shows pass');
  assert.equal(game.aim.target,mate,'the finger position selects its teammate');
  listeners.canvas.pointerup(event(target.x,target.y,begin+181));
  assert.equal(game.ball.lastKicker,p,'release kicks to the teammate shown by the guide');
  assert.equal(game.ball.vx*dx+game.ball.vy*dy>0,true,'the pass travels toward the displayed teammate');
  id++;stamp+=1000;
}
{
  const {game,p}=setup(0,55,20,50),start=t.project(p.x,p.y),begin=stamp;
  for(const player of game.players)if(player!==p)player.speed=0;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+27,start.y,begin+3000));
  listeners.canvas.pointerup(event(start.x+27,start.y,begin+3001));
  assert.equal(game.ball.lastKicker,p,'a slow held gesture still passes on release');
  id++;stamp+=1000;
}
{
  const {game,p}=setup(0,55,20,50),start=t.project(p.x,p.y),begin=stamp;
  for(const player of game.players)if(player!==p)player.speed=0;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x,start.y-100,begin+100));
  assert.equal(game.aim.kind,'pass','pointing at goal from far away previews a pass');
  listeners.canvas.pointercancel(event(start.x,start.y-100,begin+110));
  id++;stamp+=1000;
}
{
  const {p,mate,game}=setup(0,55,6,49);game.players[17].x=5;game.players[17].y=57;
  const before=Math.hypot(game.players[17].x-p.x,game.players[17].y-p.y);
  game.nextTackleAt=1;t.updateMatch(.1);
  assert.ok(Math.hypot(game.players[17].x-p.x,game.players[17].y-p.y)<before,'opponent approaches');
  const [dx,dy]=toward(p,mate,30);
  assert.equal(drag(p,dx,dy,65).kind,'pass','pass under pressure');
}
{
  const {game,p,mate}=setup(0,18,20,16),s=t.project(p.x,p.y),begin=stamp;
  listeners.canvas.pointerdown(event(s.x,s.y,begin));
  listeners.canvas.pointermove(event(s.x,s.y-105,begin+80));
  assert.equal(game.aim.kind,'shot','shot guide appears during drag');
  assert.equal(game.aim.toY,0,'shot guide reaches goal');
  listeners.canvas.pointermove(event(s.x+85,s.y-12,begin+110));
  assert.equal(game.aim.kind,'pass','guide changes from shot to pass');
  assert.equal(game.aim.target,mate,'pass ring follows selected teammate');
  listeners.canvas.pointermove(event(s.x,s.y-105,begin+140));
  assert.equal(game.aim.kind,'shot','guide changes back to shot');
  listeners.canvas.pointercancel(event(s.x,s.y-105,begin+145));
}
{
  const {p}=setup(0,55,6,49);const s=t.project(p.x,p.y);
  listeners.canvas.pointerdown(event(3,s.y,stamp));
  listeners.canvas.pointermove(event(28,s.y-20,stamp+60));
  assert.equal(t.game().aim.startScreenX,3,'edge start');
  listeners.canvas.pointercancel(event(28,s.y-20,stamp+65));
  assert.equal(t.game().ball.owner,p,'pointercancel does not kick');
  id++;stamp+=1000;
  listeners.canvas.pointerdown(event(s.x,s.y,stamp));
  listeners.canvas.lostpointercapture({pointerId:id});
  listeners.canvas.pointerup(event(s.x+80,s.y-80,stamp+70));
  assert.equal(t.game().ball.owner,p,'lostpointercapture does not kick');
  document.hidden=true;listeners.document.visibilitychange();
  assert.equal(t.game().paused,true,'hidden tab pauses game');
  document.hidden=false;
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'resume'}}:null}});
  assert.equal(t.game().paused,false,'resume after tab switch');
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6];
  for(const player of game.players.filter(player=>player.side===0)){player.x=-28;player.y=90;}
  defender.x=0;defender.y=55;carrier.x=2.5;carrier.y=55;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;
  assert.equal(t.tryManualTackle(),true,'manual tackle succeeds in kid-friendly radius');
  assert.equal(game.ball.owner,defender,'manual tackle gives possession to nearest home defender');
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6];
  for(const player of game.players.filter(player=>player.side===0)){player.x=-28;player.y=90;}
  defender.x=0;defender.y=55;carrier.x=2.5;carrier.y=55;carrier.nextDecisionAt=1000;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;
  const start=t.project(defender.x,defender.y),begin=stamp;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+30,start.y,begin+100));
  assert.equal(t.tryManualTackle(),true,'near tackle gains possession during the defensive drag');
  listeners.canvas.pointerup(event(start.x+30,start.y,begin+180));
  assert.equal(game.ball.owner,defender,'releasing a defensive drag keeps the newly won ball');
  assert.notEqual(game.ball.lastKicker,defender,'defensive release does not immediately kick the won ball');
  id++;stamp+=1000;
}
{
  t.startMatch();const game=t.game(),button=t.tackleButton,homePlayer=game.players[6],awayPlayer=game.players[17];
  game.ball.owner=homePlayer;t.updateHud();
  assert.equal(button.classList.contains('ready'),false,'tackle button is subdued when home has the ball');
  assert.equal(button.attributes.get('aria-label'),'상대가 공을 가졌을 때 태클');
  assert.equal(t.dragHint.textContent,'끌고 있으면 달리기 · 손 떼면 패스 · 골대 쪽은 슛');
  assert.equal(t.directionHint.textContent,'↑ 공격　↓ 우리 골대','first-half direction is clear');
  assert.equal(t.tryManualTackle(),false,'tackle press while home has the ball does not steal possession');
  game.ball.owner=awayPlayer;t.updateHud();
  assert.equal(button.classList.contains('ready'),true,'tackle button is highlighted when opponent has the ball');
  assert.equal(button.attributes.get('aria-label'),'상대가 공을 가졌어요. 태클 가능');
  assert.equal(t.dragHint.textContent,'공 가진 상대를 두 번 톡톡 · 태클 버튼도 가능');
  game.attackDir=1;t.updateHud();
  assert.equal(t.directionHint.textContent,'↓ 공격　↑ 우리 골대','second-half direction reverses');
  game.ball.owner=homePlayer;t.updateHud();
  assert.equal(button.classList.contains('ready'),false,'tackle state follows possession changes');
  game.ball.owner=null;t.updateHud();
  assert.equal(t.dragHint.textContent,'공 쪽으로 끌고 가요');
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6];
  for(const player of game.players.filter(player=>player.side===0)){player.x=-28;player.y=90;}
  defender.x=0;defender.y=55;carrier.x=12;carrier.y=55;carrier.nextDecisionAt=1000;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;
  assert.equal(t.tryManualTackle(),false,'far tackle starts pressure without instant possession');
  assert.equal(game.ball.owner,carrier,'far tackle preserves possession while defender closes in');
  assert.equal(defender.targetX,carrier.x,'far tackle targets the current carrier');
  const firstExpiry=defender.manualUntil;
  assert.equal(t.tryManualTackle(),false,'repeat press during cooldown is harmless');
  assert.equal(defender.manualUntil,firstExpiry,'repeat presses do not extend the active tackle');
  const distance=Math.hypot(defender.x-carrier.x,defender.y-carrier.y);
  t.updateMatch(.1);t.updateMatch(.1);
  assert.ok(Math.hypot(defender.x-carrier.x,defender.y-carrier.y)<distance,'manual pressure moves toward the carrier');
  assert.equal(game.ball.owner,carrier,'pressure does not teleport the ball from long range');
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6];
  for(const player of game.players.filter(player=>player.side===0)){player.x=-28;player.y=90;}
  defender.x=0;defender.y=55;carrier.x=2.5;carrier.y=55;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;
  assert.equal(t.tryManualTackle(),true,'near tackle succeeds immediately');
  for(let n=0;n<10;n++)assert.equal(t.tryManualTackle(),false,`repeat tackle ${n} respects cooldown`);
  assert.equal(game.ball.owner,defender,'rapid repeat presses do not toggle possession');
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6];
  for(const player of game.players.filter(player=>player.side===0)){player.x=-28;player.y=90;}
  defender.x=0;defender.y=55;carrier.x=4;carrier.y=55;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;
  assert.equal(t.tryManualTackle(),false,'four units away starts a chase instead of stealing instantly');
  assert.equal(game.ball.owner,carrier,'out-of-contact tackle does not change possession');
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6],keeper=game.players[0];
  for(const player of game.players.filter(player=>player.side===0)){player.x=-28;player.y=90;}
  keeper.x=0;keeper.y=55;defender.x=4;defender.y=55;carrier.x=.5;carrier.y=55;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;
  assert.equal(t.tryManualTackle(),false,'goalkeeper is not selected as a field tackler');
  assert.equal(defender.targetX,carrier.x,'nearest eligible field player starts the pressure');
  assert.equal(game.ball.owner,carrier,'field player must reach contact to win possession');
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6];
  for(const player of game.players.filter(player=>player.side===0)){player.x=-28;player.y=90;}
  defender.x=1.8;defender.y=55;carrier.x=0;carrier.y=55;carrier.nextDecisionAt=1000;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;t.updateHud();
  const c=t.project(carrier.x,carrier.y),first=stamp;
  listeners.canvas.pointerdown(event(c.x,c.y,first));
  listeners.canvas.pointerup(event(c.x+2,c.y+1,first+70));
  id++;
  assert.equal(game.ball.owner,carrier,'first tap near carrier does not tackle yet');
  listeners.canvas.pointerdown(event(c.x+3,c.y+2,first+260));
  listeners.canvas.pointerup(event(c.x+4,c.y+2,first+330));
  assert.equal(game.ball.owner,defender,'second nearby tap tackles on mobile');
  id++;stamp+=1200;
}
{
  t.startMatch();const game=t.game(),carrier=game.players[17],defender=game.players[6];
  defender.x=1.5;defender.y=55;carrier.x=0;carrier.y=55;carrier.nextDecisionAt=1000;
  game.ball.owner=carrier;game.ball.x=carrier.x;game.ball.y=carrier.y;game.elapsed=2;
  const c=t.project(carrier.x,carrier.y),farX=Math.max(5,c.x-150),first=stamp;
  listeners.canvas.pointerdown(event(farX,c.y,first));
  listeners.canvas.pointerup(event(farX,c.y,first+60));id++;
  listeners.canvas.pointerdown(event(farX+2,c.y+1,first+250));
  listeners.canvas.pointerup(event(farX+2,c.y+1,first+310));
  assert.equal(game.ball.owner,carrier,'double tap away from the carrier does not steal');
  id++;stamp+=1200;
}
{
  t.startMatch();let game=t.game();const button=t.tackleButton;
  assert.equal(button.classList.contains('hidden'),false,'tackle button appears in a match');
  t.showTutorial(0);assert.equal(button.classList.contains('hidden'),true,'tackle button is hidden in tutorial');
  t.showTeams('practice');assert.equal(button.classList.contains('hidden'),true,'tackle button is hidden during team selection');
  t.startMatch();game=t.game();const p=game.players[6],point=t.project(p.x,p.y);
  listeners.canvas.pointerdown(event(point.x,point.y,stamp));
  listeners.canvas.pointermove(event(point.x+20,point.y+10,stamp+50));
  assert.ok(game.aim,'drag is active before pause');
  t.pauseGame();
  assert.equal(button.classList.contains('hidden'),true,'tackle button is hidden while paused');
  assert.equal(game.aim,null,'pausing clears a held pointer gesture');
  assert.equal(t.tryManualTackle(),false,'pause blocks manual tackle');
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'resume'}}:null}});
  assert.equal(button.classList.contains('hidden'),false,'resume restores tackle button');
  const endPoint=t.project(game.players[6].x,game.players[6].y);
  listeners.canvas.pointerdown(event(endPoint.x,endPoint.y,stamp+100));
  listeners.canvas.pointermove(event(endPoint.x+20,endPoint.y+10,stamp+150));
  t.finishMatch();assert.equal(button.classList.contains('hidden'),true,'tackle button is hidden on result screen');
  assert.equal(game.aim,null,'finishing the match clears a held pointer gesture');
  assert.equal(t.tryManualTackle(),false,'result screen blocks manual tackle');
  t.startMatch();game=t.game();assert.equal(button.classList.contains('hidden'),false,'retry starts with a fresh tackle control');
}
assert.equal(storage.get('kkoma-cup-round'),'2','cup progress preserved');
await new Promise(resolve=>setTimeout(resolve,0));
assert.equal(t.playerSprites.korea.idle.field.length,3,'three Korea field idle sprites load');
assert.ok(t.playerSprites.korea.run.goalkeeper,'Korea goalkeeper run sprite loads');
assert.equal(t.playerSprites.korea.kick.field.length,3,'three Korea pass sprites load');
assert.equal(t.playerSprites.korea.shot.field.length,3,'three Korea shot sprites load');
assert.equal(t.playerSprites.korea.kick.goalkeeper,null,'Korea goalkeeper pass uses Canvas fallback');
assert.equal(t.playerSprites.korea.shot.goalkeeper,null,'Korea goalkeeper shot uses Canvas fallback');
assert.equal(t.playerSprites.korea.premium.field.idle.src,'assets/players/korea/ai-v1/idle.webp','generated idle art is loaded');
assert.equal(t.playerSprites.korea.premium.field.tackle.src,'assets/players/korea/ai-v1/tackle.webp','generated tackle art is loaded');
assert.equal(t.playerSprites.korea.premium.goalkeeper.save.src,'assets/players/korea/ai-v1/goalkeeper-save.webp','generated keeper save art is loaded');
assert.equal(t.playerSprites.common.uniformMask.src,'assets/players/national-kit-mask-v1.png','common garment mask atlas is loaded');
const testKit={primary:'#2450a4',shorts:'#173a7c',socks:'#ffffff',gkPrimary:'#f2c534'};
const shirtSource=[217,40,54,255,27,44,80,255,217,40,54,255,12,34,56,255];
const fieldPixels=t.colorizeUniformPixels(shirtSource,[255,0,0,255,0,255,0,255,0,0,255,255,0,0,0,255],testKit,false);
assert.deepEqual([...fieldPixels.slice(0,4)],[36,80,164,255],'shirt receives the country primary color');
assert.deepEqual([...fieldPixels.slice(4,8)],[23,58,124,255],'shorts receive their independent color');
assert.deepEqual([...fieldPixels.slice(8,12)],[255,255,255,255],'socks receive their independent color');
assert.deepEqual([...fieldPixels.slice(12,16)],[12,34,56,255],'unmasked skin/hair pixels remain unchanged');
const keeperPixels=t.colorizeUniformPixels([242,197,47,255,27,44,80,255,242,197,47,255],[255,0,0,255,0,255,0,255,0,0,255,255],testKit,true);
assert.deepEqual([...keeperPixels.slice(0,4)],[242,197,52,255],'goalkeeper shirt uses the goalkeeper color');
assert.deepEqual([...keeperPixels.slice(8,12)],[242,197,52,255],'goalkeeper socks use the goalkeeper color');
t.startMatch();
const spriteGame=t.game(),fieldPlayer=spriteGame.players.find(player=>player.side===0&&player.role!=='GK');
assert.equal(spriteGame.home.name,'대한민국','sprite match is Korea home');
assert.equal(spriteGame.home.spriteKey,'korea','Korea team resolves generic sprite key');
assert.equal(t.countries.filter(country=>country.spriteKey).length,1,'only teams with production sprites opt in');
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages.length,1,'loaded idle sprite is rendered');
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/idle.webp','generated idle art is used in match');
assert.equal(drawImages[0][0].dataset.teamPrimary,spriteGame.kits[0].primary,'home kit color is applied to generated art');
assert.equal(t.teamArtCacheSize(),1,'players on the same team share one recolored state');
t.playerSprites.common.uniformMask.complete=false;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].src,'assets/players/korea/ai-v1/idle.webp','Korea AI art remains the mask-loading fallback');
t.playerSprites.common.uniformMask.complete=true;t.playerSprites.common.field.idle.complete=false;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].src,`assets/players/korea/idle-${fieldPlayer.index%3+1}.webp`,'legacy sprite remains the generated-art fallback');
t.playerSprites.korea.idle.field[fieldPlayer.index%3].complete=false;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages.length,0,'Canvas fallback remains when generated and legacy sprites fail');
t.playerSprites.korea.idle.field[fieldPlayer.index%3].complete=true;
t.playerSprites.common.field.idle.complete=true;
fieldPlayer.shotUntil=spriteGame.elapsed+1;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages.length,1,'loaded shot sprite is rendered');
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/shot.webp');
fieldPlayer.shotUntil=0;fieldPlayer.kickUntil=spriteGame.elapsed+1;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages.length,1,'loaded pass sprite is rendered');
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/pass.webp');
t.playerSprites.korea.premium.field.pass.complete=false;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].src,`assets/players/korea/pass-${fieldPlayer.index%3+1}.webp`,'legacy pass art remains the premium fallback');
t.playerSprites.korea.premium.field.pass.complete=true;

fieldPlayer.kickUntil=0;fieldPlayer.tackleUntil=spriteGame.elapsed+1;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/tackle.webp','generated tackle art is selected during a tackle');
fieldPlayer.tackleUntil=0;
const keeper=spriteGame.players.find(player=>player.side===0&&player.role==='GK');
drawImages.length=0;t.drawPlayer(keeper);
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/goalkeeper-idle.webp','generated goalkeeper idle art is used');
assert.equal(drawImages[0][0].dataset.keeperColor,spriteGame.kits[0].gkPrimary,'goalkeeper primary color is independently applied');
keeper.saveUntil=spriteGame.elapsed+1;
drawImages.length=0;t.drawPlayer(keeper);
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/goalkeeper-save.webp','generated goalkeeper save art is selected');

// Action states must yield back to locomotion without sticking.
fieldPlayer.runUntil=spriteGame.elapsed+2;
fieldPlayer.actionStartedAt=spriteGame.elapsed;
fieldPlayer.kickUntil=spriteGame.elapsed+.26;
fieldPlayer.shotUntil=0;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/pass.webp','pass state takes priority over run');
advance(.3);
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/run.webp','pass returns to run');

fieldPlayer.actionStartedAt=spriteGame.elapsed;
fieldPlayer.kickUntil=spriteGame.elapsed+.36;
fieldPlayer.shotUntil=spriteGame.elapsed+.36;
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/shot.webp','shot state takes priority over run');
advance(.4);
drawImages.length=0;t.drawPlayer(fieldPlayer);
assert.equal(drawImages[0][0].dataset.uniformSource,'assets/players/korea/ai-v1/run.webp','shot returns to run');

for(const country of t.countries){
  t.setCountry(country.id);t.startMatch();const current=t.game(),field=current.players.find(player=>player.side===0&&player.role!=='GK'),opponent=current.players.find(player=>player.side===1&&player.role!=='GK');
  const awayCountry=t.countries[(country.id+1)%t.countries.length];current.away=awayCountry;current.kits=t.matchKits(country,awayCountry);opponent.team=awayCountry;
  const homeArt=t.teamSprite(field,'idle'),awayArt=t.teamSprite(opponent,'idle'),keeperArt=t.teamSprite(current.players.find(player=>player.side===0&&player.role==='GK'),'idle');
  assert.equal(homeArt.dataset.teamPrimary,current.kits[0].primary,`${country.name} home shirt uses the resolved kit`);
  assert.equal(homeArt.dataset.teamShorts,current.kits[0].shorts,`${country.name} home shorts use the resolved kit`);
  assert.equal(homeArt.dataset.teamSocks,current.kits[0].socks,`${country.name} home socks use the resolved kit`);
  assert.equal(awayArt.dataset.teamPrimary,current.kits[1].primary,`${awayCountry.name} opponent shirt uses the resolved home/away kit`);
  assert.equal(keeperArt.dataset.keeperColor,current.kits[0].gkPrimary,`${country.name} goalkeeper is visibly distinct`);
  assert.ok(t.teamArtCacheSize()<=14,'only two teams of state variants are cached');
}
t.setCountry(1);t.startMatch();let koreaOpponent=t.game();koreaOpponent.away=t.countries.find(country=>country.name==='대한민국');koreaOpponent.kits=t.matchKits(koreaOpponent.home,koreaOpponent.away);
const koreanAwayPlayer=koreaOpponent.players.find(player=>player.side===1&&player.role!=='GK');koreanAwayPlayer.team=koreaOpponent.away;
assert.equal(t.teamSprite(koreanAwayPlayer,'idle').dataset.teamPrimary,koreaOpponent.kits[1].primary,'Korea as opponent uses the selected away kit color');
assert.ok(t.teamArtCacheSize()<=14,'cache remains bounded to the two active teams');

for(const [side,step,stepsBeforeReady] of [[0,1/60,59],[1,1/30,29]]){
  t.startMatch();const game=t.game(),keeper=game.players.find(player=>player.side===side&&player.role==='GK');
  for(const player of game.players)player.speed=0;
  game.ball.owner=null;game.ball.x=keeper.x;game.ball.y=keeper.y;game.ball.vx=game.ball.vy=0;
  game.ball.lastKicker=game.players.find(player=>player.side!==side);game.elapsed=2;
  t.updateMatch(step);
  assert.equal(game.ball.owner,keeper,`GK ${side} receives the loose ball`);
  assert.equal(game.restart?.kind,'keeper',`GK ${side} starts a timed distribution`);
  if(side===1){
    t.updateHud();
    assert.equal(t.tackleButton.classList.contains('ready'),false,'tackle is unavailable during the opponent keeper restart');
    assert.match(t.tackleButton.attributes.get('aria-label'),/골키퍼/,'keeper restart explains the tackle state');
    assert.equal(t.tryManualTackle(),false,'opponent keeper cannot be pressured during a restart');
    assert.equal(game.manualTackler,null,'restart tackle input does not leave a stale chase');
  }
  for(let n=0;n<stepsBeforeReady;n++)t.updateMatch(step);
  assert.equal(game.ball.owner,keeper,`GK ${side} keeps the ball until one active second`);
  assert.equal(game.ball.lastKicker,null,`GK ${side} does not release early`);
  t.updateMatch(step);t.updateMatch(step);
  assert.equal(game.ball.lastKicker,keeper,`GK ${side} releases once after one active second`);
  assert.equal(game.restart,null,`GK ${side} clears the restart state after release`);
  game.ball.owner=null;game.ball.x=keeper.x;game.ball.y=keeper.y;game.ball.vx=0;game.ball.vy=side===0?-14:14;game.elapsed+=1;
  t.updateMatch(step);
  assert.ok(keeper.saveUntil>game.elapsed,`GK ${side} gets a brief visual save pose after catching a moving ball`);
}
{
  t.startMatch();const game=t.game(),keeper=game.players[0],mate=game.players[1];
  for(const player of game.players)player.speed=0;
  mate.x=20;
  game.ball.owner=null;game.ball.x=keeper.x;game.ball.y=keeper.y;game.ball.vx=game.ball.vy=0;
  game.ball.lastKicker=game.players[17];game.elapsed=2;t.updateMatch(1/60);
  const restartReadyAt=game.restart.readyAt;
  for(let n=0;n<32;n++)t.updateMatch(1/60);
  const start=t.project(keeper.x,keeper.y),target=t.project(mate.x,mate.y),begin=stamp++;
  assert.ok(start.y>70&&start.y<800,'keeper is visible during the distribution window');
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(target.x,target.y,begin+100));
  assert.equal(game.aim.target,mate,'keeper restart guide highlights the chosen receiver');
  listeners.canvas.pointerup(event(target.x,target.y,begin+110));id++;
  assert.equal(game.restart.queuedTarget,mate,'release queues the displayed keeper pass');
  for(let n=0;n<12;n++)t.updateMatch(1/60);
  t.pauseGame();const pausedAt=game.elapsed;
  for(let n=0;n<120;n++)t.updateMatch(1/60);
  assert.equal(game.elapsed,pausedAt,'the one-second restart timer stops while paused');
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'resume'}}:null}});
  for(let n=0;n<14;n++)t.updateMatch(1/60);
  assert.equal(game.ball.lastKicker,null,'resume keeps the remaining restart time');
  for(let n=0;n<4;n++)t.updateMatch(1/60);
  assert.ok(keeper.actionStartedAt>=restartReadyAt,'queued pass launches after one active second');
  for(let n=0;n<72;n++)t.updateMatch(1/60);
  assert.equal(game.ball.owner,mate,'queued pass reaches the selected teammate');
  assert.equal(game.restart,null,'queued keeper pass clears restart state');
  stamp+=1000;
}
{
  for(const [attackDir,end] of [[-1,0],[1,105]]){
    t.startMatch();const game=t.game();game.attackDir=attackDir;game.period=attackDir<0?1:2;
    for(const player of game.players)player.speed=0;
    game.ball.owner=null;game.ball.x=20;game.ball.y=end===0?-.1:105.1;game.ball.vx=0;game.ball.vy=end===0?-1:1;game.lastTouch=0;
    t.updateMatch(1/60);
    assert.equal(game.restart?.kind,'goalKick',`missed goal line ${end} starts a goal kick`);
    assert.equal(game.restart.side,1,`defending team at goal line ${end} takes the restart`);
    assert.equal(game.ball.vy,0,'the ball stays still while the goal kick is prepared');
    for(let n=0;n<58;n++)t.updateMatch(1/60);
    assert.equal(game.ball.lastKicker,null,'goal kick waits for its preparation second');
    t.updateMatch(1/60);t.updateMatch(1/60);t.updateMatch(1/60);
    assert.equal(game.ball.lastKicker.role,'GK',`goal kick at ${end} uses the goalkeeper distribution`);
    assert.equal(game.restart,null,'goal kick clears its restart state after release');
  }
}
{
  t.showTutorial('cup');
  assert.match(t.screen.innerHTML,/조작 연습/,'tutorial opens its touch-first menu');
  assert.match(t.screen.innerHTML,/처음부터 연습/,'tutorial provides the ordered practice flow');
  t.enterTutorialDestination();
  assert.equal(t.appScreen(),'teams','skip enters team selection');
  assert.match(t.screen.innerHTML,/🏆 .* 시작/,'skip preserves the pending cup destination');
  assert.equal(storage.get('kkoma-cup-round'),'2','tutorial skip preserves saved cup progress');
}
{
  t.showTutorial('cup');t.startTutorialExercise('move','all');
  const game=t.game(),tutorial=game.tutorial,p=tutorial.player,start=t.project(p.x,p.y),begin=stamp++;
  assert.equal(game.mode,'tutorial');assert.equal(game.players.length,22,'tutorial preserves roster indices');
  assert.equal(t.playersInPlay().length,1,'movement scene contains only its active player');
  assert.equal(tutorial.pendingMode,'cup','tutorial records the original cup intent');
  advance(7);assert.equal(t.appScreen(),'match','an untouched tutorial does not fail');
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+125,start.y,begin+80));
  advance(1.2);
  assert.equal(t.appScreen(),'tutorial-result','real player movement completes the move exercise');
  assert.equal(tutorial.phase,'success');
  listeners.canvas.pointerup(event(start.x+125,start.y,begin+90));
  assert.equal(game.ball.lastKicker,null,'movement completion cannot leak a kick on release');
  assert.match(t.screen.innerHTML,/data-action="tutorial-next"/,'sequence offers an explicit next button');
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'tutorial-next'}}:null}});
  assert.equal(t.game().tutorial.stepId,'pass','sequence advances only after the next button');
  assert.equal(t.game().tutorial.flow,'all');
}
{
  t.showTutorial('practice');t.startTutorialExercise('pass','single');
  const game=t.game(),tutorial=game.tutorial,p=tutorial.player,mate=game.players[9];
  assert.equal(t.playersInPlay().length,2,'pass scene has only passer and receiver');
  assert.equal(mate.x,6);assert.equal(mate.y,48);
  const a=t.project(p.x,p.y),b=t.project(mate.x,mate.y),begin=stamp++;
  listeners.canvas.pointerdown(event(a.x,a.y,begin));
  listeners.canvas.pointerup(event(a.x,a.y,begin+2));
  assert.equal(tutorial.phase,'playing','a tap cannot complete a pass');
  listeners.canvas.pointerdown(event(a.x,a.y,begin+20));
  listeners.canvas.pointermove(event(b.x,b.y,begin+100));
  listeners.canvas.pointerup(event(b.x,b.y,begin+110));id++;
  assert.equal(game.tutorial.action?.kind,'pass','release executes a real pass');
  assert.equal(game.tutorial.action?.target,mate,'pass target is recorded from the real gesture');
  advance(1.2);
  assert.equal(game.ball.owner,mate,'the selected teammate receives the real ball');
  assert.equal(t.appScreen(),'tutorial-result','only the designated teammate receiving completes pass');
  assert.equal(game.score[0],0,'passing does not alter score');
  assert.doesNotMatch(t.screen.innerHTML,/data-action="tutorial-next"/,'single pass offers a choice instead of auto-advancing');
}
{
  t.showTutorial('practice');t.startTutorialExercise('pass','single');
  const game=t.game(),tutorial=game.tutorial,p=tutorial.player,start=t.project(p.x,p.y),begin=stamp++;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x-130,start.y+80,begin+80));
  listeners.canvas.pointerup(event(start.x-130,start.y+80,begin+90));id++;
  assert.equal(tutorial.action?.kind,'pass','off-target release still follows the real pass path');
  assert.notEqual(tutorial.action.target,game.players[9],'off-target pass cannot receive tutorial credit');
  advance(4.2);
  assert.equal(game.tutorial.stepId,'pass','miss restarts the same exercise');
  assert.equal(game.tutorial.phase,'playing');
  assert.equal(game.tutorial.action,null,'retry clears the prior action');
  assert.equal(game.tutorial.activePlayers.length,2,'retry restores the scene roster');
}
{
  t.showTutorial('practice');t.startTutorialExercise('shot','single');
  const game=t.game(),tutorial=game.tutorial,p=tutorial.player,a=t.project(p.x,p.y),b=t.project(0,0),begin=stamp++;
  assert.equal(t.playersInPlay().length,1,'shot scene excludes every defender and keeper');
  listeners.canvas.pointerdown(event(a.x,a.y,begin));
  listeners.canvas.pointermove(event(b.x,b.y,begin+90));
  assert.equal(game.aim.kind,'shot','goal-directed swipe previews a shot');
  listeners.canvas.pointerup(event(b.x,b.y,begin+100));id++;
  assert.equal(game.tutorial.action?.kind,'shot','shot exercise records the real shot action');
  advance(1.2);
  assert.equal(game.score[0],0,'tutorial goal is not persisted as a match score');
  assert.equal(t.appScreen(),'tutorial-result','only the real goal completes shot practice');
}
{
  t.showTutorial('practice');t.startTutorialExercise('tackle','single');
  const game=t.game(),tutorial=game.tutorial,carrier=game.ball.owner,defender=game.players[6];
  assert.equal(t.playersInPlay().length,2,'tackle scene contains only attacker and defender');
  t.updateHud();
  assert.equal(t.tackleButton.classList.contains('hidden'),true,'tackle tutorial button stays hidden before the six-second helper delay');
  advance(7);assert.equal(t.appScreen(),'match','tackle demo alone does not steal the ball');
  assert.equal(game.ball.owner,carrier,'automatic pressure is disabled in tackle practice');
  assert.equal(t.tackleButton.classList.contains('hidden'),false,'button appears after the double-tap demo');
  t.pauseGame();listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'resume'}}:null}});
  assert.equal(t.tackleButton.classList.contains('hidden'),false,'resume restores the delayed tackle button');
  const point=t.project(carrier.x,carrier.y),tap=(time)=>{listeners.canvas.pointerdown(event(point.x,point.y,time));listeners.canvas.pointerup(event(point.x,point.y,time+1));id++;};
  tap(stamp);tap(stamp+150);stamp+=1000;
  assert.equal(game.tutorial.action?.kind,'tackle','a real double tap starts a manual tackle');
  assert.equal(game.ball.owner,carrier,'chase does not count before physical contact');
  advance(2.5);
  assert.equal(game.ball.owner,defender,'the existing chase reaches and wins the ball');
  assert.equal(t.appScreen(),'tutorial-result','physical manual tackle completes the exercise');
}
{
  t.showTutorial('cup');t.startTutorialExercise('pass','all');
  const game=t.game();t.finishMatch();assert.equal(game.ended,false,'tutorial cannot enter a normal match result');
  advance(151);assert.equal(t.appScreen(),'match','tutorial has no half-time or full-time timeout');
  t.pauseGame();assert.equal(t.appScreen(),'pause');
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'resume'}}:null}});
  assert.equal(t.appScreen(),'match');assert.equal(game.paused,false,'tutorial resumes from its pause screen');
  assert.equal(t.tutorialOverlay.classList.contains('hidden'),false,'resume restores the touch-through tutorial overlay');
  assert.equal(t.musicState().mode,'menu','tutorial resume restores menu music');
  assert.equal(storage.get('kkoma-cup-round'),'2','tutorial play and pause preserve cup progress');
}
{
  storage.delete('kkoma-cup-journey-v1');t.setCupRound(2);t.showTeams('cup');t.startMatch();
  t.scoreGoal(0);const legacyGame=t.game();t.finishMatch();
  const migrated=JSON.parse(storage.get('kkoma-cup-journey-v1'));
  assert.equal(migrated.current.startedRound,2,'legacy progress resumes from its saved round');
  assert.deepEqual(migrated.current.wins.map(result=>result.round),[2],'unknown earlier results are never invented');
  assert.equal(legacyGame.goalEvents.length,1,'real score events are captured at goal time');
}
{
  t.setCupRound(0);
  for(let round=0;round<5;round++){
    t.setCountry(round===1?5:6);
    t.showTeams('cup');t.startMatch();const game=t.game();
    if(round===4){t.scoreGoal(0);t.scoreGoal(1);}
    else t.scoreGoal(0);
    game.elapsed=round+10;t.finishMatch();
    if(round===4){
      assert.ok(game.shootoutState,'tied World Cup final opens an interactive shootout');
      assert.equal(game.shootout,null,'random shootout scores are not assigned');
      assert.equal(game.ended,false,'a tied match is not over until the shootout finishes');
      assert.equal(game.penalty?.side,0,'home team kicks first');
      const before=storage.get('kkoma-cup-journey-v1');
      for(const made of [true,true,true,true,true,true,true,true,true,false]){
        assert.ok(game.penalty,'each attempted kick must have a real penalty phase');
        t.finishShootoutKick(made);
        if(game.shootoutState){game.elapsed=game.shootoutState.nextAt;t.advanceShootout();}
      }
      assert.deepEqual([...game.shootout],[5,4],'five home and four away attempts scored');
      assert.equal(game.ended,true,'shootout eventually finalizes the tied match');
      assert.notEqual(storage.get('kkoma-cup-journey-v1'),before,'cup win saves only after the last kick');
      const saved=storage.get('kkoma-cup-journey-v1'),shootout=[...game.shootout];t.finishMatch();
      assert.deepEqual([...game.shootout],shootout,'repeated finish must not reroll a shootout');
      assert.equal(storage.get('kkoma-cup-journey-v1'),saved,'repeated finish must not rewrite cup results');
    }
  }
  const journey=JSON.parse(storage.get('kkoma-cup-journey-v1'));
  assert.equal(journey.current.startedRound,0,'journey starts from the actual initial round');
  assert.deepEqual(journey.current.wins.map(result=>result.round),[0,1,2,3,4],'all five won rounds are recorded exactly once');
  assert.deepEqual(journey.current.wins.map(result=>result.homeId),[6,5,6,6,6],'records preserve team changes between rounds');
  assert.ok(journey.current.wins.every(result=>result.score.length===2),'every winning result preserves its score');
  assert.deepEqual(journey.current.wins[4].shootout,[5,4],'penalty result is saved as a score, not shot events');
  assert.deepEqual(journey.current.wins[4].goalEvents.map(goal=>goal.score),[[1,0],[1,1]],'goals record the score at their actual time');
  const tampered=JSON.parse(storage.get('kkoma-cup-journey-v1'));tampered.current.wins[4].goalEvents[0].score=[9,0];storage.set('kkoma-cup-journey-v1',JSON.stringify(tampered));
  assert.equal(t.readCupJourney().current.wins[4].goalEvents.length,0,'inconsistent goal timelines cannot create a false comeback story');
  const fakeWin=JSON.parse(storage.get('kkoma-cup-journey-v1'));fakeWin.current.wins[0].score=[0,4];storage.set('kkoma-cup-journey-v1',JSON.stringify(fakeWin));
  assert.equal(t.readCupJourney().current.wins.some(result=>result.round===0),false,'edited local data cannot be treated as a win');
  storage.set('kkoma-cup-journey-v1',JSON.stringify(journey));
  assert.equal(storage.get('kkoma-cup-round'),'4','the completed final remains available in the legacy round key');
  assert.equal(t.appScreen(),'ending','a cup final win opens the ending directly');
  assert.match(t.screen.innerHTML,/우승 이야기 · 1\/7/,'championship opens its ending automatically');
  assert.match(t.screen.innerHTML,/data-action="ending-skip"/,'the top-level skip control is available');
  t.advanceTimer(4800);
  assert.match(t.screen.innerHTML,/우승 이야기 · 2\/7/,'ending advances automatically');
  assert.equal((t.screen.innerHTML.match(/<li>/g)||[]).length,5,'the automatically shown recap includes all stored match rows');
  t.advanceTimer(7000);
  for(let index=0;index<4;index++)t.advanceTimer(4800);
  assert.match(t.screen.innerHTML,/새 월드컵 시작/,'automatic ending reaches its menu choices');
  assert.match(t.screen.innerHTML,/이야기 다시 보기/,'last card offers a recap replay');
  assert.doesNotMatch(t.screen.innerHTML,/data-action="ending-skip"/,'skip is hidden on the ending menu card');
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'ending-replay'}}:null}});
  assert.match(t.screen.innerHTML,/우승 이야기 · 1\/7/,'replay starts from the saved first card');
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'ending-skip'}}:null}});
  assert.match(t.screen.innerHTML,/새 월드컵 시작/,'skip opens menu choices immediately');
  const stored=JSON.parse(storage.get('kkoma-cup-journey-v1'));stored.current={startedRound:0,completed:false,wins:[]};storage.set('kkoma-cup-journey-v1',JSON.stringify(stored));
  assert.equal(t.readCupJourney().lastChampion.wins.length,5,'the previous champion survives a later tournament record');
  t.showEnding({countryId:8,wins:[],factId:context.window.KKOMA_ENDING_CONTENT.facts[0].id});
  assert.match(t.screen.innerHTML,/우승 이야기 · 1\/8/,'teams without a local fact add a sourced story card');
  for(let index=0;index<7;index++)t.advanceTimer(4800);
  assert.match(t.screen.innerHTML,/새 월드컵 시작/,'an ending with an extra sourced story also auto-completes');
  listeners.screen.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action:'cup-new'}}:null}});
  assert.equal(storage.get('kkoma-cup-round'),'0','new tournament resets the saved round');
  assert.deepEqual(JSON.parse(storage.get('kkoma-cup-journey-v1')).current.wins,[],'new tournament clears only current wins');
  assert.equal(t.readCupJourney().lastChampion.wins.length,5,'new tournament preserves the previous champion album');
}
assert.equal(Object.keys(context.window.KKOMA_ENDING_CONTENT.countryStories).length,48,'ending content covers all 48 teams');
const storyIds=new Set();
for(const [id,stories] of Object.entries(context.window.KKOMA_ENDING_CONTENT.countryStories)){
  assert.equal(stories.length,3,`country ${id} has three story slots`);
  for(let index=0;index<stories.length;index++){const story=stories[index],copy=story.factId?context.window.KKOMA_ENDING_CONTENT.facts.find(fact=>fact.id===story.factId):story;assert.equal(story.id,`country-${id}-${index+1}`);assert.equal(copy?.lines.length,2);assert.equal(storyIds.has(story.id),false);storyIds.add(story.id);}
}
assert.equal(context.window.KKOMA_ENDING_CONTENT.facts.length,8,'sourced real-player anecdotes are included');
  for(const fact of context.window.KKOMA_ENDING_CONTENT.facts)assert.ok(fact.sourceUrl.startsWith('https://')&&fact.eventYear&&fact.verifiedAt,`${fact.id} includes source and date`);
{
  t.setCupRound(0);t.showTeams('cup');t.startMatch();const match=t.game();t.scoreGoal(0);t.finishMatch();
  assert.match(t.cupComparisons([{round:0,homeId:6,awayId:1,score:[1,0],shootout:null,goalEvents:[{elapsed:1,side:0,score:[1,0]}]}])[0],/1:0/,'single-match memory uses its actual score without claiming a comparison');
  const comeback=t.cupComparisons([{round:0,homeId:6,awayId:1,score:[2,1],shootout:null,goalEvents:[{elapsed:1,side:1,score:[0,1]},{elapsed:2,side:0,score:[1,1]},{elapsed:3,side:0,score:[2,1]}]}]);
  assert.match(comeback[0],/먼저 골을 내줬지만/,'a recorded lead change is described as a comeback');
  const penalty=t.cupComparisons([{round:4,homeId:6,awayId:1,score:[0,0],shootout:[4,3],goalEvents:[]}]);
  assert.ok(penalty.some(line=>/승부차기/.test(line)),'a scoreless penalty win is never described as a high-scoring game');
  assert.equal(t.game(),match,'ending data does not replace the ended match');
}
{
  storage.set('kkoma-cup-journey-v1','{corrupted');
  assert.equal(t.readCupJourney(),null,'corrupted journey JSON is ignored');
  storage.set('kkoma-cup-journey-v1',JSON.stringify({version:1,current:{startedRound:2,completed:false,wins:[
    {round:2,homeId:6,awayId:1,score:[1,0],shootout:null,goalEvents:[]},
    {round:2,homeId:6,awayId:1,score:[2,0],shootout:null,goalEvents:[]},
    {round:3,homeId:48,awayId:1,score:[1,0],shootout:null,goalEvents:[]},
    {round:4,homeId:6,awayId:1,score:[-1,0],shootout:null,goalEvents:[]}
  ]},lastChampion:{countryId:48,wins:[]}}));
  const filtered=t.readCupJourney();
  assert.deepEqual([...filtered.current.wins.map(result=>result.round)],[2],'duplicate rounds keep one valid result');
  assert.equal(filtered.lastChampion,null,'an unknown champion country cannot create an ending');
  const originalSet=storage.set;
  try{
    storage.set=()=>{throw new Error('storage full');};
    t.setCupRound(0);t.showTeams('cup');t.startMatch();t.scoreGoal(0);t.finishMatch();
    assert.equal(t.appScreen(),'result','storage write failure does not crash match completion');
  }finally{storage.set=originalSet;}
}

{
  t.startMatch();
  const game=t.game(),away=game.players.find(p=>p.side===1&&p.role==='FW');
  const team=game.away;
  assert.ok(Math.abs(away.speed/(6.7*team.rating.speed)-1.05)<1e-10,'AI outfield speed is raised exactly 5%');
  assert.ok(Math.abs(game.players[9].speed/(6.7*game.home.rating.speed)-1)<1e-10,'home controls keep original player speed');
}
{
  const baseSpeeds=[3.6,5.5,5.8,5.8,5.5,6.2,6.4,6.4,6.2,6.7,6.7];
  t.showTeams('cup');t.startMatch();const game=t.game();
  assert.ok(game.players.filter(player=>player.side===1).every(player=>Math.abs(player.speed/(baseSpeeds[player.index%11]*game.away.rating.speed)-1.05)<1e-10),'cup opponents retain exactly 5% AI speed bonus');
  assert.ok(game.players.filter(player=>player.side===0).every(player=>Math.abs(player.speed/(baseSpeeds[player.index%11]*game.home.rating.speed)-1)<1e-10),'cup home speeds remain unchanged');
  t.showTeams('practice');
}
for(const [direction,carrierY,receiverY,defenseY,onsideY] of [[-1,65,10,22,40],[1,40,95,82,66]]){
  {
    const {game,p,mate}=setup(0,carrierY,5,receiverY,direction);
    for(const defender of game.players.filter(player=>player.side===1))defender.y=defenseY;
    assert.equal(t.isOffsidePosition(mate,p.y),true,'offside in the opponents half beyond ball and second-last defender');
    t.kick(p,mate.x-p.x,mate.y-p.y,.7,false,mate);
    assert.equal(game.offsidePass.players.has(mate),true,'offside position is snapshotted when ball is played');
    game.ball.x=mate.x;game.ball.y=mate.y;game.ball.vx=game.ball.vy=0;
    t.updateMatch(1/60);
    assert.equal(game.restart?.kind,'offside','the whistle occurs only when flagged receiver touches the ball');
    assert.equal(game.restart.side,1,'defending side is awarded an indirect restart');
    assert.equal(game.score[0],0,'offside does not count as a goal');
    advance(1);
    assert.equal(game.restart,null,'offside free kick is restarted automatically');
  }
  {
    const {game,p,mate}=setup(0,carrierY,5,onsideY,direction);
    for(const defender of game.players.filter(player=>player.side===1))defender.y=defenseY;
    assert.equal(t.isOffsidePosition(mate,p.y),false,'receiver behind second-last defender is onside');
    t.kick(p,mate.x-p.x,mate.y-p.y,.7,false,mate);
    game.ball.x=mate.x;game.ball.y=mate.y;game.ball.vx=game.ball.vy=0;
    t.updateMatch(1/60);
    assert.equal(game.ball.owner,mate,'onside receiver keeps possession');
    assert.equal(game.restart,null,'onside play does not trigger whistle');
  }
}
{
  const {game,p,mate}=setup(0,61,6,50,-1);
  for(const defender of game.players.filter(player=>player.side===1))defender.y=22;
  mate.y=10;assert.equal(t.isOffsidePosition(mate,p.y),true);
  t.kick(p,mate.x-p.x,mate.y-p.y,.7,false,mate);
  assert.ok(game.offsidePass,'pass records offside suspects');
  const opponent=game.players[17];opponent.x=-20;t.setCamera(25);
  game.ball.x=opponent.x;game.ball.y=opponent.y;game.ball.vx=game.ball.vy=0;
  t.updateMatch(1/60);
  assert.equal(game.ball.owner,opponent,'opponent controlled interception is allowed');
  assert.equal(game.offsidePass,null,'opponent possession clears the old offside snapshot');
}
for(const [direction,ballY,defenderY] of [[-1,65,22],[1,40,82]]){
  const {game,p,mate}=setup(0,direction===-1?61:44,5,direction===-1?21:84,direction);
  for(const defender of game.players.filter(player=>player.side===1))defender.y=defenderY;
  mate.y=defenderY;assert.equal(t.isOffsidePosition(mate,p.y),false,'same-line attacker is onside in either half');
  mate.y=direction===-1?60:45;assert.equal(t.isOffsidePosition(mate,p.y),false,'attacker in own half is onside');
  mate.y=direction===-1?70:35;assert.equal(t.isOffsidePosition(mate,ballY),false,'attacker behind the ball is onside');
}
{
  t.startMatch();const game=t.game();game.elapsed=74.99;t.updateMatch(.02);
  assert.equal(game.period,2,'the second half begins at the normal break');
  assert.equal(game.attackDir,1,'the second-half attack direction switches');
  const passer=game.players[6],receiver=game.players[9];passer.x=0;passer.y=44;receiver.x=5;receiver.y=95;
  for(const defender of game.players.filter(player=>player.side===1))defender.y=82;
  assert.equal(t.isOffsidePosition(receiver,passer.y),true,'offside judgment follows the switched direction after halftime');
}
{
  const {game,p,mate}=setup(0,61,6,10,-1),other=game.players[10];
  for(const defender of game.players.filter(player=>player.side===1)){defender.x=30;defender.y=22;}
  other.x=-8;other.y=48;mate.x=25;
  t.kick(p,other.x-p.x,other.y-p.y,.7,false,other);
  assert.equal(game.offsidePass.players.has(mate),true,'offside teammate is remembered after a pass');
  game.ball.x=other.x;game.ball.y=other.y;game.ball.vx=game.ball.vy=0;game.elapsed=1;
  t.updateMatch(1/60);
  assert.equal(game.ball.owner,other,'a different onside receiver can play without an offside whistle');
  assert.equal(game.restart,null,'offside-position teammate who did not play the ball causes no stoppage');
}
{
  const {game}=setup(0,55,5,50,-1),taker=game.players.find(player=>player.side===0&&player.role==='GK'),mate=game.players[9];
  for(const defender of game.players.filter(player=>player.side===1))defender.y=80;
  taker.x=0;taker.y=100;mate.x=0;mate.y=60;
  t.beginGoalKick(0);game.restart.readyAt=game.elapsed;game.restart.queuedTarget=mate;
  t.updateMatch(1/60);
  assert.equal(game.offsidePass,null,'direct goal-kick receiver is exempt from offside');
  game.elapsed=game.ball.kickLockUntil+.1;game.ball.x=mate.x;game.ball.y=mate.y;game.ball.vx=game.ball.vy=0;
  t.updateMatch(1/60);
  assert.equal(game.ball.owner,mate,'goal-kick receiver directly controls the ball without an offside whistle');
  t.beginOffsideFreeKick(1,{x:0,y:60});game.restart.readyAt=game.elapsed;game.restart.queuedTarget=game.players[17];
  game.players[17].y=10;game.players[18].y=20;game.players[19].y=22;
  t.updateMatch(1/60);
  assert.equal(game.restart,null,'offside free kick restarts play');
}
{
  const game=(()=>{t.startMatch();return t.game();})();
  game.attackDir=1;game.period=2;
  assert.equal(t.inPenaltyArea(0,18,16),true,'opposite team penalty area uses the first-half goal');
  assert.equal(t.inPenaltyArea(0,18,16.01),false,'position outside the first-half box end line is not a penalty');
  assert.equal(t.inPenaltyArea(1,18,89),true,'penalty area includes its line in the second half direction');
  assert.equal(t.inPenaltyArea(1,18.01,89),false,'position outside the box side line is not a penalty');
  assert.equal(t.inPenaltyArea(1,0,88.99),false,'position beyond the box end line is not a penalty');
  assert.equal(t.beginPenaltyKick(0),true,'home can receive a penalty after the teams switch ends');
  assert.equal(game.penalty.shooter.y,94,'penalty spot follows the switched attacking direction');
  const positions=game.players.map(player=>[player.x,player.y]);
  t.updateMatch(.1);
  assert.equal(game.penalty.phase,'setup','other AI activity cannot overwrite penalty setup');
  assert.equal(JSON.stringify(game.players.map(player=>[player.x,player.y])),JSON.stringify(positions),'players remain set while penalty is pending');
  t.pauseGame();assert.equal(game.paused,true,'penalty can be paused');
  clickAction('resume');assert.equal(game.paused,false,'penalty resumes without losing its setup');
  assert.equal(game.penalty.phase,'setup');
  assert.equal(t.tryManualTackle(),false,'ordinary tackle cannot interrupt a penalty');
  forcedRandom=0;
  const start=t.project(game.penalty.shooter.x,game.penalty.shooter.y),begin=stamp;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x,start.y+100,begin+100));
  assert.equal(game.aim.kind,'shot','second-half penalty points toward the lower goal');
  listeners.canvas.pointerup(event(start.x,start.y+100,begin+110));id++;stamp+=1000;
  assert.equal(game.penalty.phase,'flight','second-half release starts the penalty shot');
  advance(.5);assert.equal(game.score[0],1,'second-half lower-goal penalty scores for the correct team');
  assert.equal(game.goalEvents[0].side,0,'second-half penalty goal is recorded for the attacking team');
  forcedRandom=null;
  assert.equal(t.beginPenaltyKick(1),true,'the opposite team can also take a penalty');
  assert.equal(game.penalty.shooter.y,11,'opposite team penalty follows its own switched attacking direction');
  assert.equal(game.penalty.keeper.side,0,'the defending side gets the goalkeeper');
}
{
  const game=(()=>{t.startMatch();return t.game();})();
  assert.equal(t.beginPenaltyKick(0),true);
  const penalty=game.penalty,score=[...game.score];
  penalty.phase='flight';penalty.kickedAt=game.elapsed;penalty.saveChecked=true;
  game.ball.owner=null;game.ball.x=0;game.ball.y=10;game.ball.vx=80;game.ball.vy=-50;
  t.updateMatch(.25);
  assert.equal(game.penalty,null,'wide penalty miss ends penalty mode');
  assert.equal(game.restart?.kind,'goalKick','wide miss restarts with a goal kick');
  assert.equal(game.score[0],score[0],'wide miss does not score for home');
  assert.equal(game.score[1],score[1],'wide miss does not score for away');
}
{
  const game=(()=>{t.startMatch();return t.game();})();
  t.beginPenaltyKick(0);forcedRandom=0;
  const start=t.project(game.penalty.shooter.x,game.penalty.shooter.y),begin=stamp;
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+120,start.y-100,begin+100));
  assert.ok(game.aim.toX>9.2,'a wide drag preview can aim beyond the post');
  listeners.canvas.pointerup(event(start.x+120,start.y-100,begin+110));id++;stamp+=1000;
  advance(.6);
  assert.equal(game.score[0],0,'aiming outside the post cannot score');
  assert.equal(game.restart?.kind,'goalKick','wide aim misses and awards a goal kick');
  forcedRandom=null;
}
{
  t.showTutorial('practice');
  assert.match(t.screen.innerHTML,/data-action="penalty-practice"/,'tutorial menu exposes penalty practice');
  const cupRound=storage.get('kkoma-cup-round'),journey=storage.get('kkoma-cup-journey-v1');
  clickAction('penalty-practice');
  let game=t.game();
  assert.equal(game.mode,'practice','penalty practice does not start a cup round');
  assert.equal(game.penalty?.phase,'setup','penalty practice reuses the normal penalty setup');
  assert.equal(storage.get('kkoma-cup-round'),cupRound,'penalty practice preserves cup progress');
  assert.equal(storage.get('kkoma-cup-journey-v1'),journey,'penalty practice preserves saved championship stories');
  forcedRandom=0;t.shootPenaltyKick(game.penalty.shooter,0);advance(.9);
  assert.equal(t.appScreen(),'penalty-result','completed penalty practice offers a result screen');
  assert.match(t.screen.innerHTML,/골! 잘했어!/,'a scored practice shot gets a result');
  assert.equal(game.score[0],0,'practice goal does not change the match score');
  assert.equal(game.goalEvents.length,0,'practice goal does not enter match goal history');
  assert.match(t.screen.innerHTML,/data-action="penalty-again"/,'penalty can be repeated');
  assert.equal(storage.get('kkoma-cup-round'),cupRound,'penalty practice leaves cup progress unchanged after a shot');
  assert.equal(storage.get('kkoma-cup-journey-v1'),journey,'penalty practice does not write championship history');
  clickAction('penalty-again');game=t.game();assert.equal(game.penalty?.phase,'setup','repeat starts a fresh penalty');
  clickAction('penalty-menu');assert.equal(t.appScreen(),'tutorial','practice can return to the tutorial menu');
  forcedRandom=null;
}
{
  const game=(()=>{t.startMatch();return t.game();})();
  assert.equal(t.beginPenaltyKick(0),true,'home penalty kick is set up');
  assert.equal(game.penalty.phase,'setup');
  assert.equal(game.ball.owner,game.penalty.shooter);
  assert.equal(t.tackleButton.classList.contains('hidden'),true,'tackle button is hidden during a penalty');
  const start=t.project(game.penalty.shooter.x,game.penalty.shooter.y),begin=stamp;
  forcedRandom=0; // goalkeeper chooses left, shot is aimed right.
  listeners.canvas.pointerdown(event(start.x,start.y,begin));
  listeners.canvas.pointermove(event(start.x+35,start.y-100,begin+100));
  assert.equal(game.aim.kind,'shot','penalty gesture displays a shot guide');
  listeners.canvas.pointerup(event(start.x+35,start.y-100,begin+110));id++;stamp+=1000;
  assert.equal(game.penalty.phase,'flight','drag release starts a penalty shot');
  advance(.8);
  assert.equal(game.score[0],1,'on-target penalty kick can score');
  assert.equal(`${game.goalEvents.at(-1)?.score[0]}:${game.goalEvents.at(-1)?.score[1]}`,'1:0','penalty goal is recorded in goalEvents');
  assert.equal(game.penalty,null,'goal clears penalty mode before kickoff');
  forcedRandom=null;
}
{
  t.startMatch();const game=t.game();
  t.beginPenaltyKick(1);assert.equal(game.penalty.side,1);
  forcedRandom=.5; // goalkeeper dives to the shot's target.
  advance(1.5);
  assert.equal(game.penalty,null,'AI penalty is shot automatically and resolves');
  assert.equal(game.score[1],0,'AI penalty can be saved');
  forcedRandom=null;
}
{
  t.startMatch();const game=t.game(),p=game.players[6],defender=game.players[17];
  for(const other of game.players.filter(player=>player.side===1)){other.x=30;other.y=70;}
  p.x=0;p.y=11;defender.x=1;defender.y=11;
  game.ball.owner=p;game.ball.x=p.x;game.ball.y=p.y;game.elapsed=20;
  forcedRandom=0;t.updateMatch(.05);
  assert.equal(game.penalty?.side,0,'an illegal defensive challenge inside the area gives the attacker a penalty');
  forcedRandom=null;
}
{
  const savedRound=storage.get('kkoma-cup-round');t.showTeams('cup');t.startMatch();const game=t.game();
  game.period=2;game.attackDir=1;game.elapsed=149.9;
  assert.equal(t.beginPenaltyKick(0),true,'a late match penalty starts before full time');
  game.penalty.phase='flight';game.penalty.kickedAt=game.elapsed;game.penalty.saveChecked=true;
  game.ball.owner=null;game.ball.x=0;game.ball.y=95;game.ball.vx=80;game.ball.vy=50;
  t.updateMatch(.25);assert.equal(game.restart?.kind,'goalKick','late miss finishes before the cup shootout starts');
  t.updateMatch(.02);
  assert.equal(t.appScreen(),'match','a resolved tied match starts a playable shootout');
  assert.ok(game.shootoutState,'resolved late penalty does not block the new cup shootout');
  assert.equal(game.shootout,null,'no automatic shootout score is fabricated');
  storage.set('kkoma-cup-round',savedRound);t.showTeams('practice');
}

{
  t.showTeams('practice');
  assert.match(t.screen.innerHTML,/data-difficulty="normal"/,'normal difficulty is selectable');
  assert.match(t.screen.innerHTML,/data-difficulty="hard"/,'Hard is selectable');
  assert.match(t.screen.innerHTML,/data-difficulty="hell"/,'Hell is selectable');
  const modes=['normal','hard','hell'];
  const movement=[];
  for(const name of modes){
    listeners.screen.click({target:{closest:selector=>selector==='[data-difficulty]'?{dataset:{difficulty:name}}:null}});
    assert.equal(storage.get('kkoma-ai-mode-v1'),JSON.stringify(name),'difficulty preference is stored');
    t.startMatch();const match=t.game(),opponent=match.players[17];
    assert.equal(match.aiMode,name,'game uses the selected AI level');
    assert.equal(t.AI_MODES[name].score,[10,40,60][modes.indexOf(name)],'AI level rubric is visible');
    movement.push(opponent.speed/(6.4*match.away.rating.speed));
    assert.ok(Math.abs(match.players[6].speed/(6.4*match.home.rating.speed)-1)<1e-10,'user player speed is preserved');
  }
  assert.ok(movement[0]<movement[1]&&movement[1]<movement[2],'Hard and Hell have modestly higher AI movement');
  assert.ok(t.AI_MODES.hard.thinking>t.AI_MODES.hell.thinking,'Hell makes decisions sooner');
  assert.ok(t.AI_MODES.hard.pressure>t.AI_MODES.normal.pressure&&t.AI_MODES.hell.pressure>t.AI_MODES.hard.pressure,'pressure increases by mode');
  assert.ok(t.AI_MODES.hard.precision<t.AI_MODES.normal.precision&&t.AI_MODES.hell.precision<t.AI_MODES.hard.precision,'Hell has the narrowest shooting spread');
  listeners.screen.click({target:{closest:selector=>selector==='[data-difficulty]'?{dataset:{difficulty:'hell'}}:null}});
  t.startTutorialExercise('pass','single');
  const tutorial=t.game(),tutorialAway=tutorial.players[17];
  assert.equal(tutorial.aiMode,'normal','tutorial uses the original AI settings');
  assert.ok(Math.abs(tutorialAway.speed/(6.4*tutorial.away.rating.speed)-1.05)<1e-10,'tutorial opponent retains original speed');
  listeners.screen.click({target:{closest:selector=>selector==='[data-difficulty]'?{dataset:{difficulty:'normal'}}:null}});
  t.showTeams('practice');
}
{
  t.setCupRound(0);t.showTeams('cup');t.startMatch();
  const match=t.game(),cupBefore=storage.get('kkoma-cup-round');
  match.elapsed=150;t.finishMatch();
  assert.ok(match.shootoutState,'0:0 opens the shootout');
  assert.equal(match.score[0],0,'regular time score stays 0:0');
  assert.equal(storage.get('kkoma-cup-round'),cupBefore,'cup round is not saved before shootout resolution');
  t.finishShootoutKick(false);
  match.elapsed=match.shootoutState.nextAt;t.advanceShootout();
  assert.equal(match.penalty?.side,1,'the away team takes the next shot');
  assert.match(t.screen.innerHTML,/data-action="shootout-dive"/,'goalkeeper has left/center/right controls');
  t.pauseGame();clickAction('resume');
  assert.match(t.screen.innerHTML,/data-action="shootout-dive"/,'keeper direction controls survive pause and resume');
  assert.match(t.screen.innerHTML,/data-action="shootout-pause"/,'keeper can pause from the overlay');
  assert.equal(t.chooseShootoutDive(-1),true,'left dive can be selected');
  assert.equal(match.shootoutState.diveX,-6,'chosen left dive affects save coordinates');
  assert.equal(t.chooseShootoutDive(1),false,'goalkeeper direction cannot be changed once chosen');
  match.elapsed=match.penalty.readyAt;t.updateMatch(.02);
  assert.equal(match.penalty?.phase,'flight','the opponent takes a real shot after goalkeeper choice');
}
{
  forcedRandom=.5;t.setCupRound(0);t.showTeams('cup');t.startMatch();const match=t.game();t.beginShootout();
  const runUntilAttempt=(side,count)=>{for(let frame=0;frame<80&&match.shootoutState?.attempts[side]===count;frame++)t.updateMatch(.05);assert.equal(match.shootoutState?.attempts[side],count+1,`side ${side} kick resolves through the real penalty trajectory`);};
  assert.equal(t.shootPenaltyKick(match.penalty.shooter,6),true,'home shootout accepts a real aimed shot');runUntilAttempt(0,0);
  assert.equal(match.shootoutState.goals[0],1,'home shot past the goalkeeper scores in the shootout');
  match.elapsed=match.shootoutState.nextAt;t.advanceShootout();assert.equal(t.chooseShootoutDive(0),true,'center dive can be selected');
  match.elapsed=match.penalty.readyAt;t.updateMatch(.02);runUntilAttempt(1,0);
  assert.equal(match.shootoutState.goals[1],0,'center dive saves the centered AI shot');
  match.elapsed=match.shootoutState.nextAt;t.advanceShootout();t.shootPenaltyKick(match.penalty.shooter,13);runUntilAttempt(0,1);
  assert.equal(match.shootoutState.goals[0],1,'wide home shot is recorded as a miss');
  match.elapsed=match.shootoutState.nextAt;t.advanceShootout();assert.equal(t.chooseShootoutDive(-1),true,'left dive can be selected');
  match.elapsed=match.penalty.readyAt;t.updateMatch(.02);runUntilAttempt(1,1);
  assert.equal(match.shootoutState.goals[1],1,'AI scores when its centered shot escapes the chosen left dive');
  forcedRandom=null;
}
{
  t.setCupRound(0);t.showTeams('cup');t.startMatch();
  const match=t.game(),before=storage.get('kkoma-cup-round');
  t.beginShootout();
  const wins=[true,false,true,false,true,false];
  for(const made of wins){
    assert.ok(match.penalty);
    t.finishShootoutKick(made);
    if(match.shootoutState){match.elapsed=match.shootoutState.nextAt;t.advanceShootout();}
  }
  assert.deepEqual([...match.shootout],[3,0],'early decisive 3:0 resolves after only six attempts');
  assert.equal(match.ended,true,'no needless remaining kicks after early win');
  assert.equal(storage.get('kkoma-cup-round'),String(match.round+1),'cup progress advances after the actual shootout win');
}
{
  t.setCupRound(0);t.showTeams('cup');t.startMatch();const match=t.game();
  t.beginShootout();
  const sequence=[...Array(10).fill(true),true,false];
  for(let turn=0;turn<sequence.length;turn++){
    assert.ok(match.penalty,'sudden death attempt exists');
    t.finishShootoutKick(sequence[turn]);
    if(turn===10)assert.ok(match.shootoutState,'the opponent must answer the first sudden-death kick');
    if(match.shootoutState){match.elapsed=match.shootoutState.nextAt;t.advanceShootout();}
  }
  assert.deepEqual([...match.shootout],[6,5],'5:5 after five rounds extends to sudden death');
  assert.equal(match.ended,true,'first unequal sudden-death pair finishes the shootout');
  assert.equal(match.goalEvents.length,0,'shootout goals do not alter regular match goal events');
  assert.deepEqual([...match.score],[0,0],'shootout goals do not affect regular time score');
}
{
  const simulate=(level,seed)=>{
    simulationSeed=seed;
    listeners.screen.click({target:{closest:selector=>selector==='[data-difficulty]'?{dataset:{difficulty:level}}:null}});
    t.showTeams('practice');t.startMatch();
    const match=t.game(),lastActions=new Map();let possessionFrames=0,passes=0,shots=0,frameCount=0;
    for(let frame=0;frame<3002&&!match.ended;frame++){
      t.updateMatch(.05);
      frameCount++;
      if(match.ball.owner?.side===1)possessionFrames++;
      for(const player of match.players){
        if(player.side!==1||!player.actionStartedAt||lastActions.get(player)!==undefined&&lastActions.get(player)===player.actionStartedAt)continue;
        lastActions.set(player,player.actionStartedAt);
        if(player.shotUntil>player.actionStartedAt)shots++;else passes++;
      }
    }
    assert.ok(match.ended&&Math.abs(match.elapsed-150)<1e-8,`${level} simulation reaches full-time at 150 seconds (ended=${match.ended}, elapsed=${match.elapsed})`);
    return {possession:Math.round(possessionFrames*100/frameCount),passes,shots,goals:match.score[1]};
  };
  const summaries={};
  for(const level of ['normal','hard','hell']){
    const games=[1,2,3].map(seed=>simulate(level,seed));
    summaries[level]=Object.fromEntries(['possession','passes','shots','goals'].map(key=>[key,Math.round(games.reduce((sum,result)=>sum+result[key],0)/games.length)]));
  }
  simulationSeed=null;
  console.log(`AI simulation averages (3 seeds; targets are not scores): ${JSON.stringify(summaries)}`);
  t.showTeams('practice');
}
{
  const meanShotError={};
  for(const level of ['normal','hard','hell']){
    let total=0;
    for(let seed=1;seed<=30;seed++){
      simulationSeed=seed;listeners.screen.click({target:{closest:selector=>selector==='[data-difficulty]'?{dataset:{difficulty:level}}:null}});t.showTeams('practice');t.startMatch();
      const match=t.game(),shooter=match.players.find(player=>player.side===1&&player.role==='FW');
      shooter.x=0;shooter.y=96;shooter.nextDecisionAt=0;match.ball.owner=shooter;match.ball.x=0;match.ball.y=96;
      for(const defender of match.players.filter(player=>player.side===0)){defender.x=29;defender.y=50;}
      const prior=shooter.actionStartedAt;t.updateMatch(.05);
      assert.ok(shooter.shotUntil>prior,'the fixed close-range lane produces an AI shot');
      total+=Math.abs(match.ball.x+(105-match.ball.y)*match.ball.vx/match.ball.vy);
    }
    meanShotError[level]=Number((total/30).toFixed(2));
  }
  simulationSeed=null;
  assert.ok(meanShotError.normal>meanShotError.hard&&meanShotError.hard>meanShotError.hell,'Hell AI aims closer to center than Hard in repeated fixed shots');
  console.log(`AI fixed-shot mean horizontal aim error (lower is more accurate; 30 seeds): ${JSON.stringify(meanShotError)}`);
}
function tapAt(point) {
  listeners.canvas.pointerdown(event(point.x,point.y,stamp));
  listeners.canvas.pointerup(event(point.x,point.y,stamp+80));
  stamp+=500;id++;
}
{
  t.showTeams('practice');
  const {game,p,mate}=setup(0,55,14,40);
  tapAt(t.project(-18,55));
  assert.equal(game.ball.owner,p,'an empty tap keeps the ball');
  tapAt(t.project(mate.x,mate.y));
  assert.equal(game.ball.lastKicker,p,'tapping a teammate kicks the ball');
  advance(.8);
  assert.equal(game.ball.owner,mate,'the selected teammate meets the tap pass');
}
for(const dir of [-1,1]){
  const {game}=setup(0,dir<0?18:87,23,50,dir);
  tapAt(t.project(6,dir<0?0:105));advance(.55);
  assert.equal(game.score[0],1,'a tap on the attacking goal shoots in both halves');
}
{
  const saved=[...storage];
  t.showHome();clickAction('rush');
  const game=t.game();
  assert.equal(t.playersInPlay().length,2,'one-on-one opening');
  t.pauseGame();advance(2);assert.equal(game.elapsed,0);
  clickAction('resume');
  tapAt(t.project(7,0));advance(.7);
  assert.deepEqual([...game.rush.results],[true],'first attack earns a star');
  advance(1.1);assert.equal(t.playersInPlay().length,4);
  const mate=game.players[9];
  tapAt(t.project(mate.x,mate.y));advance(1);
  assert.equal(game.ball.owner,mate,'rush teammate receives the ball');
  game.elapsed=game.rush.until;advance(1.3);
  assert.equal(t.playersInPlay().length,6);
  game.ball.owner=game.players[12];advance(1.3);
  assert.equal(t.appScreen(),'result');
  assert.deepEqual([...game.rush.results],[true,false,false],'three attempts including timeout and turnover');
  clickAction('rush');assert.equal(t.game().rush.results.length,0);
  listeners.back({type:'click'});
  assert.equal(t.musicState().mode,'menu','home button restores menu music after a rush retry');
  assert.deepEqual([...storage],saved,'rush leaves saved settings and cup intact');
  t.showTeams('practice');t.startMatch();assert.equal(t.playersInPlay().length,22);
}
console.log('PASS: mobile controls, tutorials, offside, penalties, 5% AI speed, keeper restarts, randomized music, sprites, and cup journey records');
