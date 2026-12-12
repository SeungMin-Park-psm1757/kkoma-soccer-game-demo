(() => {
  'use strict';

  const FAST={speed:1.04,pass:.98,shot:.98}, PASS={speed:.98,pass:1.04,shot:.98};
  const SHOT={speed:.98,pass:.98,shot:1.04}, BALANCED={speed:1,pass:1,shot:1};
  const TEAM_PROFILES = {
    '아르헨티나': {rating:{speed:1,pass:1.02,shot:1.04},kit:{primary:'#8ecdf4',secondary:'#ffffff',shorts:'#111111',socks:'#ffffff',trim:'#ffffff',gkPrimary:'#52c46b'}},
    '브라질': {rating:{speed:1.04,pass:1,shot:1.02},kit:{primary:'#f7d927',secondary:'#1e8f4d',shorts:'#2457a6',socks:'#ffffff',trim:'#1e8f4d',gkPrimary:'#5b5b5b'}},
    '프랑스': {rating:{speed:1.03,pass:.99,shot:1.03},kit:{primary:'#244ea8',secondary:'#ffffff',shorts:'#183a7b',socks:'#d93a47',trim:'#ffffff',gkPrimary:'#f0a536'}},
    '독일': {rating:{speed:.98,pass:1.04,shot:.99},kit:{primary:'#f4f4f4',secondary:'#171717',shorts:'#171717',socks:'#f4f4f4',trim:'#d7b445',gkPrimary:'#49a061'}},
    '스페인': {rating:{speed:.98,pass:1.05,shot:.97},kit:{primary:'#c92d35',secondary:'#f0c83f',shorts:'#243a74',socks:'#c92d35',trim:'#f0c83f',gkPrimary:'#72a94c'}},
    '포르투갈': {rating:{speed:1.01,pass:.98,shot:1.05},kit:{primary:'#b61f33',secondary:'#236c43',shorts:'#2f6245',socks:'#b61f33',trim:'#e6c84c',gkPrimary:'#d7d7d7'}},
    '대한민국': {rating:{speed:1.03,pass:1.01,shot:1.00},kit:{primary:'#e7263f',secondary:'#111111',shorts:'#e7263f',socks:'#e7263f',trim:'#ffffff',gkPrimary:'#f2c534'}},
    '일본': {rating:{speed:1.02,pass:1.03,shot:.99},kit:{primary:'#2450a4',secondary:'#ffffff',shorts:'#173a7c',socks:'#2450a4',trim:'#ffffff',gkPrimary:'#f2c534'}},
    '잉글랜드': {rating:{speed:.99,pass:1,shot:1.03},kit:{primary:'#f5f5f5',secondary:'#233b70',shorts:'#233b70',socks:'#f5f5f5',trim:'#d94752',gkPrimary:'#5a8f5a'}},
    '크로아티아': {rating:PASS,kit:{primary:'#f5f5f5',secondary:'#d8464b',shorts:'#28519a',socks:'#ffffff',trim:'#d8464b',gkPrimary:'#5a8f5a'}},
    '네덜란드': {rating:FAST,kit:{primary:'#ef7a26',secondary:'#111111',shorts:'#ef7a26',socks:'#ef7a26',trim:'#111111',gkPrimary:'#58a764'}},
    '우루과이': {rating:SHOT,kit:{primary:'#79c5ed',secondary:'#111111',shorts:'#111111',socks:'#79c5ed',trim:'#ffffff',gkPrimary:'#e8c640'}},
    '벨기에': {rating:SHOT,kit:{primary:'#d73c43',secondary:'#111111',shorts:'#111111',socks:'#d73c43',trim:'#e8c43b',gkPrimary:'#5a8f5a'}},
    '이탈리아': {rating:PASS,kit:{primary:'#2f69bd',secondary:'#ffffff',shorts:'#ffffff',socks:'#2f69bd',trim:'#ffffff',gkPrimary:'#5a8f5a'}},
    '미국': {rating:BALANCED,kit:{primary:'#f1f3f8',secondary:'#d53b4c',shorts:'#233d78',socks:'#f1f3f8',trim:'#233d78',gkPrimary:'#e7a843'}},
    '멕시코': {rating:PASS,kit:{primary:'#25804c',secondary:'#ffffff',shorts:'#f1f1e8',socks:'#c64043',trim:'#c64043',gkPrimary:'#e4bd43'}},
    '캐나다': {rating:FAST,kit:{primary:'#d83f4a',secondary:'#ffffff',shorts:'#d83f4a',socks:'#d83f4a',trim:'#ffffff',gkPrimary:'#e6b74c'}},
    '콜롬비아': {rating:SHOT,kit:{primary:'#e8c53c',secondary:'#203c75',shorts:'#203c75',socks:'#d94d4d',trim:'#d94d4d',gkPrimary:'#7654b9'}},
    '칠레': {rating:BALANCED,kit:{primary:'#da4148',secondary:'#ffffff',shorts:'#234581',socks:'#f5f5f5',trim:'#ffffff',gkPrimary:'#e6b74c'}},
    '스위스': {rating:PASS,kit:{primary:'#d94349',secondary:'#ffffff',shorts:'#f5f5f5',socks:'#d94349',trim:'#ffffff',gkPrimary:'#7663b9'}},
    '스웨덴': {rating:PASS,kit:{primary:'#e9c746',secondary:'#2f67ab',shorts:'#2f67ab',socks:'#e9c746',trim:'#2f67ab',gkPrimary:'#8952aa'}},
    '덴마크': {rating:BALANCED,kit:{primary:'#cf3c46',secondary:'#ffffff',shorts:'#ffffff',socks:'#cf3c46',trim:'#ffffff',gkPrimary:'#eba643'}},
    '노르웨이': {rating:FAST,kit:{primary:'#d5444d',secondary:'#224279',shorts:'#f5f5f5',socks:'#224279',trim:'#ffffff',gkPrimary:'#e6bb48'}},
    '폴란드': {rating:SHOT,kit:{primary:'#f5f4f0',secondary:'#d8474e',shorts:'#d8474e',socks:'#f5f4f0',trim:'#d8474e',gkPrimary:'#7959b6'}},
    '튀르키예': {rating:SHOT,kit:{primary:'#d7434b',secondary:'#ffffff',shorts:'#d7434b',socks:'#d7434b',trim:'#ffffff',gkPrimary:'#e4b84a'}},
    '모로코': {rating:FAST,kit:{primary:'#c93e47',secondary:'#268555',shorts:'#268555',socks:'#c93e47',trim:'#f1e4b4',gkPrimary:'#e4b84a'}},
    '세네갈': {rating:FAST,kit:{primary:'#f1f1e8',secondary:'#33945d',shorts:'#f1f1e8',socks:'#33945d',trim:'#e3bd45',gkPrimary:'#8d58b6'}},
    '나이지리아': {rating:FAST,kit:{primary:'#3ba470',secondary:'#ffffff',shorts:'#f5f5ee',socks:'#3ba470',trim:'#ffffff',gkPrimary:'#e2b144'}},
    '가나': {rating:SHOT,kit:{primary:'#f3f1e4',secondary:'#d74c4d',shorts:'#f3f1e4',socks:'#f3f1e4',trim:'#e7bf4e',gkPrimary:'#7654b9'}},
    '카메룬': {rating:SHOT,kit:{primary:'#27844d',secondary:'#d64648',shorts:'#d64648',socks:'#e2c149',trim:'#e2c149',gkPrimary:'#8255ad'}},
    '이집트': {rating:PASS,kit:{primary:'#cf3e47',secondary:'#f3f2ec',shorts:'#1d2733',socks:'#1d2733',trim:'#f3f2ec',gkPrimary:'#e4bd48'}},
    '남아공': {rating:FAST,kit:{primary:'#e8c746',secondary:'#27834e',shorts:'#27834e',socks:'#e8c746',trim:'#27834e',gkPrimary:'#8058b4'}},
    '호주': {rating:FAST,kit:{primary:'#edc83d',secondary:'#27824f',shorts:'#27824f',socks:'#edc83d',trim:'#27824f',gkPrimary:'#7d5db4'}},
    '이란': {rating:PASS,kit:{primary:'#f3f2eb',secondary:'#3a9a6a',shorts:'#f3f2eb',socks:'#f3f2eb',trim:'#d6494c',gkPrimary:'#e6b84a'}},
    '사우디': {rating:PASS,kit:{primary:'#f2f3ec',secondary:'#278453',shorts:'#f2f3ec',socks:'#f2f3ec',trim:'#278453',gkPrimary:'#ddae45'}},
    '카타르': {rating:BALANCED,kit:{primary:'#923a5c',secondary:'#f4f0eb',shorts:'#923a5c',socks:'#923a5c',trim:'#f4f0eb',gkPrimary:'#deb746'}},
    '코스타리카': {rating:FAST,kit:{primary:'#d4454b',secondary:'#24467f',shorts:'#24467f',socks:'#f3f2eb',trim:'#f3f2eb',gkPrimary:'#e0b646'}},
    '에콰도르': {rating:SHOT,kit:{primary:'#e8c539',secondary:'#284f94',shorts:'#284f94',socks:'#d4494a',trim:'#d4494a',gkPrimary:'#8356b4'}},
    '파라과이': {rating:BALANCED,kit:{primary:'#f3f2eb',secondary:'#d34d55',shorts:'#244984',socks:'#244984',trim:'#d34d55',gkPrimary:'#e2b647'}},
    '베네수엘라': {rating:PASS,kit:{primary:'#9a3e5c',secondary:'#e6c64d',shorts:'#9a3e5c',socks:'#9a3e5c',trim:'#e6c64d',gkPrimary:'#4e9e6c'}},
    '세르비아': {rating:SHOT,kit:{primary:'#d44950',secondary:'#f5f2ed',shorts:'#244580',socks:'#f5f2ed',trim:'#f5f2ed',gkPrimary:'#e2b74b'}},
    '우크라이나': {rating:FAST,kit:{primary:'#e6c944',secondary:'#2a75ba',shorts:'#2a75ba',socks:'#e6c944',trim:'#2a75ba',gkPrimary:'#8058b5'}},
    '그리스': {rating:PASS,kit:{primary:'#f3f4f2',secondary:'#3380c4',shorts:'#3380c4',socks:'#f3f4f2',trim:'#3380c4',gkPrimary:'#e7b84b'}},
    '오스트리아': {rating:BALANCED,kit:{primary:'#d5484d',secondary:'#f5f3ee',shorts:'#f5f3ee',socks:'#d5484d',trim:'#f5f3ee',gkPrimary:'#e2b249'}},
    '체코': {rating:SHOT,kit:{primary:'#d44950',secondary:'#2b5599',shorts:'#2b5599',socks:'#d44950',trim:'#f4f1eb',gkPrimary:'#e4b64c'}},
    '슬로베니아': {rating:PASS,kit:{primary:'#f3f3ee',secondary:'#4b95c7',shorts:'#4b95c7',socks:'#f3f3ee',trim:'#4b95c7',gkPrimary:'#e1b448'}},
    '자메이카': {rating:FAST,kit:{primary:'#e8c846',secondary:'#168a56',shorts:'#151b1c',socks:'#e8c846',trim:'#151b1c',gkPrimary:'#8356b4'}},
    '아이슬란드': {rating:BALANCED,kit:{primary:'#3376c1',secondary:'#f2f2ed',shorts:'#3376c1',socks:'#3376c1',trim:'#d44950',gkPrimary:'#e2b54b'}}
  };

  function colorDistance(a,b) {
    const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
    const x=rgb(a),y=rgb(b);
    return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]);
  }

  function awayKitFor(kit) {
    const light=colorDistance(kit.primary,'#ffffff')<colorDistance(kit.primary,'#20335d');
    const base=light?'#20335d':'#f5f3ed';
    return {primary:base,secondary:kit.primary,shorts:base,socks:base,trim:light?'#f5f3ed':'#20335d',gkPrimary:kit.gkPrimary};
  }

  function matchKits(home,away) {
    const first=home.kit;
    const second=colorDistance(first.primary,away.kit.primary)<125?away.awayKit:away.kit;
    const keeper=kit=>{
      const shirt=[kit.gkPrimary,'#ecb446','#8756b3','#42b8aa'].find(color=>
        colorDistance(color,first.primary)>100&&colorDistance(color,second.primary)>100);
      return {...kit,gkPrimary:shirt||'#ecb446'};
    };
    return [keeper(first),keeper(second)];
  }

  const SPRITE_KEYS={'대한민국':'korea'};

  const countries = [
    ['🇦🇷','아르헨티나','#62b4ff'],['🇧🇷','브라질','#f5cf35'],['🇫🇷','프랑스','#2261d6'],['🇩🇪','독일','#e4b441'],
    ['🇪🇸','스페인','#df3434'],['🇵🇹','포르투갈','#16874b'],['🇰🇷','대한민국','#ffffff'],['🇯🇵','일본','#e9424d'],
    ['🇺🇸','미국','#397bd2'],['🇲🇽','멕시코','#188354'],['🇨🇦','캐나다','#df4052'],['🇺🇾','우루과이','#73bce9'],
    ['🇨🇴','콜롬비아','#e6ba28'],['🇨🇱','칠레','#d73a42'],['🇳🇱','네덜란드','#f07d2e'],['🇧🇪','벨기에','#e64d4d'],
    ['🇭🇷','크로아티아','#f05458'],['🇮🇹','이탈리아','#319a68'],['🇬🇧','잉글랜드','#eeeeee'],['🇨🇭','스위스','#d93636'],
    ['🇸🇪','스웨덴','#3180dc'],['🇩🇰','덴마크','#df4247'],['🇳🇴','노르웨이','#e94c4f'],['🇵🇱','폴란드','#eeeeee'],
    ['🇹🇷','튀르키예','#d94b55'],['🇲🇦','모로코','#d94b55'],['🇸🇳','세네갈','#39a864'],['🇳🇬','나이지리아','#49a863'],
    ['🇬🇭','가나','#e9c53c'],['🇨🇲','카메룬','#4ca75e'],['🇪🇬','이집트','#d94a45'],['🇿🇦','남아공','#43a477'],
    ['🇦🇺','호주','#3976c7'],['🇮🇷','이란','#45a66b'],['🇸🇦','사우디','#55a66b'],['🇶🇦','카타르','#9e526e'],
    ['🇨🇷','코스타리카','#e64b51'],['🇪🇨','에콰도르','#e2be34'],['🇵🇾','파라과이','#e34f56'],['🇻🇪','베네수엘라','#e9be37'],
    ['🇷🇸','세르비아','#de4a51'],['🇺🇦','우크라이나','#e5c943'],['🇬🇷','그리스','#397dcc'],['🇦🇹','오스트리아','#df4e52'],
    ['🇨🇿','체코','#df5053'],['🇸🇮','슬로베니아','#3980c8'],['🇯🇲','자메이카','#42a366'],['🇮🇸','아이슬란드','#4b82d5']
  ].map(([flag,name,color],id)=>{
    const profile=TEAM_PROFILES[name];
    return {
      id,flag,name,color,
      rating:profile.rating,kit:profile.kit,awayKit:awayKitFor(profile.kit),
      spriteKey:SPRITE_KEYS[name]||null
    };
  });

  const canvas = document.querySelector('#pitch');
  const ctx = canvas.getContext('2d');
  const screen = document.querySelector('#screen');
  const tutorialOverlay = document.querySelector('#tutorial-overlay');
  const hud = document.querySelector('#hud');
  const hint = document.querySelector('#hint');
  const dragHint = document.querySelector('#drag-hint');
  const directionHint = document.querySelector('#attack-direction');
  const tackleButton = document.querySelector('#tackle-button');
  const $ = (selector) => document.querySelector(selector);
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
  const random = (min,max) => min + Math.random() * (max-min);
  const fieldBounds={minX:-33,maxX:33,minY:1,maxY:104};
  const roundNames = ['32강','16강','8강','4강','결승'];
  const formation = [
    [0,0,5.2,'GK'],[-22,25,5.5,'DF'],[-8,19,5.8,'DF'],[8,19,5.8,'DF'],[22,25,5.5,'DF'],
    [-19,49,6.2,'MF'],[-6,43,6.4,'MF'],[7,43,6.4,'MF'],[19,49,6.2,'MF'],[-9,70,6.7,'FW'],[9,70,6.7,'FW']
  ];
  const store = {
    get(key,fallback) { try { const v=localStorage.getItem(key); return v===null?fallback:JSON.parse(v); } catch { return fallback; } },
    set(key,value) { try { localStorage.setItem(key,JSON.stringify(value)); } catch {} }
  };
  const CUP_JOURNEY_KEY='kkoma-cup-journey-v1';

  function readCupJourney() {
    const saved=store.get(CUP_JOURNEY_KEY,null);
    if(!saved||saved.version!==1||!saved.current||!Number.isInteger(saved.current.startedRound)||saved.current.startedRound<0||saved.current.startedRound>4||!Array.isArray(saved.current.wins))return null;
    const validWins=(results,minimumRound=0)=>{
      const wins=[],seen=new Set();
      for(const result of results){
        if(!Number.isInteger(result?.round)||result.round<minimumRound||result.round>4||seen.has(result.round))continue;
        const home=countries[result.homeId],away=countries[result.awayId];
        if(!home||!away||home.id===away.id||!Array.isArray(result.score)||result.score.length!==2||!result.score.every(score=>Number.isInteger(score)&&score>=0))continue;
        const shootout=result.shootout===null?null:Array.isArray(result.shootout)&&result.shootout.length===2&&result.shootout.every(score=>Number.isInteger(score)&&score>=0)?[...result.shootout]:null;
        if(result.shootout!==null&&!shootout)continue;
        if(!(result.score[0]>result.score[1]||(result.score[0]===result.score[1]&&shootout&&shootout[0]>shootout[1])))continue;
        const rawEvents=Array.isArray(result.goalEvents)?result.goalEvents:[],goalEvents=[];
        let eventScore=[0,0],lastElapsed=-1,validEvents=rawEvents.length>0;
        for(const goal of rawEvents){
          if(!Number.isFinite(goal?.elapsed)||goal.elapsed<lastElapsed||goal.elapsed>150||![0,1].includes(goal.side)||!Array.isArray(goal.score)||goal.score.length!==2){validEvents=false;break;}
          eventScore[goal.side]++;lastElapsed=goal.elapsed;
          if(goal.score[0]!==eventScore[0]||goal.score[1]!==eventScore[1]){validEvents=false;break;}
          goalEvents.push({elapsed:goal.elapsed,side:goal.side,score:[...goal.score]});
        }
        if(!validEvents||eventScore[0]!==result.score[0]||eventScore[1]!==result.score[1])goalEvents.length=0;
        wins.push({round:result.round,homeId:home.id,awayId:away.id,score:[...result.score],shootout,goalEvents});seen.add(result.round);
      }
      return wins.sort((a,b)=>a.round-b.round);
    };
    const wins=validWins(saved.current.wins,saved.current.startedRound);
    const champion=saved.lastChampion;
    const championWins=champion&&Array.isArray(champion.wins)?validWins(champion.wins):[];
    const finalWin=championWins.find(result=>result.round===4);
    const lastChampion=champion&&countries[champion.countryId]&&finalWin?.homeId===champion.countryId?{countryId:champion.countryId,wins:championWins,factId:typeof champion.factId==='string'?champion.factId:null}:null;
    return {version:1,current:{startedRound:saved.current.startedRound,completed:Boolean(saved.current.completed),wins},lastChampion};
  }

  let cupJourney=readCupJourney();
  function ensureCupJourney() {
    if(!cupJourney||cupRound<cupJourney.current.startedRound||cupJourney.current.completed){
      cupJourney={version:1,current:{startedRound:cupRound,completed:false,wins:[]},lastChampion:cupJourney?.lastChampion??null};
      store.set(CUP_JOURNEY_KEY,cupJourney);
    }
    return cupJourney;
  }

  function recordCupWin() {
    const journey=ensureCupJourney(),match=game;
    const result={round:match.round,homeId:match.home.id,awayId:match.away.id,score:[...match.score],shootout:match.shootout?[...match.shootout]:null,
      goalEvents:match.goalEvents.map(goal=>({elapsed:goal.elapsed,side:goal.side,score:[...goal.score]}))};
    const index=journey.current.wins.findIndex(item=>item.round===result.round);
    if(index<0)journey.current.wins.push(result);else journey.current.wins[index]=result;
    journey.current.wins.sort((a,b)=>a.round-b.round);
    store.set(CUP_JOURNEY_KEY,journey);
  }

  function completeCupJourney() {
    const journey=ensureCupJourney(),countryId=game.home.id,facts=window.KKOMA_ENDING_CONTENT?.facts||[];
    const localFact=facts.find(fact=>fact.countryId===countryId);
    const otherFact=facts.length?facts.find((fact,index)=>fact.countryId!==countryId&&index>=countryId%facts.length)||facts.find(fact=>fact.countryId!==countryId):null;
    journey.current.completed=true;
    journey.lastChampion={countryId,wins:journey.current.wins.map(result=>({...result,score:[...result.score],shootout:result.shootout?[...result.shootout]:null,goalEvents:result.goalEvents.map(goal=>({...goal,score:[...goal.score]}))})),factId:localFact?null:otherFact?.id||null};
    store.set(CUP_JOURNEY_KEY,journey);
    return journey.lastChampion;
  }

  function cupComparisons(wins) {
    const ranked=wins.map(result=>({...result,margin:result.score[0]-result.score[1]}));
    const lines=[];
    const comeback=ranked.find(result=>result.margin>0&&result.goalEvents.some(goal=>goal.score[0]<goal.score[1]));
    if(comeback)lines.push(`${roundNames[comeback.round]}에서 먼저 골을 내줬지만 끝에 이겼어!`);
    const most=ranked.reduce((best,result)=>!best||result.score[0]>best.score[0]?result:best,null);
    if(most&&most.score[0]>0&&ranked.length>1)lines.push(`${countries[most.awayId].name}전에서 가장 많은 ${most.score[0]}골을 넣었어!`);
    else if(most&&ranked.length===1)lines.push(most.shootout?`${countries[most.awayId].name}전은 승부차기로 이겼어!`:`${countries[most.awayId].name}전에서 ${most.score[0]}:${most.score[1]}로 이겼어!`);
    const clean=ranked.find(result=>result.score[1]===0);
    if(clean&&lines.length<2)lines.push(`${countries[clean.awayId].name}전은 상대에게 골을 내주지 않았어!`);
    const close=ranked.filter(result=>result.margin>0||result.shootout).reduce((best,result)=>!best||(result.shootout?0:result.margin)<(best.shootout?0:best.margin)?result:best,null);
    if(close&&lines.length<2&&!lines.some(line=>line.includes(countries[close.awayId].name)))lines.push(close.shootout?`${countries[close.awayId].name}전은 승부차기로 이겼어!`:`${countries[close.awayId].name}전은 한 골 차이였어!`);
    return lines.slice(0,2);
  }

  let endingSession=null,endingTimer=null;
  function showEnding(snapshot,index=0) {
    const content=window.KKOMA_ENDING_CONTENT,team=countries[snapshot.countryId];
    if(!team)return showHome();
    const facts=content?.facts||[],stories=content?.countryStories?.[team.id]||[
      {id:`fallback-${team.id}-1`,kind:'fiction',lines:['작은 공을 톡톡!','한 걸음씩 함께 가 보자.'],image:null},
      {id:`fallback-${team.id}-2`,kind:'fiction',lines:['친구에게 공을 건네!','둘이 뛰니 더 신나.'],image:null},
      {id:`fallback-${team.id}-3`,kind:'fiction',lines:['트로피가 반짝!','모두 함께 축하해.'],image:null}
    ],cards=[
      {title:`${team.flag} ${team.name} 우승!`,lines:['와! 네가 우리 팀을 이끌었구나!','트로피를 번쩍 들어 올려 보자!'],emoji:'🏆'},
      {title:'우승까지 만난 팀들',wins:snapshot.wins,lines:[snapshot.wins.length?`한 경기씩, 여기까지 왔네!`:'이번 경기 기록은 없지만 우승은 정말 멋져!'],emoji:'⚽'},
      {title:'우리 팀의 멋진 순간',lines:cupComparisons(snapshot.wins).length?cupComparisons(snapshot.wins):['점수와 상관없이 끝까지 함께 뛰었어!'],emoji:'✨'},
      ...stories.map(story=>{const fact=facts.find(item=>item.id===story.factId);return {title:fact?`${fact.player} 이야기`:`${team.name} 꼬마 선수 이야기`,lines:fact?.lines||story.lines,emoji:story.kind==='fact'?'🌟':'⚽',fact,image:fact?.image||story.image||null,imageAlt:fact?.imageAlt||story.imageAlt||''};})
    ];
    const localFact=facts.find(fact=>fact.countryId===team.id),extraFact=facts.find(fact=>fact.id===snapshot.factId);
    if(!localFact&&extraFact)cards.push({title:`${countries[extraFact.countryId].name}의 실제 축구 이야기`,lines:extraFact.lines,emoji:'🌟',fact:extraFact});
    cards.push({title:'오늘의 우승 이야기',lines:['오늘의 우승 이야기는 여기까지!','다음에는 어떤 팀과 놀아볼까?'],emoji:'🎉'});
    endingSession={snapshot,cards,index:Math.max(0,Math.min(index,cards.length-1))};
    appScreen='ending';clearPointer();lastTap=null;hud.classList.add('hidden');hint.classList.add('hidden');dragHint.classList.add('hidden');directionHint.classList.add('hidden');tackleButton.classList.add('hidden');tutorialOverlay.classList.add('hidden');
    renderEnding();
  }

  function renderEnding() {
    if(!endingSession)return;
    if(endingTimer!==null){clearTimeout(endingTimer);endingTimer=null;}
    const {cards,index}=endingSession,card=cards[index],wins=card.wins||[];
    const rows=wins.map(result=>`<li><span>${roundNames[result.round]} · ${countries[result.homeId].flag} ${countries[result.homeId].name} vs ${countries[result.awayId].flag} ${countries[result.awayId].name}</span><strong>${result.score[0]} : ${result.score[1]}${result.shootout?` · 승부차기 ${result.shootout[0]}:${result.shootout[1]}`:''}</strong></li>`).join('');
    const fact=card.fact?`<details class="ending-source"><summary>이야기 출처 · ${card.fact.eventYear}</summary><a href="${card.fact.sourceUrl}" target="_blank" rel="noopener noreferrer">${card.fact.sourceTitle} 원문 보기</a></details>`:'';
    const lines=card.lines.map(line=>`<p>${line}</p>`).join('');
    const image=typeof card.image==='string'&&card.image.startsWith('assets/ending/')&&!card.image.includes('..')?`<img class="ending-art" data-ending-image data-fallback="${card.emoji}" src="${card.image}" alt="${card.imageAlt||''}">`:card.emoji;
    const last=index===cards.length-1;
    screen.className='screen ending-screen';
    screen.innerHTML=`${last?'':'<button class="ending-skip" data-action="ending-skip">건너뛰기</button>'}<article class="panel ending-card${index===0?' celebrate':''}"><div class="ending-count" aria-live="polite">우승 이야기 · ${index+1}/${cards.length}</div><div class="ending-picture"${card.image?'':' aria-hidden="true"'}>${image}</div><h2 class="selection-title">${card.title}</h2>${rows?`<ol class="ending-results">${rows}</ol>`:''}<div class="ending-message">${lines}</div>${fact}<div class="ending-actions">${last?'<button class="game-button" data-action="cup-new">새 월드컵 시작</button><button class="game-button secondary" data-action="ending-replay">이야기 다시 보기</button><button class="game-button ghost" data-action="ending-home">메뉴로</button>':''}</div></article>`;
    if(!last)endingTimer=setTimeout(()=>{
      endingTimer=null;
      if(appScreen==='ending'&&endingSession){endingSession.index++;renderEnding();}
    },wins.length?7000:4800);
  }

  screen.addEventListener('error',event=>{
    const image=event.target;
    if(image?.matches?.('[data-home-mascot]')){
      const source=image.parentElement.querySelector('source');
      if(source)source.remove();else image.remove();
      return;
    }
    if(image?.matches?.('[data-ending-image]')){const picture=image.parentElement;image.remove();picture.textContent=image.dataset.fallback;picture.setAttribute('aria-hidden','true');}
  },true);

  const playerSprites={},playerImageCache=new Map(),uniformSpriteCache=new Map();
  const loadPlayerSprite=file=>{
    if(typeof file!=='string'||file.includes('..'))return null;
    if(!playerImageCache.has(file)){const image=new Image();image.src=`assets/players/${file}`;playerImageCache.set(file,image);}
    return playerImageCache.get(file);
  };
  fetch('assets/players/manifest.json').then(response=>response.json()).then(manifest=>{
    for(const [teamKey,teamManifest] of Object.entries(manifest||{})){
      if(teamKey==='commonArt'){
        playerSprites.common={
          uniformMask:loadPlayerSprite(teamManifest.uniformMask),maskRows:teamManifest.maskRows||{},
          field:Object.fromEntries(Object.entries(teamManifest.field||{}).map(([state,file])=>[state,loadPlayerSprite(file)]).filter(([,image])=>image)),
          goalkeeper:Object.fromEntries(Object.entries(teamManifest.goalkeeper||{}).map(([state,file])=>[state,loadPlayerSprite(file)]).filter(([,image])=>image))
        };
        continue;
      }
      const states={};
      for(const state of ['idle','run','kick','shot']){
        const mapping=teamManifest?.[state]||{};
        states[state]={
          field:(Array.isArray(mapping.field)?mapping.field:[]).map(loadPlayerSprite).filter(Boolean),
          goalkeeper:loadPlayerSprite(mapping.goalkeeper)
        };
      }
      const premium=teamManifest?.premium||{};
      states.premium={
        field:Object.fromEntries(Object.entries(premium.field||{}).map(([state,file])=>[state,loadPlayerSprite(file)]).filter(([,image])=>image)),
        goalkeeper:Object.fromEntries(Object.entries(premium.goalkeeper||{}).map(([state,file])=>[state,loadPlayerSprite(file)]).filter(([,image])=>image))
      };
      playerSprites[teamKey]=states;
    }
  }).catch(()=>{});

  function colorizeUniformPixels(source,mask,kit,goalkeeper) {
    const pixels=new Uint8ClampedArray(source);
    const hex=value=>[1,3,5].map(index=>parseInt(value.slice(index,index+2),16));
    const target=[hex(goalkeeper?kit.gkPrimary:kit.primary),hex(kit.shorts),hex(goalkeeper?kit.gkPrimary:kit.socks)];
    const base=[hex(goalkeeper?'#f2c52f':'#d92836'),hex('#1b2c50'),hex(goalkeeper?'#f2c52f':'#d92836')];
    const luma=color=>color[0]*.2126+color[1]*.7152+color[2]*.0722;
    for(let offset=0;offset<pixels.length;offset+=4){
      const originalLuma=pixels[offset]*.2126+pixels[offset+1]*.7152+pixels[offset+2]*.0722;
      for(let channel=0;channel<3;channel++){
        const weight=mask[offset+channel]/255;
        if(!weight)continue;
        const factor=clamp(originalLuma/luma(base[channel]),.28,1.38);
        for(let component=0;component<3;component++)pixels[offset+component]=Math.round(pixels[offset+component]*(1-weight)+target[channel][component]*factor*weight);
      }
    }
    return pixels;
  }

  function teamSprite(p,state) {
    const legacy=playerSprites[p.team?.spriteKey],mapping=legacy?.[state],premium=legacy?.premium;
    const premiumState=p.role==='GK'?(state==='save'?'save':'idle'):(state==='kick'?'pass':state);
    const common=playerSprites.common,commonState=p.role==='GK'?(state==='save'?'save':'idle'):(state==='kick'?'pass':state);
    const source=p.role==='GK'?common?.goalkeeper?.[commonState]:common?.field?.[commonState];
    const kit=game?.kits?.[p.side]||p.team?.kit;
    if(source?.complete&&source.naturalWidth>0&&common?.uniformMask?.complete&&common.uniformMask.naturalWidth>0&&kit){
      const row=common.maskRows[`${p.role==='GK'?'goalkeeper-':''}${commonState}`];
      const cacheKey=JSON.stringify([p.side,p.role,commonState,kit.primary,kit.shorts,kit.socks,kit.gkPrimary]);
      if(uniformSpriteCache.has(cacheKey))return uniformSpriteCache.get(cacheKey);
      if(Number.isInteger(row))try{
        const makeCanvas=document.createElement('canvas');makeCanvas.width=128;makeCanvas.height=136;
        const paint=makeCanvas.getContext('2d',{willReadFrequently:true}),maskCanvas=document.createElement('canvas');maskCanvas.width=128;maskCanvas.height=136;
        const maskContext=maskCanvas.getContext('2d',{willReadFrequently:true});
        paint.drawImage(source,0,0,128,136);maskContext.drawImage(common.uniformMask,0,row*136,128,136,0,0,128,136);
        const sourceData=paint.getImageData(0,0,128,136),maskData=maskContext.getImageData(0,0,128,136);
        sourceData.data.set(colorizeUniformPixels(sourceData.data,maskData.data,kit,p.role==='GK'));paint.putImageData(sourceData,0,0);
        makeCanvas.dataset.uniformSource=source.src;makeCanvas.dataset.teamPrimary=kit.primary;makeCanvas.dataset.teamShorts=kit.shorts;makeCanvas.dataset.teamSocks=kit.socks;makeCanvas.dataset.keeperColor=kit.gkPrimary;
        uniformSpriteCache.set(cacheKey,makeCanvas);return makeCanvas;
      }catch{}
    }
    if(!p.team?.spriteKey)return null;
    const premiumImage=p.role==='GK'?premium?.goalkeeper?.[premiumState]:premium?.field?.[premiumState];
    const image=premiumImage?.complete&&premiumImage.naturalWidth>0?premiumImage:p.role==='GK'?mapping?.goalkeeper:mapping?.field?.[p.index%3];
    return image?.complete&&image.naturalWidth>0?image:null;
  }

  let appScreen='home', selectedCountry=6, mode='practice', cupRound=Number(store.get('kkoma-cup-round',0))||0;
  let tutorialSeen=Boolean(store.get('kkoma-tutorial-done',false));
  let tutorialSession=null;
  let muted=Boolean(store.get('kkoma-muted',false)), size={w:0,h:0,dpr:1}, game=null, lastFrame=0, audioContext=null, cameraY=52.5;
  const musicTracks={menu:['assets/audio/menu/Soccer Dash Loop.mp3','assets/audio/menu/Soccer Dash Loop (Take 2).mp3'],match:['assets/audio/match/Kickoff Bounce.mp3','assets/audio/match/Pocket Pitch.mp3']};
  let musicAudio=null,musicMode=null;
  let pointer=null, lastTap=null, messageTimer=0;
  const DOUBLE_TAP_MS=460, TAP_MOVE_LIMIT=.035, PENALTY_AIM_LIMIT=13;
  const MIN_GESTURE_PIXELS=20, PASS_TARGET_RADIUS=32;

  function resize() {
    const rect=canvas.getBoundingClientRect(); size.w=rect.width; size.h=rect.height; size.dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(size.w*size.dpr); canvas.height=Math.round(size.h*size.dpr);
    ctx.setTransform(size.dpr,0,0,size.dpr,0,0);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  function ballLogo() {
    return `<svg class="ball-logo" viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id="leather" cx=".33" cy=".24" r=".77"><stop offset=".32" stop-color="#fff"/><stop offset=".75" stop-color="#deefff"/><stop offset="1" stop-color="#6da4de"/></radialGradient></defs>
      <circle cx="50" cy="50" r="47" fill="url(#leather)" stroke="#062351" stroke-width="4"/>
      <path d="M28 10L46 4L59 11L48 20L32 20ZM4 38L15 32L20 48L12 63L5 61ZM39 39L58 33L70 49L58 66L38 59ZM78 17L91 29L96 48L84 43L76 27ZM33 79L50 85L54 96L33 93L21 85ZM81 68L92 60L87 76L73 89L71 81Z" fill="#102b58"/>
      <path d="M45 41L40 18M17 46L43 49M44 57L32 82M56 60L78 74M63 48L85 39" fill="none" stroke="#37588a" stroke-width="2"/>
      <ellipse cx="28" cy="24" rx="16" ry="6" transform="rotate(-32 28 24)" fill="#fff" opacity=".55"/>
    </svg>`;
  }

  function logo() {
    return `<img class="home-mascot" data-home-mascot src="assets/ui/home-player-v1.webp" alt="" aria-hidden="true">`;
  }

  function showHome() {
    if(musicAudio)playMusic('menu');
    tutorialSession=null;tutorialOverlay.classList.add('hidden');appScreen='home';game=null;pointer=null;
    for(const element of [hud,hint,dragHint,directionHint,tackleButton])element.classList.add('hidden');
    ctx.clearRect(0,0,size.w,size.h);
    screen.className='screen menu-screen lobby';
    const champion=cupJourney?.lastChampion;
    screen.innerHTML=`<div class="cover">
      <h1 class="title">꼬마 축구 <b>월드컵</b></h1>
      <div class="key-art" aria-hidden="true"><div class="swoosh"></div>
        <picture><source srcset="assets/ui/striker.webp" type="image/webp">${logo()}</picture>
        ${ballLogo()}<i>✦</i><i>✦</i>
      </div>
      <div class="lobby-actions">
        <button class="game-button kick-off" data-action="team"><span class="play-arrow"></span>경기 시작</button>
        <button class="game-button rush-entry" data-action="rush"><span>ϟ</span> 골 러시 <small>15초 × 3번</small></button>
        <div class="lobby-pair">
          <button class="game-button" data-action="cup"><span>🏆</span>월드컵<small>${cupJourney?.current.completed?'우승 메뉴':roundNames[cupRound]+' 도전'}</small></button>
          <button class="game-button" data-action="tutorial"><img src="assets/players/korea/ai-v1/run.webp" alt="">조작 연습<small>한 손가락으로</small></button>
        </div>
        ${champion?'<button class="ending-history-link" data-action="ending-replay">지난 우승 이야기</button>':''}
      </div>
    </div>`;
  }

  const tutorialPages=[
    {id:'move',icon:'assets/players/korea/ai-v1/run.webp',title:'이동',body:'별까지 끌고 있어요'},
    {id:'pass',icon:'assets/players/korea/ai-v1/pass.webp',title:'패스',body:'친구 쪽으로 끌고 손을 떼요'},
    {id:'shot',icon:'assets/players/korea/ai-v1/shot.webp',title:'슛',body:'골대 쪽으로 끌고 손을 떼요'},
    {id:'tackle',icon:'assets/players/korea/ai-v1/tackle.webp',title:'태클',body:'공 가진 상대를 두 번 톡톡!'}
  ];

  function showTutorial(pendingMode=mode) {
    playMusic('menu');
    if(!tutorialSession||tutorialSession.pendingMode!==pendingMode)tutorialSession={pendingMode,flow:'menu',completed:[],stepIndex:0};
    else tutorialSession.flow='menu';
    tutorialSession.stepId=null;appScreen='tutorial'; game=null; pointer=null;tutorialOverlay.classList.add('hidden');hud.classList.add('hidden'); hint.classList.add('hidden'); dragHint.classList.add('hidden'); directionHint.classList.add('hidden');tackleButton.classList.add('hidden');
    ctx.clearRect(0,0,size.w,size.h);
    screen.className='screen menu-screen';
    screen.innerHTML=`<div class="panel tutorial-menu"><p class="tutorial-step">하나씩 해 보자! · ${tutorialSession.completed.length} / 4</p><h2 class="selection-title">조작 연습</h2><div class="tutorial-grid">${tutorialPages.map(page=>`<button class="tutorial-tile${tutorialSession.completed.includes(page.id)?' done':''}" data-action="tutorial-step" data-step="${page.id}" aria-label="${page.title} 연습${tutorialSession.completed.includes(page.id)?', 완료':''}"><img alt="" src="${page.icon}"><span>${page.title}</span>${tutorialSession.completed.includes(page.id)?'<span aria-hidden="true">✓</span>':''}</button>`).join('')}</div><button class="game-button ghost tutorial-penalty-entry" data-action="penalty-practice">⚽ 페널티킥 연습</button><div class="tutorial-menu-actions"><button class="game-button" data-action="tutorial-all">처음부터 연습</button><button class="game-button secondary" data-action="tutorial-start-match">바로 경기하기</button><button class="game-button ghost" data-action="tutorial-home">메뉴로</button></div></div>`;
  }

  // Three short attacks reuse the match's ball, collisions, defenders and keeper.
  function startRush() {
    mode='rush';startMatch();
    game.rush={results:[]};
    nextAttack();
  }

  function nextAttack() {
    const rush=game.rush,n=rush.results.length;
    resetPositions();
    const [x,y]=[[0,18],[-14,25],[15,32]][n];
    const places=[[6,x,y],[11,0,5]];
    if(n>0)places.push([9,-x*.65,y-7],[12,x*.6,y-10]);
    if(n===2)places.push([10,-18,29],[13,-4,15]);
    rush.active=places.map(([i,x,y])=>Object.assign(game.players[i],{x,y,homeX:x,homeY:y}));
    rush.until=game.elapsed+15;rush.nextAt=null;
    game.nextTackleAt=0;cameraY=18;setPossession(game.players[6]);
    toast(['골문 양쪽을 노려 봐!','친구를 톡 눌러 패스!','마지막 기회! 수비를 뚫어 봐!'][n],1500);
    updateHud();
  }

  function endAttack(scored,reason) {
    const rush=game.rush;
    if(rush.nextAt||game.ended)return;
    clearPointer();setPossession(null);game.penalty=null;
    rush.results.push(scored);
    if(scored){game.celebrationAt=game.elapsed;game.score[0]++;sfx('goal');}
    rush.nextAt=game.elapsed+1.15;
    toast(scored?'골! 별을 얻었어!':reason,1100);
    updateHud();
  }

  function finishRush() {
    game.ended=true;appScreen='result';playMusic('menu',true);
    for(const element of [hud,hint,directionHint,dragHint,tackleButton])element.classList.add('hidden');
    const goals=game.score[0];
    screen.className='screen';
    screen.innerHTML=`<div class="panel rush-result"><span class="badge">골 러시 · 세 번의 도전</span>
      <div class="rush-stars">${game.rush.results.map(ok=>ok?'★':'☆').join(' ')}</div>
      <h2 class="selection-title">${['한 번 더 해 볼까?','멋진 한 골!','두 골이나 넣었어!','해트트릭!'][goals]}</h2>
      <div class="button-stack"><button class="game-button" data-action="rush">다시 도전</button><button class="game-button ghost" data-action="home">메뉴로</button></div></div>`;
  }

  function beginPenaltyPractice() {
    mode='practice';startMatch();
    game.penaltyPractice=true;
    if(!beginPenaltyKick(0))showTutorial('practice');
  }

  function finishPenaltyPractice(message) {
    if(!game?.penaltyPractice)return false;
    clearPointer();lastTap=null;game.paused=true;appScreen='penalty-result';
    dragHint.classList.add('hidden');directionHint.classList.add('hidden');tackleButton.classList.add('hidden');
    screen.className='screen';
    screen.innerHTML=`<div class="panel tutorial-card"><div class="tutorial-emoji">⚽</div><h2 class="selection-title">${message}</h2><p>골대 쪽으로 끌고 손을 떼서 다시 해봐요.</p><div class="button-stack" style="margin:16px auto 0"><button class="game-button" data-action="penalty-again">한 번 더</button><button class="game-button ghost" data-action="penalty-menu">연습 메뉴</button></div></div>`;
    return true;
  }

  function startTutorialExercise(stepId,flow='single') {
    if(!tutorialPages.some(page=>page.id===stepId))return;
    if(!tutorialSession)tutorialSession={pendingMode:mode,flow,completed:[],stepIndex:0};
    tutorialSession.flow=flow;tutorialSession.stepId=stepId;tutorialSession.stepIndex=tutorialPages.findIndex(page=>page.id===stepId);tutorialSession.phase='playing';
    startMatch(stepId,flow);
  }

  function enterTutorialDestination() {
    const destination=tutorialSession?.pendingMode||'practice';
    clearPointer();pauseMusic();game=null;tutorialOverlay.classList.add('hidden');tutorialSeen=true;store.set('kkoma-tutorial-done',true);tutorialSession=null;showTeams(destination);
  }

  function completeTutorialExercise() {
    if(!game?.tutorial||game.paused||game.tutorial.phase!=='playing')return false;
    const tutorial=game.tutorial;
    tutorial.phase='success';tutorial.retryAt=null;
    if(!tutorialSession.completed.includes(tutorial.stepId))tutorialSession.completed.push(tutorial.stepId);
    if(tutorial.flow==='all'&&tutorial.stepIndex===tutorialPages.length-1){tutorialSeen=true;store.set('kkoma-tutorial-done',true);}
    clearPointer();lastTap=null;game.paused=true;appScreen='tutorial-result';tutorialOverlay.classList.add('hidden');
    const next=tutorial.stepIndex<tutorialPages.length-1;
    screen.className='screen';
    const success=tutorial.stepId==='shot'?'골! 잘했어!':tutorial.stepId==='tackle'?'공을 빼앗았어!':tutorial.stepId==='pass'?'친구가 공을 받았어!':'잘했어!';
    const nextAction=tutorial.flow==='all'?(next?'<button class="game-button" data-action="tutorial-next">다음 연습 ▶</button>':'<button class="game-button" data-action="tutorial-start-match">경기 시작</button>'):'<button class="game-button" data-action="tutorial-other">다른 연습</button>';
    screen.innerHTML=`<div class="panel tutorial-card"><div class="tutorial-emoji">⭐</div><h2 class="selection-title">${success}</h2><div class="button-stack" style="margin:auto">${nextAction}<button class="game-button secondary" data-action="tutorial-again">한 번 더</button><button class="game-button ghost" data-action="tutorial-menu">연습 메뉴</button></div></div>`;
    return true;
  }

  function retryTutorialScene(delay=.7) {
    if(!game?.tutorial||game.tutorial.phase!=='playing')return;
    clearPointer();lastTap=null;game.tutorial.action=null;game.tutorial.retryAt=game.elapsed+delay;
  }

  function resetTutorialScene() {
    if(!game?.tutorial)return;
    const tutorial=game.tutorial,players=game.players;
    resetPositions(0);tutorial.sceneToken++;tutorial.action=null;tutorial.retryAt=null;tutorial.stageStart=game.elapsed;tutorial.userTouched=false;
    let active=[players[6]],owner=players[6],target={x:0,y:62},camera=52.5;
    if(tutorial.stepId==='pass'){
      const mate=players[9];Object.assign(players[6],{x:-8,y:58});Object.assign(mate,{x:6,y:48});active=[players[6],mate];owner=players[6];target=mate;camera=52.5;
    }else if(tutorial.stepId==='shot'){
      Object.assign(players[6],{x:0,y:18});active=[players[6]];owner=players[6];target={x:0,y:0};camera=31;
    }else if(tutorial.stepId==='tackle'){
      Object.assign(players[6],{x:0,y:52});Object.assign(players[17],{x:0,y:44});active=[players[6],players[17]];owner=players[17];target=owner;camera=52.5;
    }else Object.assign(players[6],{x:-8,y:62});
    for(const p of active){p.targetX=p.x;p.targetY=p.y;}
    owner.targetX=owner.x;owner.targetY=owner.y;
    game.ball.owner=owner;game.ball.x=owner.x;game.ball.y=owner.y;game.ball.vx=game.ball.vy=0;game.ball.lastKicker=null;
    tutorial.activePlayers=active;tutorial.player=players[6];tutorial.target=target;
    cameraY=camera;game.controlled=6;game.aim=null;
    if(tutorial.stepId==='tackle'){
      tackleButton.classList.add('hidden');
      dragHint.textContent='공 가진 상대를 두 번 톡톡!';
    }else tackleButton.classList.add('hidden');
    refreshTutorialOverlay();
  }

  function drawTutorialGuide() {
    const tutorial=game?.tutorial;
    if(!tutorial||tutorial.phase!=='playing'||!tutorial.target)return;
    const from=project(tutorial.player.x,tutorial.player.y),to=project(tutorial.target.x,tutorial.target.y);
    if(tutorial.stepId==='move'){ctx.fillStyle='#fff57c';ctx.textAlign='center';ctx.font='bold 18px system-ui';ctx.fillText('★',to.x,to.y+6);}
    const color=tutorial.stepId==='pass'?'#8cecf5':tutorial.stepId==='shot'?'#ffad37':'#fff36a';
    ctx.save();ctx.strokeStyle=color;ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(from.x,from.y);ctx.lineTo(to.x,to.y);ctx.stroke();ctx.setLineDash([]);
    ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(to.x,to.y,tutorial.stepId==='tackle'?15:13,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
    if(!tutorial.userTouched){
      const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
      const progress=tutorial.stepId==='tackle'?1:reduced?1:.5-.5*Math.cos((game.elapsed-tutorial.stageStart)*Math.PI*1.25);
      const x=from.x+(to.x-from.x)*progress,y=from.y+(to.y-from.y)*progress;
      const radius=tutorial.stepId==='tackle'?10+Math.sin((game.elapsed-tutorial.stageStart)*Math.PI*3)*2:10;
      ctx.fillStyle='#ffffffb8';ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#123e36';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.stroke();
    }
    ctx.restore();
  }

  function refreshTutorialOverlay() {
    if(!game?.tutorial)return;
    const page=tutorialPages.find(item=>item.id===game.tutorial.stepId),count=game.tutorial.stepIndex+1;
    tackleButton.classList.toggle('hidden',page.id!=='tackle'||game.elapsed-game.tutorial.stageStart<6);
    tutorialOverlay.classList.toggle('tackle',page.id==='tackle');
    tutorialOverlay.innerHTML=`<div class="tutorial-topline"><span class="badge">${page.title} 연습 · ${count}/4</span><div><button class="tutorial-control" data-tutorial-action="menu" aria-label="연습 메뉴">연습</button> <button class="tutorial-control" data-tutorial-action="pause" aria-label="일시정지">Ⅱ</button></div></div><p class="tutorial-prompt">${page.body}</p>`;
  }

  function skillDots(value) {
    const filled=value>=1.015?4:value>=.985?3:2;
    return '●'.repeat(filled)+'○'.repeat(4-filled);
  }


  // These scores are design targets (not measured win rates).
  const AI_MODES={
    normal:{label:'기본',score:10,pace:1,thinking:1,precision:1,pressure:1},
    hard:{label:'하드',score:40,pace:1.08,thinking:.72,precision:.64,pressure:1.16},
    hell:{label:'헬',score:60,pace:1.14,thinking:.52,precision:.42,pressure:1.31}
  };
  let aiMode=Object.hasOwn(AI_MODES,store.get('kkoma-ai-mode-v1','normal'))?store.get('kkoma-ai-mode-v1','normal'):'normal';
  function aiTuning(){return AI_MODES[game?.aiMode||'normal']||AI_MODES.normal;}

  function showTeams(nextMode) {
    playMusic('menu');
    const scroll=appScreen==='teams'?$('#team-grid')?.scrollTop:0;
    mode=nextMode;appScreen='teams';game=null;
    for(const element of [hud,hint,tutorialOverlay,directionHint,dragHint,tackleButton])element.classList.add('hidden');
    ctx.clearRect(0,0,size.w,size.h);
    screen.className='screen selection';
    const chosen=countries[selectedCountry];
    screen.innerHTML=`<div class="panel team-picker">
      <h2 class="selection-title">우리 팀을 골라요</h2>
      <div class="squad"><div class="shirt" style="--body:${chosen.kit.primary};--trim:${chosen.kit.trim}">10</div>
        <div><strong>${chosen.name}</strong><div class="skill-row">${['speed','pass','shot'].map((key,i)=>`<span>${['속도','패스','슛'][i]} <b>${skillDots(chosen.rating[key])}</b></span>`).join('')}</div></div>
      </div>
      <div id="team-grid" class="team-grid">${countries.map(t=>`<button class="team-card${t.id===selectedCountry?' selected':''}" data-team="${t.id}" aria-pressed="${t.id===selectedCountry}"><i style="--body:${t.kit.primary};--trim:${t.kit.shorts}" class="shirt"></i>${t.name}</button>`).join('')}</div>
      <div class="difficulty-group" role="group" aria-label="상대 AI 난이도"><div class="difficulty-title">상대 난이도</div>
        <div class="difficulty-options">${Object.entries(AI_MODES).map(([key,value])=>`<button class="difficulty-option${aiMode===key?' selected':''}" data-difficulty="${key}" aria-pressed="${aiMode===key}">${value.label}<small>${value.score}/100</small></button>`).join('')}</div>
      </div>
      <div class="pick-actions"><button class="game-button ghost" data-action="home">뒤로</button><button class="game-button" data-action="play">${nextMode==='cup'?'🏆 '+roundNames[cupRound]+' 시작':'연습 경기 시작'}</button></div>
    </div>`;
    if(scroll)$('#team-grid').scrollTop=scroll;
  }

  function chooseOpponent() {
    const choices=countries.filter(t=>t.id!==selectedCountry);
    return choices[Math.floor(Math.random()*choices.length)];
  }

  function makeTeam(team,side,attackDir,level=aiMode) {
    const attackingEnd=(side===0?(attackDir<0?0:105):(attackDir<0?105:0));
    const defendingEnd=attackingEnd===0?105:0;
    return formation.map(([fx,fy,speed,role],index)=>{
      const baseDepth=role==='GK'?5:fy;
      const y=defendingEnd===0?baseDepth:105-baseDepth;
      return {x:fx,y,homeX:fx,homeY:y,speed:(role==='GK'?3.6:speed)*team.rating.speed*(side===1?1.05*AI_MODES[level].pace:1),role,side,index,team,color:team.color,targetX:fx,targetY:y,runX:0,runY:0,nextDecisionAt:0,manualUntil:0,tackleUntil:0,runUntil:0,kickUntil:0,shotUntil:0,saveUntil:0,actionStartedAt:0};
    });
  }

  function startMatch(tutorialStepId=null,tutorialFlow='single') {
    const tutorial=Boolean(tutorialStepId);
    if(tutorial)playMusic('menu');else playMusic('match',true);
    clearPointer();lastTap=null;
    const home=tutorial?countries.find(country=>country.name==='대한민국'):countries[selectedCountry],away=tutorial?countries.find(country=>country.name==='브라질'):chooseOpponent();
    uniformSpriteCache.clear();
    const currentMode=tutorial?'tutorial':mode;
    game={home,away,kits:matchKits(home,away),mode:currentMode,round:cupRound,roundName:mode==='cup'?roundNames[cupRound]:'연습',difficulty:mode==='cup'?.55+cupRound*.12:.18,aiMode:tutorial?'normal':aiMode,
      players:[...makeTeam(home,0,-1,tutorial?'normal':aiMode),...makeTeam(away,1,-1,tutorial?'normal':aiMode)],ball:{x:0,y:52.5,vx:0,vy:0,owner:null,lastKicker:null,kickLockUntil:0},score:[0,0],elapsed:0,period:1,attackDir:-1,
      controlled:6,aim:null,ended:false,paused:false,lastTouch:0,nextTackleAt:0,manualTackleReadyAt:0,manualTackler:null,manualTackleUntil:0,restart:null,penalty:null,shootout:null,shootoutState:null,offsidePass:null,goalEvents:[],
      tutorial:tutorial?{stepId:tutorialStepId,flow:tutorialFlow,stepIndex:tutorialSession?.stepIndex||0,pendingMode:tutorialSession?.pendingMode||mode,phase:'playing',sceneToken:0,action:null,retryAt:null,stageStart:0,userTouched:false,activePlayers:[],player:null,target:null}:null};
    if(currentMode==='cup')ensureCupJourney();
    hud.classList.toggle('rush-hud',currentMode==='rush');
    resetPositions(0);cameraY=52.5;lastTap=null;
    appScreen='match';screen.innerHTML='';screen.className='screen';hud.classList.remove('hidden');dragHint.classList.remove('hidden');directionHint.classList.remove('hidden');tackleButton.classList.remove('hidden');
    updateHud();
    if(tutorial){hud.classList.add('hidden');directionHint.classList.add('hidden');dragHint.classList.add('hidden');tutorialOverlay.classList.remove('hidden');resetTutorialScene();}
    else{tutorialOverlay.classList.add('hidden');updateHud();toast(mode==='cup'?`${roundNames[cupRound]} · ${home.name} vs ${away.name}`:`${home.name} vs ${away.name}`);}
  }

  function updateHud() {
    if(!game)return;
    if(game.rush){
      const rush=game.rush;
      $('#home-team-label').textContent='골 러시';
      $('#home-score').textContent=rush.results.map(ok=>ok?'★':'☆').join('')+'·'.repeat(3-rush.results.length);
      $('#away-score').textContent='';
      $('#away-team-label').textContent=Math.min(3,rush.results.length+(rush.nextAt?0:1))+'/3';
      $('#period-label').textContent='남은 시간';
      $('#clock').textContent=Math.max(0,Math.ceil(rush.until-game.elapsed))+'초';
      const tip=rush.nextAt?'':game.aim?.kind==='shot'?'손을 떼면 슛!':game.aim?.kind==='pass'?'손을 떼면 패스!':rush.results.length?'친구를 톡! 패스 · 골문을 톡! 슛':'골문을 톡 누르거나 끌어서 슛!';
      if(dragHint.textContent!==tip)dragHint.textContent=tip;
      directionHint.classList.add('hidden');tackleButton.classList.add('hidden');
      return;
    }
    $('#home-team-label').textContent=game.home.name; $('#away-team-label').textContent=game.away.name;
    $('#home-score').textContent=game.score[0]; $('#away-score').textContent=game.score[1];
    $('#period-label').textContent=game.shootoutState?'승부차기':game.period===1?'전반':'후반';
    directionHint.textContent=game.attackDir<0?'↑ 공격　↓ 우리 골대':'↓ 공격　↑ 우리 골대';
    const elapsedInHalf=game.elapsed%75, remaining=Math.ceil(75-elapsedInHalf);
    $('#clock').textContent=game.shootoutState?game.shootoutState.goals.join(':'):`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;
    const tackleReady=game.ball.owner?.side===1&&!game.restart&&!game.penalty;
    if(tackleButton.classList.contains('ready')!==tackleReady){
      tackleButton.classList[tackleReady?'add':'remove']('ready');
    }
    tackleButton.setAttribute('aria-label',tackleReady?'상대가 공을 가졌어요. 태클 가능':game.restart?'골키퍼가 공을 차면 다시 태클할 수 있어요':'상대가 공을 가졌을 때 태클');
    if(game.penalty||game.shootoutState)tackleButton.classList.add('hidden');
    else if(!game.tutorial&&!game.shootoutState)tackleButton.classList.remove('hidden');
    const controlHint=game.shootoutState?`🥅 승부차기 ${game.shootoutState.goals[0]}:${game.shootoutState.goals[1]} · ${game.penalty?.side===1?'수비 방향을 선택해요':'드래그해 슛!'}`:game.penalty?(game.penalty.side===0?'⚽ 페널티킥! 골대 쪽으로 끌고 손을 떼요':'🥅 상대 페널티킥! 골키퍼를 응원해요'):game.restart?.kind==='offside'?(game.restart.side===0?'상대 오프사이드! 우리 팀 프리킥':'오프사이드! 상대편 프리킥'):game.restart?.side===0?'골키퍼가 1초 뒤 차요 · 친구 쪽으로 끌어요':game.restart?'골키퍼가 공을 차요':tackleReady?'공 가진 상대를 두 번 톡톡 · 태클 버튼도 가능':game.ball.owner?.side===0?'끌고 있으면 달리기 · 손 떼면 패스 · 골대 쪽은 슛':'공 쪽으로 끌고 가요';
    const instruction=game.aim?.kind==='shot'?'손을 떼면 슛!':game.aim?.kind==='pass'?'손을 떼면 패스!':controlHint;
    if(dragHint.textContent!==instruction)dragHint.textContent=instruction;
  }

  function toast(text,duration=1700) {
    hint.textContent=text; hint.classList.remove('hidden'); clearTimeout(messageTimer);
    messageTimer=setTimeout(()=>hint.classList.add('hidden'),duration);
  }

  function pauseGame() {
    if(!game||!['match','pause'].includes(appScreen))return;
    if(appScreen==='match'){clearPointer();lastTap=null;game.paused=true;pauseMusic();}
    appScreen='pause';tutorialOverlay.classList.add('hidden');dragHint.classList.add('hidden');directionHint.classList.add('hidden');tackleButton.classList.add('hidden');screen.className='screen';
    const tutorial=Boolean(game.tutorial);
    screen.innerHTML=`<div class="panel"><span class="badge">${tutorial?'조작 연습':game.rush?'골 러시':game.mode==='cup'?roundNames[game.round]:'연습 경기'}</span><h2 class="selection-title">잠깐 쉬어가요</h2><p>${tutorial?'연습은 잠시 멈췄어요':`${game.home.name} ${game.score[0]} : ${game.score[1]} ${game.away.name}`}</p><div class="button-stack" style="margin:auto"><button class="game-button" data-action="resume">▶ 계속하기</button><button class="game-button secondary" data-action="mute">${muted?'🔇 소리 켜기':'🔊 소리 끄기'}</button>${tutorial?'<button class="game-button ghost" data-action="tutorial-again">이 단계 다시</button><button class="game-button ghost" data-action="tutorial-menu">연습 메뉴</button>':'<button class="game-button ghost" data-action="retry">다시 시작</button><button class="game-button ghost" data-action="home">처음으로</button>'}</div></div>`;
  }


  function shootoutIsOver(state){
    const [a,b]=state.attempts,[x,y]=state.goals;
    if(a<=5&&b<=5&&(x>y+Math.max(0,5-b)||y>x+Math.max(0,5-a)))return true;
    return a>=5&&b>=5&&a===b&&x!==y;
  }

  function beginShootout(){
    game.shootoutState={goals:[0,0],attempts:[0,0],nextSide:0,nextAt:game.elapsed,diveX:null};
    game.shootout=null;game.restart=null;game.penalty=null;game.offsidePass=null;
    clearPointer();lastTap=null;
    playMusic('match');toast('🥅 동점! 직접 승부차기로 승부를 정해요!',2300);
    advanceShootout();
  }

  function showShootoutControls(){
    const shootout=game?.shootoutState,pen=game?.penalty;
    if(!shootout||!pen)return;
    if(pen.side===0){
      screen.className='screen';screen.innerHTML='';
      toast(`⚽ 우리 팀 ${shootout.attempts[0]+1}번째 킥! 드래그해 슛!`,1600);
    }else{
      screen.className='screen shootout-screen';
      screen.innerHTML=`<div class="panel shootout-panel"><span class="badge">🥅 승부차기 · ${shootout.goals[0]} : ${shootout.goals[1]}</span><h2 class="selection-title">골키퍼 방향 선택!</h2><p>상대가 찰 방향을 예상해 막아봐!</p><div class="shootout-directions"><button class="game-button" data-action="shootout-dive" data-direction="-1">← 왼쪽</button><button class="game-button" data-action="shootout-dive" data-direction="0">● 가운데</button><button class="game-button" data-action="shootout-dive" data-direction="1">오른쪽 →</button></div><p class="small">방향을 고르면 상대가 슛해요</p><button class="game-button ghost" data-action="shootout-pause">Ⅱ 잠시 쉬기</button></div>`;
    }
    updateHud();
  }

  function advanceShootout(){
    const state=game?.shootoutState;
    if(!state||game.penalty||game.elapsed<state.nextAt)return;
    if(shootoutIsOver(state)){
      game.shootout=[...state.goals];game.shootoutState=null;game.penalty=null;
      finishMatch();return;
    }
    const side=state.nextSide;
    state.diveX=null;
    if(!beginPenaltyKick(side))return;
    game.penalty.shootout=true;
    showShootoutControls();
  }

  function finishShootoutKick(scored){
    const state=game?.shootoutState,pen=game?.penalty;
    if(!state||!pen)return false;
    const side=pen.side;
    state.attempts[side]++;
    if(scored){state.goals[side]++;sfx('goal');}
    game.penalty=null;game.ball.owner=null;game.ball.vx=game.ball.vy=0;
    state.nextSide=1-side;state.nextAt=game.elapsed+1.1;
    screen.className='screen';screen.innerHTML='';
    clearPointer();lastTap=null;
    toast(scored?(side===0?'⚽ 성공! 멋진 슛!':'상대 팀 골!'):(side===0?'아깝다! 다음 킥에 도전!':'🧤 막았어! 잘했어!'),1100);
    updateHud();
    if(shootoutIsOver(state)){
      state.nextAt=game.elapsed+.6;
    }
    return true;
  }

  function chooseShootoutDive(direction){
    const state=game?.shootoutState,pen=game?.penalty;
    if(!state||!pen||pen.side!==1||pen.phase!=='setup'||state.diveX!==null)return false;
    state.diveX=clamp(direction,-1,1)*6;
    pen.readyAt=game.elapsed+.6;
    screen.innerHTML='';screen.className='screen';
    toast('🧤 골키퍼가 몸을 날려요!',850);return true;
  }

  function finishMatch() {
    if(!game||game.tutorial||game.ended||game.rush)return;
    if(game.mode==='cup'&&game.score[0]===game.score[1]&&!game.shootout){if(!game.shootoutState)beginShootout();return;}
    playMusic('menu',true);
    clearPointer();lastTap=null;game.restart=null;game.penalty=null;game.offsidePass=null;game.ended=true; appScreen='result'; dragHint.classList.add('hidden');directionHint.classList.add('hidden');tackleButton.classList.add('hidden');
    const tied=game.score[0]===game.score[1];
    const won=game.score[0]>game.score[1]||(game.shootout&&game.shootout[0]>game.shootout[1]);
    const champion=game.mode==='cup'&&won&&game.round===4;
    if(game.mode==='cup'&&won)recordCupWin();
    const championSnapshot=champion?completeCupJourney():null;
    if(game.mode==='cup'&&won&&!champion){cupRound=Math.min(4,cupRound+1);store.set('kkoma-cup-round',cupRound);}
    if(game.mode==='cup'&&!won){cupRound=game.round;store.set('kkoma-cup-round',cupRound);}
    hud.classList.add('hidden');hint.classList.add('hidden');
    const heading=game.mode==='practice'?(won?'멋진 승리야!':tied?'무승부야!':'다음엔 이길 수 있어!'):(champion?'월드컵 우승!':won?'다음 라운드 진출!':tied?'승부차기 끝에 아쉬운 패배':'다시 도전해봐!');
    if(champion){showEnding(championSnapshot);return;}
    screen.className='screen';
    screen.innerHTML=`<div class="panel"><span class="badge">${game.mode==='cup'?(champion?'🏆 우승':game.roundName+' 종료'):'연습 경기 종료'}</span><h2 class="selection-title">${heading}</h2><div class="result-score">${game.score[0]} : ${game.score[1]}</div>${game.shootout?`<p>승부차기　${game.shootout[0]} : ${game.shootout[1]}</p>`:''}<p>${game.home.flag} ${game.home.name}　vs　${game.away.flag} ${game.away.name}</p><div class="button-stack" style="margin:16px auto 0">${won&&game.mode==='cup'&&!champion?'<button class="game-button" data-action="next">다음 경기 ▶</button>':''}<button class="game-button secondary" data-action="retry">다시 경기</button><button class="game-button ghost" data-action="home">메뉴로</button></div></div>`;
  }

  function moveToward(p,x,y,dt,mult=1) {
    const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy); if(d<.25)return;
    const step=Math.min(d,p.speed*mult*dt); p.x=clamp(p.x+dx/d*step,fieldBounds.minX,fieldBounds.maxX);p.y=clamp(p.y+dy/d*step,fieldBounds.minY,fieldBounds.maxY);
    if(game&&step>.02)p.runUntil=game.elapsed+.16;
  }

  function nearestPlayer(side,x,y,exclude=null) {
    let best=null,bestD=Infinity;
    for(const p of playersInPlay()) if(p.side===side&&p!==exclude){const d=Math.hypot(p.x-x,p.y-y);if(d<bestD){bestD=d;best=p;}}
    return best;
  }

  function playersInPlay() { return game?.tutorial?.activePlayers||game?.rush?.active||game?.players||[]; }

  function nearestFieldPlayer(side,x,y) {
    let best=null,bestD=Infinity;
    for(const p of playersInPlay())if(p.side===side&&p.role!=='GK'){
      const d=Math.hypot(p.x-x,p.y-y);if(d<bestD){bestD=d;best=p;}
    }
    return best;
  }

  function nearestPlayers(side,x,y,count=2) {
    return playersInPlay().filter(p=>p.side===side&&p.role!=='GK').map(p=>({p,d:Math.hypot(p.x-x,p.y-y)})).sort((a,b)=>a.d-b.d).slice(0,count).map(v=>v.p);
  }

  function attackGoal(side) { return (side===0?game.attackDir:-game.attackDir)<0?0:105; }
  function ownGoal(side) { return attackGoal(side)===0?105:0; }

  function laneRisk(from,to,defendingSide=1-from.side) {
    const ax=from.x,ay=from.y,bx=to.x,by=to.y,vx=bx-ax,vy=by-ay,len2=vx*vx+vy*vy||1;
    let risk=0;
    for(const d of playersInPlay()){
      if(d.side!==defendingSide)continue;
      const t=clamp(((d.x-ax)*vx+(d.y-ay)*vy)/len2,0,1);
      const px=ax+vx*t,py=ay+vy*t,dist=Math.hypot(d.x-px,d.y-py);
      if(dist<4.2)risk=Math.max(risk,1-dist/4.2);
    }
    return risk;
  }

  function passTargetFor(p,dx,dy,maxAngle=82) {
    const gesture=Math.hypot(dx,dy); if(gesture<1)return null;
    const ux=dx/gesture,uy=dy/gesture,cosLimit=Math.cos(maxAngle*Math.PI/180);
    let best=null,bestScore=-Infinity;
    for(const mate of playersInPlay()){
      if(mate.side!==p.side||mate===p)continue;
      const vx=mate.x-p.x,vy=mate.y-p.y,dist=Math.hypot(vx,vy);
      if(dist<2.5||dist>50)continue;
      const alignment=(vx*ux+vy*uy)/dist;
      if(alignment<cosLimit)continue;
      const progress=(mate.y-p.y)*Math.sign(attackGoal(p.side)-p.y);
      const risk=laneRisk(p,mate);
      const teamPass=p.team?.rating?.pass||1;
      const score=alignment*(5.2*teamPass)+progress*.045-dist*.014-risk*(1.15/teamPass)+(mate.role==='FW'?.25:0);
      if(score>bestScore){bestScore=score;best=mate;}
    }
    return best;
  }

  function passTargetAtFinger(p,dx,dy,point) {
    const length=Math.hypot(dx,dy);if(length<.8)return null;
    const ux=dx/length,uy=dy/length;
    let best=null,bestScore=Infinity;
    for(const mate of playersInPlay()){
      if(mate.side!==p.side||mate===p)continue;
      const distance=Math.hypot(mate.x-p.x,mate.y-p.y);
      if(distance<2.5||distance>50)continue;
      const vx=mate.x-p.x,vy=mate.y-p.y,alignment=(vx*ux+vy*uy)/distance;
      if(alignment<.2)continue;
      const screen=project(mate.x,mate.y),fingerDistance=Math.hypot(screen.x-point.x,screen.y-point.y);
      if(fingerDistance>PASS_TARGET_RADIUS)continue;
      const score=fingerDistance+(1-alignment)*12;
      if(score<bestScore){bestScore=score;best=mate;}
    }
    return best;
  }

  function isShotGesture(p,dx,dy,length) {
    if(length<3.4||Math.abs(dy)<.1)return false;
    const goalY=attackGoal(p.side),toward=Math.sign(goalY-p.y);
    if(Math.sign(dy)!==toward)return false;
    const t=(goalY-p.y)/dy;
    if(t<=0)return false;
    const projectedX=p.x+dx*t;
    return Math.abs(projectedX)<=18;
  }

  function bestAiPass(p) {
    const dir=Math.sign(attackGoal(p.side)-p.y),tuning=aiTuning();
    let best=null,bestScore=-Infinity;
    for(const mate of playersInPlay()){
      if(mate.side!==p.side||mate===p||mate.role==='GK'||(p.side===1&&game.aiMode!=='normal'&&isOffsidePosition(mate,p.y)))continue;
      const dist=Math.hypot(mate.x-p.x,mate.y-p.y);
      if(dist<5||dist>38)continue;
      const progress=(mate.y-p.y)*dir;
      const risk=laneRisk(p,mate,1-p.side);
      const score=progress*.16-dist*.025-risk*(p.side===1?2.2*tuning.precision:2.2)-Math.abs(mate.x)*.008;
      if(score>bestScore){bestScore=score;best=mate;}
    }
    return bestScore>-.8?best:null;
  }


  // Kid-friendly Law 11: judge at the kick; whistle only if that attacker later plays the ball.
  function isOffsidePosition(player,ballY) {
    if(!game||game.rush||player.role==='GK')return false;
    const goal=attackGoal(player.side),dir=Math.sign(goal-52.5);
    if((player.y-52.5)*dir<=.35||(player.y-ballY)*dir<=.35)return false;
    const defenders=game.players.filter(p=>p.side!==player.side)
      .sort((a,b)=>Math.abs(a.y-goal)-Math.abs(b.y-goal));
    return defenders.length>=2&&(player.y-defenders[1].y)*dir>.35;
  }

  function beginOffsideFreeKick(defendingSide,spot) {
    setPossession(null);
    const taker=nearestFieldPlayer(defendingSide,spot.x,spot.y);
    if(!taker)return;
    taker.x=clamp(spot.x,fieldBounds.minX,fieldBounds.maxX);
    taker.y=clamp(spot.y,fieldBounds.minY,fieldBounds.maxY);
    taker.targetX=taker.x;taker.targetY=taker.y;
    game.ball.x=taker.x;game.ball.y=taker.y;game.ball.vx=game.ball.vy=0;
    game.restart={kind:'offside',side:defendingSide,taker,readyAt:game.elapsed+.8,queuedTarget:null,queuedDirection:null};
    clearPointer();toast(defendingSide===0?'🚩 상대 오프사이드! 우리 팀 프리킥':'🚩 오프사이드! 상대편 프리킥',1700);updateHud();
  }

  function inPenaltyArea(defenderSide,x,y) {
    return Math.abs(x)<=18&&Math.abs(y-ownGoal(defenderSide))<=16;
  }

  function beginPenaltyKick(attackingSide) {
    if(game.tutorial||game.penalty)return false;
    setPossession(null);game.offsidePass=null;clearPointer();lastTap=null;
    const goal=attackGoal(attackingSide),defendingSide=1-attackingSide;
    const shooter=game.players.find(p=>p.side===attackingSide&&p.role==='FW');
    const keeper=game.players.find(p=>p.side===defendingSide&&p.role==='GK');
    if(!shooter||!keeper)return false;
    const spotY=goal===0?11:94;
    for(const player of game.players){
      if(player===shooter||player===keeper)continue;
      player.y=goal===0?clamp(29+player.index*2,29,76):clamp(76-player.index*2,29,76);
      player.x=clamp((player.index%6-2.5)*9,-29,29);
      player.targetX=player.x;player.targetY=player.y;
    }
    shooter.x=0;shooter.y=spotY;shooter.targetX=0;shooter.targetY=spotY;
    keeper.x=0;keeper.y=goal===0?2:103;keeper.targetX=0;keeper.targetY=keeper.y;
    setPossession(shooter);
    game.penalty={side:attackingSide,shooter,keeper,phase:'setup',readyAt:game.elapsed+1.15,saveX:0,saveChecked:false};
    game.controlled=attackingSide===0?shooter.index:6;cameraY=spotY;
    tackleButton.classList.add('hidden');toast(attackingSide===0?'⚽ 페널티킥! 골대 쪽으로 끌고 놓아요':'🥅 상대팀 페널티킥!',2100);
    updateHud();return true;
  }

  function shootPenaltyKick(shooter,aimX) {
    const pen=game?.penalty;
    if(!pen||pen.phase!=='setup'||pen.shooter!==shooter)return false;
    pen.phase='flight';
    const tuning=aiTuning(),shotX=clamp(aimX,-PENALTY_AIM_LIMIT,PENALTY_AIM_LIMIT);
    pen.saveX=pen.shootout&&pen.side===1?game.shootoutState.diveX:
      pen.shootout&&pen.side===0&&game.aiMode!=='normal'&&Math.random()<(game.aiMode==='hell'?.39:.23)?clamp(shotX+random(-1.5,1.5),-7,7):random(-7,7);
    pen.keeper.x=pen.saveX;pen.kickedAt=game.elapsed;
    const goal=attackGoal(pen.side);
    kick(shooter,clamp(aimX,-PENALTY_AIM_LIMIT,PENALTY_AIM_LIMIT)-shooter.x,goal-shooter.y,.78,true);
    return true;
  }

  function updatePenaltyKick(dt) {
    const pen=game.penalty;
    if(!pen)return false;
    const ball=game.ball,goal=attackGoal(pen.side);
    if(pen.phase==='setup'){
      ball.owner=pen.shooter;ball.x=pen.shooter.x;ball.y=pen.shooter.y;
      if(pen.side===1&&game.elapsed>=pen.readyAt&&(!pen.shootout||game.shootoutState?.diveX!==null)){const range=pen.shootout?(game.aiMode==='hell'?7.1:game.aiMode==='hard'?8:9.5):7;shootPenaltyKick(pen.shooter,random(-range,range));}
      updateHud();return true;
    }
    const previousY=ball.y,previousX=ball.x;
    ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
    const keeperY=pen.keeper.y;
    if(!pen.saveChecked&&(goal===0?ball.y<=keeperY:ball.y>=keeperY)){
      pen.saveChecked=true;
      const progress=(keeperY-previousY)/(ball.y-previousY||1);
      const xAtKeeper=previousX+(ball.x-previousX)*clamp(progress,0,1);
      if(Math.abs(xAtKeeper-pen.saveX)<2.1){
        pen.keeper.saveUntil=game.elapsed+.42;if(finishShootoutKick(false))return true;game.penalty=null;if(finishPenaltyPractice('골키퍼가 막았어!'))return true;beginGoalKick(1-pen.side);toast('🧤 골키퍼가 페널티킥을 막았어!',1700);return true;
      }
    }
    if(goal===0?ball.y<=0:ball.y>=105){
      if(game.shootoutState){finishShootoutKick(Math.abs(ball.x)<9.2);return true;}
      game.penalty=null;
      if(Math.abs(ball.x)<9.2){if(finishPenaltyPractice('골! 잘했어!'))return true;scoreGoal(pen.side);}
      else{if(finishPenaltyPractice('골대 밖으로 나갔어!'))return true;beginGoalKick(1-pen.side);toast('페널티킥이 골대 밖으로 나갔어!',1600);}
      return true;
    }
    if(game.elapsed-pen.kickedAt>3){
      if(finishShootoutKick(false))return true;game.penalty=null;if(finishPenaltyPractice('공이 멈췄어!'))return true;beginGoalKick(1-pen.side);return true;
    }
    updateHud();return true;
  }

  function kick(p,dx,dy,power,shot,tutorialTarget=null) {
    const length=Math.hypot(dx,dy)||1, strength=clamp(power,0,1);
    const offsidePlayers=game.tutorial||game.rush||game.penalty||game.offsideExemptKick?null:
      new Set(game.players.filter(mate=>mate.side===p.side&&mate!==p&&isOffsidePosition(mate,p.y)));
    const ball=game.ball;setPossession(null);
    game.offsidePass=offsidePlayers?.size?{side:p.side,players:offsidePlayers}:null;
    ball.lastKicker=p; ball.kickLockUntil=game.elapsed+.16;
    if(game.tutorial)game.tutorial.action={kind:shot?'shot':'pass',actor:p,target:tutorialTarget,sceneToken:game.tutorial.sceneToken,startedAt:game.elapsed};
    ball.x=p.x+dx/length*2.45; ball.y=p.y+dy/length*2.45;
    const skill=shot?(p.team?.rating?.shot||1):(p.team?.rating?.pass||1);
    const speed=((shot?35:23)+strength*(shot?28:17))*skill; ball.vx=dx/length*speed;ball.vy=dy/length*speed;game.lastTouch=p.side;
    p.actionStartedAt=game.elapsed;
    p.kickUntil=game.elapsed+(shot?.36:.26);
    p.shotUntil=shot?game.elapsed+.36:0;
    sfx(shot?'kick':'pass');
  }

  function setPossession(player) {
    const ball=game.ball;
    if(ball.owner!==player){clearPointer();lastTap=null;}
    if(player?.role==='GK'&&!ball.owner&&Math.hypot(ball.vx,ball.vy)>8)player.saveUntil=game.elapsed+.42;
    ball.owner=player;game.offsidePass=null;ball.vx=ball.vy=0;ball.lastKicker=null;ball.kickLockUntil=0;
    if(game.manualTackler!==null){
      const chaser=game.players[game.manualTackler];if(chaser)chaser.manualUntil=chaser.tackleUntil=0;
      game.manualTackler=null;game.manualTackleUntil=0;
    }
    if(!player){game.restart=null;return;}
    ball.x=player.x;ball.y=player.y;game.lastTouch=player.side;
    game.restart=player.role==='GK'?{kind:'keeper',side:player.side,taker:player,readyAt:game.elapsed+1,queuedTarget:null,queuedDirection:null}:null;
  }

  function beginGoalKick(side) {
    setPossession(null);lastTap=null;game.penalty=null;
    const taker=game.players.find(player=>player.side===side&&player.role==='GK');
    if(!taker)return;
    taker.x=0;taker.y=ownGoal(side)===0?5:100;taker.targetX=taker.x;taker.targetY=taker.y;
    game.ball.x=taker.x;game.ball.y=taker.y;game.ball.vx=game.ball.vy=0;
    game.lastTouch=side;game.restart={kind:'goalKick',side,taker,readyAt:game.elapsed+1,queuedTarget:null,queuedDirection:null};
    clearPointer();toast('골키퍼가 1초 뒤 공을 차요',1100);
  }

  function updateRestart() {
    const restart=game?.restart;if(!restart)return false;
    const {taker,side}=restart,ball=game.ball;
    ball.owner=restart.kind==='keeper'?taker:null;ball.x=taker.x;ball.y=taker.y;ball.vx=ball.vy=0;
    if(game.elapsed<restart.readyAt){refreshPointerAim();updateHud();return true;}
    let target=restart.queuedTarget;
    if(!target||target.side!==side||target.role==='GK'||Math.hypot(target.x-taker.x,target.y-taker.y)>50)target=null;
    let dx,dy;
    if(target){dx=target.x-taker.x;dy=target.y-taker.y;}
    else if(restart.queuedDirection){({dx,dy}=restart.queuedDirection);}
    else{
      target=bestAiPass(taker);
      if(target){dx=target.x-taker.x;dy=target.y-taker.y;}
      else{dx=0;dy=attackGoal(side)-taker.y;}
    }
    game.restart=null;game.offsideExemptKick=restart.kind==='goalKick';kick(taker,dx,dy,.55,false);game.offsideExemptKick=false;updateHud();return true;
  }

  function resetPositions(kickoffSide=0) {
    clearPointer();lastTap=null;
    game.manualTackler=null;game.manualTackleUntil=0;game.restart=null;game.penalty=null;game.offsidePass=null;
    for(let i=0;i<game.players.length;i++){
      const side=i<11?0:1, idx=i%11, team=side===0?game.home:game.away;
      const clone=makeTeam(team,side,game.attackDir,game.aiMode)[idx];Object.assign(game.players[i],clone);
    }
    const taker=game.players[kickoffSide===0?6:17];taker.x=0;taker.y=52.5;
    game.ball.x=0;game.ball.y=52.5;setPossession(taker);game.ball.lastKicker=null;
    game.controlled=kickoffSide===0?taker.index:6; game.aim=null;
  }

  function scoreGoal(side) {
    if(game.rush){endAttack(side===0,'아깝다!');return;}
    if(game.tutorial){
      if(side===0&&game.tutorial.stepId==='shot'&&game.tutorial.action?.kind==='shot'&&game.tutorial.action.sceneToken===game.tutorial.sceneToken)completeTutorialExercise();
      else retryTutorialScene();
      return;
    }
    if(side===0)game.celebrationAt=game.elapsed;
    game.score[side]++;game.goalEvents.push({elapsed:game.elapsed,side,score:[...game.score]});updateHud();sfx('goal');
    toast(side===0?'골! 정말 멋져!':'상대 팀이 득점했어!',2200);
    resetPositions(side===0?1:0);
  }

  function updateMatch(dt) {
    if(!game||game.paused||game.ended)return;
    game.elapsed+=dt;
    if(game.rush){
      const rush=game.rush;
      if(rush.nextAt){
        if(game.elapsed>=rush.nextAt){if(rush.results.length===3)finishRush();else nextAttack();}
        return;
      }
      if(game.elapsed>=rush.until){endAttack(false,'시간 끝!');return;}
      if(game.ball.owner?.side===1){endAttack(false,game.ball.owner.role==='GK'?'골키퍼 선방!':'수비가 막았어!');return;}
    }
    if(game.tutorial?.retryAt!==null&&game.tutorial?.retryAt!==undefined){if(game.elapsed>=game.tutorial.retryAt)resetTutorialScene();else return;}
    if(game.tutorial?.stepId==='tackle'&&game.elapsed-game.tutorial.stageStart>=6)tackleButton.classList.remove('hidden');
    if(!game.rush)cameraY+=(game.ball.y-cameraY)*(1-Math.exp(-2.2*dt));
    if(game.penalty){updatePenaltyKick(dt);return;}
    if(game.shootoutState){advanceShootout();return;}
    if(!game.tutorial&&game.elapsed>=150){game.elapsed=150;updateHud();finishMatch();return;}
    if(!game.tutorial&&game.elapsed>=75&&game.period===1){game.period=2;game.attackDir=1;resetPositions(1);toast('후반 시작! 진영이 바뀌었어');}
    const ball=game.ball;
    if(updateRestart())return;
    const owner=ball.owner;

    if(game.manualTackler!==null){
      const chaser=game.players[game.manualTackler],carrier=ball.owner;
      if(!chaser||!carrier||carrier.side!==1||game.elapsed>=game.manualTackleUntil){
        if(chaser)chaser.manualUntil=chaser.tackleUntil=0;
        game.manualTackler=null;game.manualTackleUntil=0;
      }else if(!game.tutorial){
        chaser.targetX=carrier.x;chaser.targetY=carrier.y;
      }
    }

    for(const p of playersInPlay()){
      if(p.side===0&&pointer?.player===p){
        const driveLength=Math.hypot(pointer.driveX||0,pointer.driveY||0);
        if(driveLength>.001&&(pointer.driveStrength||0)>0){
          const lookAhead=34;
          const tx=clamp(p.x+pointer.driveX*lookAhead,fieldBounds.minX,fieldBounds.maxX);
          const ty=clamp(p.y+pointer.driveY*lookAhead,fieldBounds.minY,fieldBounds.maxY);
          moveToward(p,tx,game.rush?Math.min(ty,42):ty,dt,1.05+(pointer.driveStrength||0)*.72);
        }
        if(game.tutorial?.stepId==='move'&&Math.hypot(p.x-game.tutorial.target.x,p.y-game.tutorial.target.y)<=2.5){completeTutorialExercise();return;}
        if(ball.owner===p){ball.x=p.x;ball.y=p.y-attackDirectionY(0)*1.7;}
        continue;
      }
      if(p.side===0&&p.index===game.manualTackler&&game.elapsed<game.manualTackleUntil){
        moveToward(p,p.targetX,p.targetY,dt,1.7);
        if(ball.owner===p){ball.x=p.x;ball.y=p.y-attackDirectionY(0)*1.7;}
        continue;
      }
      if(p.role==='GK'){
        if(ball.owner===p){ball.x=p.x;ball.y=p.y;continue;}
        const gy=ownGoal(p.side), threatX=ball.x;
        moveToward(p,clamp(threatX,-12,12),gy<20?5:100,dt,p.side===1?.78*aiTuning().pressure:.78);
        continue;
      }
      if(owner===p){
        if(p.side===1){
          if(game.tutorial){ball.x=p.x;ball.y=p.y;continue;}
          const goal=attackGoal(1),nearestHome=nearestPlayer(0,p.x,p.y);
          const pressure=nearestHome?Math.hypot(nearestHome.x-p.x,nearestHome.y-p.y):99;
          const distGoal=Math.abs(goal-p.y);
          const shotLaneRisk=laneRisk(p,{x:clamp(-p.x*.18,-4,4),y:goal},0);
          if(game.elapsed>=(p.nextDecisionAt||0)){
            if(distGoal<19+(game.aiMode==='normal'?0:game.aiMode==='hard'?3:5)&&Math.abs(p.x)<21&&shotLaneRisk<.58+(.12*(1-aiTuning().precision))){
              const aimX=clamp(-p.x*.16+random(-5.2,5.2)*aiTuning().precision,-8.5,8.5);
              kick(p,aimX-p.x,goal-p.y,.56+game.difficulty*.035,true);
              p.nextDecisionAt=game.elapsed+1.05*aiTuning().thinking;
              continue;
            }
            if(pressure<4.3*aiTuning().pressure||shotLaneRisk>.74||Math.random()<.09+(1-aiTuning().thinking)*.18){
              const mate=bestAiPass(p);
              if(mate){
                const leadY=mate.y+Math.sign(goal-mate.y)*2;
                const dist=Math.hypot(mate.x-p.x,leadY-p.y);
                kick(p,mate.x-p.x,leadY-p.y,clamp(.28+dist/42,.32,.9),false);
                p.nextDecisionAt=game.elapsed+.58*aiTuning().thinking;
                continue;
              }
            }
            p.nextDecisionAt=game.elapsed+random(.52,.92)*aiTuning().thinking;
          }
          let goalX=clamp(-p.x*.18,-4,4);
          if(pressure<7&&nearestHome)goalX=clamp(p.x+(p.x-nearestHome.x)*.7,-22,22);
          moveToward(p,goalX,goal,dt,(.47+game.difficulty*.03)*aiTuning().pressure);
          ball.x=p.x;ball.y=p.y;
          continue;
        }
        ball.x=p.x;ball.y=p.y-attackDirectionY(0)*1.7;
        continue;
      }

      if(game.tutorial)continue;
      if(!owner){
        if(p===nearestPlayer(p.side,ball.x,ball.y))moveToward(p,ball.x,ball.y,dt,1.2);
        else moveToward(p,p.homeX,p.homeY,dt,.58);
      }else if(owner.side!==p.side){
        const chasers=nearestPlayers(p.side,owner.x,owner.y,2);
        if(p===chasers[0])moveToward(p,owner.x,owner.y,dt,p.side===1?.72*aiTuning().pressure:1.12);
        else if(p===chasers[1]){
          const coverY=clamp(owner.y+Math.sign(attackGoal(owner.side)-owner.y)*7,4,101);
          moveToward(p,owner.x,coverY,dt,p.side===1?.62*aiTuning().pressure:.86);
        }else moveToward(p,p.homeX+(owner.x-p.homeX)*.22,p.homeY+(owner.y-p.homeY)*.2,dt,p.side===1?.5:.58);
      }else{
        if(p.side===0){
          // Keep passing lanes at different depths, with support behind the ball.
          const dir=attackDirectionY(0);
          const offset=p.role==='DF'?-16:p.role==='FW'?12:p.index===6||p.index===7?-5:4;
          const lane=clamp(p.homeX+owner.x*.32,-29,29);
          const targetY=clamp(owner.y+dir*offset,7,98);
          moveToward(p,lane,targetY,dt,.78);
          continue;
        }
        const forward=attackGoal(p.side),dir=Math.sign(forward-owner.y);
        const targetY=clamp(owner.y+dir*(p.role==='FW'?13:9),8,97);
        const laneOffset=(p.index%2?8:-8)+(p.index%3-1)*2;
        moveToward(p,clamp(owner.x+laneOffset,-29,29),targetY,dt,.68);
      }
    }

    if(ball.owner?.side===1){
      const charging=game.manualTackler===null?null:game.players[game.manualTackler];
      if(charging&&Math.hypot(charging.x-ball.owner.x,charging.y-ball.owner.y)<=2.8)completeManualTackle(charging);
    }

    if(ball.owner&&!game.tutorial){
      const carrier=ball.owner,defender=nearestFieldPlayer(1-carrier.side,carrier.x,carrier.y);
      if(defender&&game.elapsed>=(game.nextTackleAt||0)){
        const d=Math.hypot(defender.x-carrier.x,defender.y-carrier.y);
        if(d<1.6&&Math.random()<dt*(carrier.side===0?.26*aiTuning().pressure:.7)){
          if(!game.rush&&inPenaltyArea(defender.side,carrier.x,carrier.y)&&Math.random()<.26){beginPenaltyKick(carrier.side);return;}
          setPossession(defender);game.nextTackleAt=game.elapsed+(carrier.side===0?1.45:.68);
          if(defender.side===0){game.controlled=defender.index;toast('공을 빼앗았어!',900);}
        }
      }
    }

    if(!ball.owner){
      ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
      const friction=Math.pow(.986,dt*60);ball.vx*=friction;ball.vy*=friction;
      if(Math.hypot(ball.vx,ball.vy)<1.55)ball.vx=ball.vy=0;

      let receiver=null,bestD=Infinity;
      for(const p of playersInPlay()){
        if(p===ball.lastKicker&&game.elapsed<ball.kickLockUntil)continue;
        const d=Math.hypot(p.x-ball.x,p.y-ball.y);
        if(d<2.18&&d<bestD){bestD=d;receiver=p;}
      }
      if(receiver){
        if(game.offsidePass?.side===receiver.side&&game.offsidePass.players.has(receiver)){
          beginOffsideFreeKick(1-receiver.side,{x:receiver.x,y:receiver.y});return;
        }
        setPossession(receiver);
        if(game.tutorial?.stepId==='pass'&&game.tutorial.action?.kind==='pass'&&game.tutorial.action.sceneToken===game.tutorial.sceneToken&&game.tutorial.action.target===receiver){completeTutorialExercise();return;}
        if(receiver.side===0){
          game.controlled=receiver.index;
          receiver.targetX=receiver.x;
          receiver.targetY=clamp(receiver.y+Math.sign(attackGoal(0)-receiver.y)*2.4,2,103);
          receiver.manualUntil=game.elapsed+.22;
        }
      }
    }

    if(game.tutorial?.action&&game.elapsed-game.tutorial.action.startedAt>3){retryTutorialScene();return;}
    if(game.paused)return;

    if(ball.y<0||ball.y>105){
      const end=ball.y<0?0:105;
      const scoringSide=attackGoal(0)===end?0:1;
      if(game.tutorial){if(Math.abs(ball.x)<9.2)scoreGoal(scoringSide);else retryTutorialScene();return;}
      if(Math.abs(ball.x)<9.2)scoreGoal(scoringSide);
      else if(game.rush)endAttack(false,'골대 밖으로 나갔어!');
      else beginGoalKick(1-scoringSide);
    }
    if(game.rush&&ball.y>45){endAttack(false,'공이 멀리 갔어!');return;}
    if(Math.abs(ball.x)>34){
      if(game.tutorial){retryTutorialScene();return;}
      ball.x=clamp(ball.x,-33,33);ball.vx*=-.38;ball.vy*=.72;toast('터치라인에서 다시 시작해요',850);
    }
    refreshPointerAim();updateHud();
  }


  function completeManualTackle(defender) {
    const carrier=game?.ball?.owner;
    if(!carrier||carrier.side!==1||Math.hypot(defender.x-carrier.x,defender.y-carrier.y)>2.8)return false;
    const tutorialSuccess=game.tutorial?.stepId==='tackle'&&game.tutorial.action?.kind==='tackle'&&game.tutorial.action.sceneToken===game.tutorial.sceneToken;
    if(!game.tutorial&&inPenaltyArea(defender.side,carrier.x,carrier.y)&&Math.random()<.26)return beginPenaltyKick(carrier.side);
    setPossession(defender);
    game.controlled=defender.index;game.nextTackleAt=game.elapsed+.7;game.manualTackleReadyAt=game.elapsed+.75;
    defender.manualUntil=defender.tackleUntil=0;defender.targetX=defender.x;defender.targetY=defender.y;
    game.manualTackler=null;game.manualTackleUntil=0;
    if(tutorialSuccess)completeTutorialExercise();
    toast('태클 성공! 공을 빼앗았어!',950);sfx('pass');return true;
  }

  function tryManualTackle() {
    if(!game||appScreen!=='match'||game.paused||game.ended||game.penalty||game.rush)return false;
    if(game.elapsed<(game.manualTackleReadyAt||0)){toast('조금만 기다렸다 다시 태클!',650);return false;}
    if(game.restart){toast('골키퍼가 공을 차면 다시 태클할 수 있어!',850);return false;}
    const carrier=game.ball.owner;
    if(!carrier||carrier.side!==1){toast('상대가 공을 가졌을 때 태클!',850);return false;}
    if(game.manualTackleUntil>game.elapsed){toast('수비수가 달려가고 있어!',650);return false;}
    const defender=nearestFieldPlayer(0,carrier.x,carrier.y);
    if(!defender)return false;
    if(game.tutorial)game.tutorial.action={kind:'tackle',actor:defender,target:carrier,sceneToken:game.tutorial.sceneToken,startedAt:game.elapsed};
    game.controlled=defender.index;
    defender.targetX=carrier.x;defender.targetY=carrier.y;defender.manualUntil=game.elapsed+2.5;defender.tackleUntil=game.elapsed+2.5;
    game.manualTackler=defender.index;game.manualTackleUntil=game.elapsed+2.5;
    const distance=Math.hypot(defender.x-carrier.x,defender.y-carrier.y);
    game.manualTackleReadyAt=game.elapsed+.75;
    if(distance<=2.8)return completeManualTackle(defender);
    toast('가까운 선수가 공으로 달려가요!',800);return false;
  }

  function attackDirectionY(side) { return Math.sign(attackGoal(side)-52.5); }
  const CAMERA_SPAN=62;
  function viewSpan() { return game?.rush?45:CAMERA_SPAN; }
  function cameraStart() { return clamp(cameraY-viewSpan()/2,0,105-viewSpan()); }
  function project(x,y) {
    const top=122, bottom=size.h-82, depth=(y-cameraStart())/viewSpan(), perspective=.78+depth*.34;
    return {x:size.w/2+x*(size.w*.46/34)*perspective,y:top+(bottom-top)*depth,scale:perspective};
  }
  function unproject(px,py) {
    const depth=clamp((py-122)/(size.h-204),0,1), y=cameraStart()+depth*viewSpan(), perspective=.78+depth*.34;
    return {x:clamp((px-size.w/2)/(size.w*.46/34*perspective),-34,34),y};
  }

  const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const arena=new Image();
  arena.src='assets/stadium/arena.webp';

  function drawStadiumBackground() {
    const {w,h}=size;
    ctx.fillStyle='#195676';ctx.fillRect(0,0,w,h);
    if(arena.complete&&arena.naturalWidth){
      ctx.drawImage(arena,0,0,arena.naturalWidth,arena.naturalHeight*.16,0,0,w,124);
    }
    ctx.fillStyle='#123c6d';ctx.fillRect(0,112,w,13);
    for(let x=0;x<w;x+=40){
      ctx.fillStyle=['#3bb8ec','#ebb342','#f6f8ff','#1b8adb'][x/40%4];
      ctx.fillRect(x,113,38,6);
    }
    ctx.fillStyle='#0f374c';ctx.fillRect(0,h-82,w,82);
  }

  function drawPitchSurface(start,end) {
    const tl=project(-34,start),tr=project(34,start),bl=project(-34,end),br=project(34,end);
    ctx.save();
    ctx.beginPath();ctx.moveTo(tl.x,tl.y);ctx.lineTo(tr.x,tr.y);ctx.lineTo(br.x,br.y);ctx.lineTo(bl.x,bl.y);ctx.closePath();ctx.clip();
    const turf=ctx.createLinearGradient(0,0,size.w,0);
    turf.addColorStop(0,'#128058');turf.addColorStop(.5,'#48b94e');turf.addColorStop(1,'#128058');
    ctx.fillStyle=turf;ctx.fillRect(0,tl.y,size.w,br.y-tl.y);
    if(arena.complete&&arena.naturalWidth){
      ctx.globalAlpha=.28;
      ctx.drawImage(arena,0,arena.naturalHeight*.445,arena.naturalWidth,arena.naturalHeight*.19,0,tl.y,size.w,br.y-tl.y);
      ctx.globalAlpha=1;
    }
    ctx.fillStyle='#00513c20';
    for(let y=0;y<105;y+=15){
      const a=project(0,y),b=project(0,y+7.5);
      ctx.fillRect(0,a.y,size.w,b.y-a.y);
    }
    ctx.restore();
  }

  function drawFieldLines(start,end) {
    ctx.save();ctx.strokeStyle='#f1ffe5';ctx.lineWidth=2.5;ctx.globalAlpha=.22;
    const glow=(coords)=>{ctx.beginPath();coords.forEach(([x,y],i)=>{const p=project(x,y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.stroke();};
    glow([[-34,start],[34,start],[34,end],[-34,end],[-34,start]]);
    ctx.strokeStyle='#eaffdf';ctx.lineWidth=1.45;ctx.globalAlpha=.92;
    const line=(coords)=>{ctx.beginPath();coords.forEach(([x,y],i)=>{const p=project(x,y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.stroke();};
    line([[-34,start],[34,start],[34,end],[-34,end],[-34,start]]);
    if(start<=52.5&&end>=52.5)line([[-34,52.5],[34,52.5]]);
    for(const [cy,sign] of [[52.5,0],[11,1],[94,-1]]){
      if(cy+10<start||cy-10>end)continue;
      const c=project(0,cy),radius=project(10,cy).x-c.x;
      ctx.beginPath();ctx.arc(c.x,c.y,2,0,2*Math.PI);ctx.fillStyle='#fff';ctx.fill();
      ctx.beginPath();
      if(!sign)ctx.arc(c.x,c.y,radius,0,2*Math.PI);
      else ctx.ellipse(c.x,c.y,radius,9*(size.h-204)/viewSpan(),0,sign>0?.59:Math.PI+.59,sign>0?Math.PI-.59:2*Math.PI-.59);
      ctx.stroke();
    }
    if(start<17)line([[-18,0],[18,0],[18,16],[-18,16],[-18,0]]);
    if(end>88)line([[-18,105],[18,105],[18,89],[-18,89],[-18,105]]);
    if(start<4)line([[-9,0],[9,0],[9,3],[-9,3],[-9,0]]);
    if(end>101)line([[-9,105],[9,105],[9,102],[-9,102],[-9,105]]);
    ctx.restore();

  }

  function drawField() {
    const start=cameraStart(),end=start+viewSpan();
    drawStadiumBackground();drawPitchSurface(start,end);
    ctx.save();ctx.beginPath();ctx.rect(0,122,size.w,size.h-204);ctx.clip();drawFieldLines(start,end);ctx.restore();
    if(start<=.01)drawGoal(0);if(end>=104.99)drawGoal(105);
  }

  function drawGoal(y) {
    const left=project(-9.2,y),right=project(9.2,y),w=right.x-left.x;
    const active=game?.ball.owner?.side===0&&!game.penalty&&!game.tutorial&&!game.restart&&y===attackGoal(0)&&Math.abs(game.ball.owner.y-y)<=35;
    ctx.save();ctx.translate(left.x,left.y);ctx.scale(1,y?1:-1);
    ctx.fillStyle='#102448ae';ctx.fillRect(0,0,w,24);
    ctx.strokeStyle='#ffffff95';ctx.lineWidth=1;ctx.beginPath();
    for(let i=1;i<12;i++){ctx.moveTo(w*i/12,0);ctx.lineTo(w*i/12,24);}
    for(let j=1;j<4;j++){ctx.moveTo(0,j*6);ctx.lineTo(w,j*6);}
    ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.strokeRect(0,0,w,24);
    if(active)for(const x of [10,w-10]){
      ctx.fillStyle='#ff742f';ctx.beginPath();ctx.arc(x,12,9,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,12,3,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }

  function drawPlayer(p) {
    const pt=project(p.x,p.y),radius=(game?.rush?12:8.5)*pt.scale+(p.role==='GK'?1:0);
    const kit=game?.kits?.[p.side]||p.team?.kit||{primary:p.color||'#d5ff45',secondary:'#ffffff',shorts:'#17352f',socks:p.color||'#d5ff45',trim:'#ffffff',gkPrimary:'#f4c542'};
    const shirt=p.role==='GK'?kit.gkPrimary:kit.primary;
    ctx.fillStyle='#002b1f75';ctx.beginPath();ctx.ellipse(pt.x,pt.y+radius*.85,radius*1.25,radius*.45,0,0,Math.PI*2);ctx.fill();

    if(p===game?.ball.owner){
      ctx.fillStyle='#07183488';ctx.strokeStyle=p.side?'#ff754b':'#ffef55';ctx.lineWidth=3;
      ctx.beginPath();ctx.ellipse(pt.x,pt.y+radius*1.35,radius*1.85,radius*.72,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    }
    const state=p.role==='GK'&&game&&p.saveUntil>game.elapsed?'save':game&&p.shotUntil>game.elapsed?'shot':game&&p.kickUntil>game.elapsed?'kick':game&&p.tackleUntil>game.elapsed?'tackle':game&&p.runUntil>game.elapsed?'run':'idle';
    const image=teamSprite(p,state);
    const hasSprite=Boolean(image);
    let spriteTop=null;
    if(hasSprite){
      const duration=state==='shot'?.36:state==='kick'?.26:0;
      const progress=duration?clamp((game.elapsed-(p.actionStartedAt??game.elapsed))/duration,0,1):0;
      const actionScale=state==='shot'?1+.045*Math.sin(progress*Math.PI):state==='kick'?1+.025*Math.sin(progress*Math.PI):1;
      const width=radius*4.32*actionScale,height=radius*4.59*actionScale,bottom=pt.y+radius*1.65;
      const top=bottom-height*134/136;
      spriteTop=bottom-height*132/136;
      const flip=(p.role==='GK'?game?.penalty?.saveX<0:p.side===1);
      const bounce=state==='run'&&!reducedMotion?Math.abs(Math.sin(game.elapsed*14+p.index))*2:0;
      if(flip){ctx.save();ctx.translate(pt.x*2,0);ctx.scale(-1,1);}
      ctx.drawImage(image,pt.x-width/2,top-bounce,width,height);
      if(flip)ctx.restore();
    }

    if(!hasSprite){
      const playerScale=1.12, r=radius*playerScale;
      ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
      // Rounded limbs and boots keep the country kit colors while reading clearly at phone scale.
      ctx.strokeStyle='#17372f';ctx.lineWidth=r*.3;ctx.beginPath();ctx.moveTo(pt.x-r*.28,pt.y+r*.72);ctx.lineTo(pt.x-r*.34,pt.y+r*1.35);ctx.moveTo(pt.x+r*.28,pt.y+r*.72);ctx.lineTo(pt.x+r*.34,pt.y+r*1.35);ctx.stroke();
      ctx.strokeStyle=kit.socks||shirt;ctx.lineWidth=r*.21;ctx.beginPath();ctx.moveTo(pt.x-r*.28,pt.y+r*.85);ctx.lineTo(pt.x-r*.34,pt.y+r*1.27);ctx.moveTo(pt.x+r*.28,pt.y+r*.85);ctx.lineTo(pt.x+r*.34,pt.y+r*1.27);ctx.stroke();
      ctx.fillStyle='#263a34';ctx.beginPath();ctx.ellipse(pt.x-r*.38,pt.y+r*1.38,r*.3,r*.15,-.12,0,Math.PI*2);ctx.ellipse(pt.x+r*.38,pt.y+r*1.38,r*.3,r*.15,.12,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=shirt;ctx.strokeStyle='#17372f';ctx.lineWidth=r*.1;ctx.beginPath();ctx.roundRect(pt.x-r*.63,pt.y-r*.17,r*1.26,r*.94,r*.38);ctx.fill();ctx.stroke();
      ctx.fillStyle='#ffffff24';ctx.beginPath();ctx.roundRect(pt.x-r*.49,pt.y-r*.08,r*.98,r*.2,r*.1);ctx.fill();
      ctx.strokeStyle=shirt;ctx.lineWidth=r*.28;ctx.beginPath();ctx.moveTo(pt.x-r*.57,pt.y+r*.04);ctx.lineTo(pt.x-r*.82,pt.y+r*.54);ctx.moveTo(pt.x+r*.57,pt.y+r*.04);ctx.lineTo(pt.x+r*.82,pt.y+r*.54);ctx.stroke();
      ctx.strokeStyle='#17372f';ctx.lineWidth=r*.08;ctx.beginPath();ctx.moveTo(pt.x-r*.57,pt.y+r*.04);ctx.lineTo(pt.x-r*.82,pt.y+r*.54);ctx.moveTo(pt.x+r*.57,pt.y+r*.04);ctx.lineTo(pt.x+r*.82,pt.y+r*.54);ctx.stroke();
      ctx.fillStyle=kit.secondary||'#fff';ctx.globalAlpha=.92;ctx.fillRect(pt.x-r*.08,pt.y-r*.1,r*.16,r*.72);ctx.globalAlpha=1;
      ctx.fillStyle=kit.shorts||'#17352f';ctx.strokeStyle='#17372f';ctx.lineWidth=r*.07;ctx.beginPath();ctx.roundRect(pt.x-r*.56,pt.y+r*.55,r*1.12,r*.43,r*.16);ctx.fill();ctx.stroke();
      ctx.fillStyle='#ffd7a4';ctx.strokeStyle='#17372f';ctx.lineWidth=r*.08;ctx.beginPath();ctx.arc(pt.x,pt.y-r*.53,r*.5,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle='#263b34';ctx.beginPath();ctx.arc(pt.x,pt.y-r*.66,r*.51,Math.PI,Math.PI*2);ctx.fill();ctx.fillRect(pt.x-r*.48,pt.y-r*.66,r*.96,r*.16);
      ctx.fillStyle='#283931';ctx.beginPath();ctx.arc(pt.x-r*.17,pt.y-r*.49,r*.055,0,Math.PI*2);ctx.arc(pt.x+r*.17,pt.y-r*.49,r*.055,0,Math.PI*2);ctx.fill();
      if(p.role==='GK'){
        ctx.fillStyle='#fff3c8';ctx.strokeStyle='#17372f';ctx.lineWidth=r*.07;ctx.beginPath();ctx.arc(pt.x-r*.9,pt.y+r*.35,r*.28,0,Math.PI*2);ctx.arc(pt.x+r*.9,pt.y+r*.35,r*.28,0,Math.PI*2);ctx.fill();ctx.stroke();
      }
      ctx.restore();
    }

    if(game?.rush&&!game.rush.nextAt&&p.side===0&&game.ball.owner?.side===0&&game.ball.owner!==p){
      ctx.beginPath();ctx.ellipse(pt.x,pt.y+radius*1.35,radius*1.76,radius*.68,0,0,Math.PI*2);
      ctx.strokeStyle='#8cffff';ctx.lineWidth=2;ctx.stroke();
    }
    if(game&&p.side===0&&p.index===game.controlled&&!game.rush?.nextAt){
      const markerY=hasSprite&&Number.isFinite(spriteTop)?spriteTop-2:pt.y-radius-5;
      ctx.fillStyle='#ffffff';ctx.beginPath();
      ctx.moveTo(pt.x,markerY);ctx.lineTo(pt.x-4,markerY-6);ctx.lineTo(pt.x+4,markerY-6);ctx.fill();
    }
  }

  function drawBall() {
    if(!game)return;const pt=project(game.ball.x,game.ball.y),r=6*pt.scale;
    ctx.fillStyle='#00372988';ctx.beginPath();ctx.ellipse(pt.x,pt.y+r*1.2,r*1.5,r*.62,0,0,Math.PI*2);ctx.fill();
    const cy=pt.y-r*.5;
    if(!game.ball.owner&&Math.hypot(game.ball.vx,game.ball.vy)>16){
      const tail=project(game.ball.x-game.ball.vx*.085,game.ball.y-game.ball.vy*.085);
      ctx.strokeStyle=game.ball.lastKicker?.shotUntil>game.elapsed?'#ffab4eca':'#bffaff95';ctx.lineWidth=r;ctx.beginPath();ctx.moveTo(pt.x,cy);ctx.lineTo(tail.x,tail.y);ctx.stroke();
    }
    ctx.fillStyle='#fff';ctx.strokeStyle='#1d3c35';ctx.lineWidth=1.15;ctx.beginPath();ctx.arc(pt.x,cy,r,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#253b34';ctx.beginPath();ctx.moveTo(pt.x,cy-r*.38);ctx.lineTo(pt.x+r*.34,cy-r*.12);ctx.lineTo(pt.x+r*.22,cy+r*.28);ctx.lineTo(pt.x-r*.22,cy+r*.28);ctx.lineTo(pt.x-r*.34,cy-r*.12);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffffffa8';ctx.beginPath();ctx.arc(pt.x-r*.4,cy-r*.48,r*.16,0,Math.PI*2);ctx.fill();
  }

  function drawAim() {
    if(!game?.aim)return;
    const a=project(game.aim.x,game.aim.y),b=project(game.aim.toX,game.aim.toY);
    const color=game.aim.kind==='shot'?'#ff922b':game.aim.kind==='pass'?'#65faff':'#ffff9c';

    // white line = actual finger drag position
    if(Number.isFinite(game.aim.rawScreenX)&&Number.isFinite(game.aim.rawScreenY)){
      ctx.save();
      ctx.strokeStyle='#ffffffb8';ctx.lineWidth=2;ctx.setLineDash([4,4]);
      ctx.beginPath();ctx.moveTo(game.aim.startScreenX,game.aim.startScreenY);ctx.lineTo(game.aim.rawScreenX,game.aim.rawScreenY);ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle='#ffffffde';ctx.beginPath();ctx.arc(game.aim.rawScreenX,game.aim.rawScreenY,5,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#123e36';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(game.aim.rawScreenX,game.aim.rawScreenY,8,0,Math.PI*2);ctx.stroke();
      ctx.restore();
    }

    // colored line = interpreted pass/shot direction
    if(game.aim.kind!=='move'){
      ctx.strokeStyle=color;ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(b.x,b.y,game.aim.kind==='pass'?6:4,0,Math.PI*2);ctx.fill();
    }
    if(game.aim.target){
      const t=project(game.aim.target.x,game.aim.target.y);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.arc(t.x,t.y,20*t.scale,0,Math.PI*2);ctx.stroke();
    }
  }

  function draw() {
    if(!size.w||!size.h||!game)return;
    drawField();
    const start=cameraStart(),end=start+viewSpan();
    const ordered=playersInPlay().filter(p=>p.y>=start&&p.y<=end).sort((a,b)=>a.y-b.y);
    ordered.forEach(drawPlayer);drawBall();drawAim();drawTutorialGuide();
    if(game.penalty?.phase==='setup'){
      const mark=project(0,game.penalty.shooter.y);
      ctx.strokeStyle='#ffe16d';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(mark.x,mark.y,19,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    }
    const age=game.elapsed-game.celebrationAt;
    if(age<1&&!reducedMotion){
      ctx.save();ctx.globalAlpha=Math.min(1,3*(1-age));ctx.translate(size.w/2,size.h*.39);
      for(let i=0;i<24;i++){
        ctx.rotate(Math.PI/12);ctx.fillStyle=['#ffe265','#6ffff2','#ff7676','#fff'][i%4];
        ctx.fillRect(78+age*(58+i%5*13),0,5,11);
      }
      ctx.textAlign='center';ctx.lineJoin='round';ctx.font='italic 1000 52px system-ui';
      ctx.lineWidth=8;ctx.strokeStyle='#113071';ctx.strokeText('GOAL!',0,16);
      ctx.fillStyle='#ffdd57';ctx.fillText('GOAL!',0,16);ctx.restore();
    }
  }

  function frame(now) {
    const dt=Math.min((now-lastFrame)/1000,.05)||0;lastFrame=now;
    if(game){updateMatch(dt);draw();}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function canvasPoint(event) { const r=canvas.getBoundingClientRect();return {x:event.clientX-r.left,y:event.clientY-r.top}; }

  function chooseControlledPlayer(world) {
    if(game.ball.owner?.side===0)return game.ball.owner;
    const nearTouch=nearestPlayer(0,world.x,world.y);
    const nearBall=nearestPlayer(0,game.ball.x,game.ball.y);
    if(nearTouch&&Math.hypot(nearTouch.x-world.x,nearTouch.y-world.y)<8.5)return nearTouch;
    return nearBall;
  }

  function gestureMetrics(active,point) {
    const px=point.x-active.start.x,py=point.y-active.start.y;
    const screenDistance=Math.hypot(px,py),distance=screenDistance/size.w;
    const scale=project(active.player.x,active.player.y).scale;
    return {dx:px*34/(size.w*.46*scale),dy:py*CAMERA_SPAN/(size.h-82),distance,screenDistance};
  }

  function resolveGesture(p,{dx,dy,distance,screenDistance},point) {
    const length=Math.hypot(dx,dy);
    if(distance<TAP_MOVE_LIMIT||screenDistance<MIN_GESTURE_PIXELS||length<.8)return {kind:'move',dx:0,dy:0,power:0,target:null};
    const target=point&&passTargetAtFinger(p,dx,dy,point);
    if(target){
      const leadY=clamp(target.y+Math.sign(attackGoal(p.side)-target.y)*1.8,fieldBounds.minY,fieldBounds.maxY);
      const pdx=target.x-p.x,pdy=leadY-p.y,dist=Math.hypot(pdx,pdy);
      return {kind:'pass',dx:pdx,dy:pdy,power:clamp(.34+dist/46,.38,.94),target};
    }
    if(isShotGesture(p,dx,dy,length)&&Math.abs(attackGoal(p.side)-p.y)<=35){
      const goalY=attackGoal(p.side),x=clamp(p.x+dx*(goalY-p.y)/dy,-8,8);
      return {kind:'shot',dx:x-p.x,dy:goalY-p.y,power:clamp(length/13,.42,1),target:null};
    }
    const directionalTarget=passTargetFor(p,dx,dy);
    if(directionalTarget){
      const leadY=clamp(directionalTarget.y+Math.sign(attackGoal(p.side)-directionalTarget.y)*1.8,fieldBounds.minY,fieldBounds.maxY);
      const pdx=directionalTarget.x-p.x,pdy=leadY-p.y,dist=Math.hypot(pdx,pdy);
      return {kind:'pass',dx:pdx,dy:pdy,power:clamp(.34+dist/46,.38,.94),target:directionalTarget};
    }
    return {kind:'pass',dx,dy,power:clamp(.3+length/18,.36,.9),target:null};
  }

  function refreshPointerAim() {
    if(!pointer||!game)return;
    const p=pointer.player,point=pointer.last,metrics=gestureMetrics(pointer,point);
    if(game.penalty?.phase==='setup'&&game.penalty.shooter===p){
      const goalY=attackGoal(p.side),aimX=clamp(metrics.dx*.46,-PENALTY_AIM_LIMIT,PENALTY_AIM_LIMIT);
      game.aim={x:p.x,y:p.y,toX:aimX,toY:goalY,startScreenX:pointer.start.x,startScreenY:pointer.start.y,
        rawScreenX:point.x,rawScreenY:point.y,kind:metrics.distance>=TAP_MOVE_LIMIT?'shot':'move',target:null};
      return;
    }
    const controls=pointer.startedWithPossession&&(game.ball.owner===p||(game.restart?.side===0&&game.restart.taker===p));
    const intent=controls?resolveGesture(p,metrics,point):{kind:'move',target:null};
    const aimDx=intent.kind==='move'?metrics.dx*2:intent.dx,aimDy=intent.kind==='move'?metrics.dy*2:intent.dy;
    game.aim={x:p.x,y:p.y,toX:clamp(p.x+aimDx,fieldBounds.minX,fieldBounds.maxX),toY:clamp(p.y+aimDy,0,105),
      startScreenX:pointer.start.x,startScreenY:pointer.start.y,rawScreenX:point.x,rawScreenY:point.y,kind:intent.kind,target:intent.target||null};
  }

  function clearPointer() {
    pointer=null;
    if(game)game.aim=null;
  }

  function handleTapTackle(point,time) {
    const carrier=game?.ball?.owner;
    if(!carrier||carrier.side!==1){lastTap=null;return false;}
    const carrierPoint=project(carrier.x,carrier.y);
    const hitRadius=clamp(size.w*.19,60,78);
    if(Math.hypot(point.x-carrierPoint.x,point.y-carrierPoint.y)>hitRadius){lastTap=null;return false;}
    const previous=lastTap;
    const repeatRadius=clamp(size.w*.17,54,70);
    const isDouble=previous&&time-previous.time<=DOUBLE_TAP_MS&&Math.hypot(point.x-previous.x,point.y-previous.y)<=repeatRadius;
    lastTap={x:point.x,y:point.y,time};
    if(!isDouble)return false;
    lastTap=null;
    return tryManualTackle();
  }

  canvas.addEventListener('pointerdown',event=>{
    if(appScreen!=='match'||!game||game.rush?.nextAt||pointer||game.penalty?.phase==='flight'||game.penalty?.side===1)return;
    event.preventDefault();canvas.setPointerCapture(event.pointerId);
    const startPoint=canvasPoint(event),world=unproject(startPoint.x,startPoint.y),selected=game.penalty?.shooter||(game.restart?.side===0?game.restart.taker:chooseControlledPlayer(world));
    if(!selected)return;
    game.controlled=selected.index;
    pointer={id:event.pointerId,player:selected,startedWithPossession:game.ball.owner===selected||(game.restart?.side===0&&game.restart.taker===selected),start:startPoint,last:startPoint,
      driveX:0,driveY:0,driveStrength:0};
    pointer.downAt=event.timeStamp;
    if(game.tutorial)game.tutorial.userTouched=true;
    game.aim={x:selected.x,y:selected.y,toX:selected.x,toY:selected.y,startScreenX:startPoint.x,startScreenY:startPoint.y,rawScreenX:startPoint.x,rawScreenY:startPoint.y,kind:'move',target:null};
    if(!muted)ensureAudio();
  });

  canvas.addEventListener('pointermove',event=>{
    if(!pointer||pointer.id!==event.pointerId||!game)return;event.preventDefault();
    const point=canvasPoint(event),metrics=gestureMetrics(pointer,point),delta={x:metrics.dx,y:metrics.dy};
    if(metrics.screenDistance>=MIN_GESTURE_PIXELS)pointer.dragged=true;
    if(game.penalty){pointer.last=point;refreshPointerAim();return;}
    const dragLength=Math.hypot(delta.x,delta.y),p=pointer.player;
    if(metrics.distance>=.025&&dragLength>.001){
      pointer.driveX=delta.x/dragLength;pointer.driveY=delta.y/dragLength;
      pointer.driveStrength=clamp((metrics.distance-.025)/.12,.35,1);
    }else{
      pointer.driveX=pointer.driveY=pointer.driveStrength=0;
    }
    pointer.last=point;refreshPointerAim();
  });

  function tapAttack(p,point) {
    const goal=attackGoal(0),mouth=project(0,goal);
    if(mouth.y>=122&&mouth.y<=size.h-82&&Math.abs(goal-p.y)<=35&&Math.abs(point.y-mouth.y)<=27&&Math.abs(point.x-mouth.x)<=size.w*.14){
      const x=clamp(unproject(point.x,mouth.y).x,-8,8);
      kick(p,x-p.x,goal-p.y,.92,true);return;
    }
    let target=null,best=24;
    for(const mate of playersInPlay()){
      if(mate===p||mate.side)continue;
      const distance=Math.hypot(mate.x-p.x,mate.y-p.y);
      if(distance<2.5||distance>45)continue;
      if(mate.y<cameraStart()||mate.y>cameraStart()+viewSpan())continue;
      const q=project(mate.x,mate.y),d=Math.hypot(point.x-q.x,point.y-q.y);
      if(d<best){best=d;target=mate;}
    }
    if(!target)return;
    if(isOffsidePosition(target,p.y)){toast('오프사이드 위치야! 다른 친구를 골라 봐',1000);return;}
    const dx=target.x-p.x,dy=target.y-p.y;
    kick(p,dx,dy,clamp(.38+Math.hypot(dx,dy)/46,.42,1),false,target);
  }

  function finishPointer(event,cancelled=false) {
    if(!pointer||pointer.id!==event.pointerId||!game)return;
    if(!cancelled)event.preventDefault();
    const p=pointer.player;
    const endPoint=cancelled?pointer.last:canvasPoint(event);
    const metrics=gestureMetrics(pointer,endPoint);
    if(game.penalty){
      if(!cancelled&&game.penalty.phase==='setup'&&game.penalty.shooter===p){
        if(metrics.distance>=TAP_MOVE_LIMIT&&metrics.screenDistance>=MIN_GESTURE_PIXELS&&metrics.dy*Math.sign(attackGoal(p.side)-p.y)>1){
          shootPenaltyKick(p,metrics.dx*.46);
        }else toast('골대 쪽으로 끌고 손을 떼요!',1000);
      }
      clearPointer();return;
    }
    if(!cancelled&&pointer.startedWithPossession){
      if(game.restart?.side===0&&game.restart.taker===p){
        const intent=resolveGesture(p,metrics,endPoint);
        if(intent.kind!=='move'){
          game.restart.queuedTarget=intent.target||null;
          game.restart.queuedDirection=intent.target?null:{dx:intent.dx,dy:intent.dy};
        }
      }else if(game.ball.owner===p){
        if(!game.tutorial&&!pointer.dragged&&metrics.distance<TAP_MOVE_LIMIT&&event.timeStamp-pointer.downAt<320){
          tapAttack(p,endPoint);clearPointer();return;
        }
        const intent=resolveGesture(p,metrics,endPoint);
        if(intent.kind==='shot')kick(p,intent.dx,intent.dy,intent.power,true,intent.target);
        else if(intent.kind==='pass')kick(p,intent.dx,intent.dy,intent.power,false,intent.target);
      }
      lastTap=null;
    }else if(!cancelled&&metrics.distance<TAP_MOVE_LIMIT){
      handleTapTackle(endPoint,event.timeStamp);
    }else if(!cancelled){
      lastTap=null;
    }
    clearPointer();
  }

  tackleButton.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();tryManualTackle();});

  canvas.addEventListener('pointerup',event=>finishPointer(event,false));
  canvas.addEventListener('pointercancel',event=>finishPointer(event,true));
  canvas.addEventListener('lostpointercapture',event=>{if(pointer?.id===event.pointerId)clearPointer();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){clearPointer();pauseGame();}});

  function ensureAudio() {
    if(!audioContext){const AudioCtx=window.AudioContext||window.webkitAudioContext;if(AudioCtx)audioContext=new AudioCtx();}
    if(audioContext?.state==='suspended')audioContext.resume();
  }
  function playMusic(mode,chooseAgain=false) {
    const tracks=musicTracks[mode];if(muted||!tracks)return;
    if(!musicAudio){musicAudio=new Audio();musicAudio.loop=true;musicAudio.volume=.38;musicAudio.preload='auto';}
    if(chooseAgain||musicMode!==mode){musicAudio.pause();musicAudio.src=tracks[Math.floor(Math.random()*tracks.length)];musicMode=mode;}
    try{const attempt=musicAudio.play();if(attempt?.catch)attempt.catch(()=>{});}catch{}
  }
  function pauseMusic(){musicAudio?.pause();}
  function sfx(type) {
    if(muted)return;ensureAudio();if(!audioContext)return;
    const now=audioContext.currentTime,osc=audioContext.createOscillator(),gain=audioContext.createGain();
    const freq=type==='goal'?660:type==='kick'?145:220;
    osc.type=type==='goal'?'triangle':'sine';osc.frequency.setValueAtTime(freq,now);osc.frequency.exponentialRampToValueAtTime(type==='goal'?990:70,now+(type==='goal'?.28:.09));
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(type==='goal'?.09:.07,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+(type==='goal'?.34:.12));
    osc.connect(gain);gain.connect(audioContext.destination);osc.start(now);osc.stop(now+(type==='goal'?.36:.14));
  }

  tutorialOverlay.addEventListener('click',event=>{
    const button=event.target.closest('[data-tutorial-action]');if(!button)return;
    if(button.dataset.tutorialAction==='menu'){pauseMusic();showTutorial(tutorialSession?.pendingMode||mode);}
    else if(button.dataset.tutorialAction==='pause')pauseGame();
  });

  screen.addEventListener('click',event=>{
    const teamButton=event.target.closest('[data-team]');
    if(teamButton){selectedCountry=Number(teamButton.dataset.team);showTeams(mode);return;}
    const difficultyButton=event.target.closest('[data-difficulty]');
    if(difficultyButton&&AI_MODES[difficultyButton.dataset.difficulty]){
      aiMode=difficultyButton.dataset.difficulty;store.set('kkoma-ai-mode-v1',aiMode);showTeams(mode);return;
    }
    const button=event.target.closest('[data-action]');if(!button)return;
    const action=button.dataset.action;
    if(action==='rush')startRush();
    else if(action==='team'){if(!tutorialSeen)showTutorial('practice');else showTeams('practice');}
    else if(action==='tutorial')showTutorial('practice');
    else if(action==='tutorial-step')startTutorialExercise(button.dataset.step,'single');
    else if(action==='penalty-practice'||action==='penalty-again')beginPenaltyPractice();
    else if(action==='penalty-menu')showTutorial('practice');
    else if(action==='shootout-dive')chooseShootoutDive(Number(button.dataset.direction));
    else if(action==='shootout-pause')pauseGame();
    else if(action==='tutorial-all'){tutorialSession.flow='all';tutorialSession.stepIndex=0;startTutorialExercise(tutorialPages[0].id,'all');}
    else if(action==='tutorial-next'){tutorialSession.stepIndex++;startTutorialExercise(tutorialPages[tutorialSession.stepIndex].id,'all');}
    else if(action==='tutorial-again'){if(game?.tutorial)startTutorialExercise(game.tutorial.stepId,game.tutorial.flow);}
    else if(action==='tutorial-other')showTutorial(tutorialSession?.pendingMode||'practice');
    else if(action==='tutorial-menu')showTutorial(tutorialSession?.pendingMode||'practice');
    else if(action==='tutorial-start-match'||action==='tutorial-skip')enterTutorialDestination();
    else if(action==='tutorial-home')showHome();
    else if(action==='cup'){if(cupJourney?.current.completed&&cupJourney.lastChampion)showEnding(cupJourney.lastChampion);else if(!tutorialSeen)showTutorial('cup');else showTeams('cup');}
    else if(action==='ending-skip'&&appScreen==='ending'&&endingSession){endingSession.index=endingSession.cards.length-1;renderEnding();}
    else if(action==='ending-replay'&&cupJourney?.lastChampion)showEnding(cupJourney.lastChampion);
    else if(action==='cup-new'){cupRound=0;store.set('kkoma-cup-round',cupRound);cupJourney={version:1,current:{startedRound:0,completed:false,wins:[]},lastChampion:cupJourney?.lastChampion||null};store.set(CUP_JOURNEY_KEY,cupJourney);showTeams('cup');}
    else if(action==='ending-home')showHome();
    else if(action==='home')showHome();
    else if(action==='play')startMatch();
    else if(action==='resume'){appScreen='match';game.paused=false;playMusic(game.tutorial?'menu':'match');screen.innerHTML='';if(game.shootoutState&&game.penalty?.side===1&&game.shootoutState.diveX===null)showShootoutControls();if(game.tutorial){tutorialOverlay.classList.remove('hidden');refreshTutorialOverlay();}else{dragHint.classList.remove('hidden');directionHint.classList.remove('hidden');tackleButton.classList.remove('hidden');updateHud();}}
    else if(action==='mute'){muted=!muted;store.set('kkoma-muted',muted);pauseGame();}
    else if(action==='retry'){if(game?.rush)startRush();else startMatch();}
    else if(action==='next'){showTeams('cup');}
  });
  $('#pause-button').addEventListener('click',pauseGame);
  $('#back-button').addEventListener('click',showHome);
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&appScreen==='match')pauseGame();});

  function initialIntro(){showHome();}
  initialIntro();
})();
