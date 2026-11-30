/* IMMORTAL — pure archive data and mechanics, usable in browser and Node. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ImmortalModel=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const source={
 sporting:'https://www.sporting.pt/en/node/102368',
 united:'https://www.manutd.com/en/club/history/history-by-decade/2000-2009',
 madrid:'https://www.realmadrid.com/en-US/the-club/history/football-legends/cristiano-ronaldo-dos-santos-aveiro/',
 juve:'https://www.juventus.com/en/news/articles/juventus-says-goodbye-to-cristiano-ronaldo',
 portugal:'https://www.uefa.com/uefaeuro/history/news/0253-0d81c3763c88-e741506b5589-1000/',
 nations:'https://www.uefa.com/uefanationsleague/news/026e-1372acedf4a0-4cf2bf8d3c1b-1000/',
 nassr:'https://www.the-afc.com/en/more/transfers/news/ronaldo_signs_for_al_nassr.html',
 ucl:'https://www.uefa.com/uefachampionsleague/news/0290-1bba8222dbee-c67bbff473ca-1000--cristiano-ronaldo-honoured-as-uefa-champions-league-all-/',
 ballon:'https://www.uefa.com/uefachampionsleague/news/0240-0e9820faf5bc-aef12ea39713-1000--how-do-gerd-muller-lionel-messi-and-cristiano-ronaldo-compare/',
 bicycle:'https://www.uefa.com/uefachampionsleague/news/0244-0e9cc700ac91-9a60690bf9e1-1000--ronaldo-brilliance-puts-madrid-in-charge-against-juventus/',
 goals:'https://www.manutd.com/en/mutv/videos/detail/watch-cristiano-ronaldo-42-goals-in-2007-08-season',
 retirement:'https://www.fifa.com/en/tournaments/mens/worldcup/articles/cristiano-ronaldo-portugal-retirement-career-tribute'
};
const chapters=[
 {id:'sporting',period:'2002–03',club:'Sporting CP',place:'LISBON',title:'ORIGIN.',number:'28',color:'#93b7a3',fact:'14 AUG 2002',label:'Senior debut',text:'Sporting records his senior debut against Inter in Champions League qualifying. The first chapter begins in Lisbon.',source:source.sporting,photo:null},
 {id:'united',period:'2003–09',club:'Manchester United',place:'OLD TRAFFORD',title:'THE PRIME.',number:'07',color:'#e4a4ab',fact:'42',label:'Goals, 2007–08, all competitions',text:'United won the Premier League and Champions League in 2007–08. Ronaldo scored 42 goals during that season.',source:source.united,photo:'../assets/hero-close.webp',credit:'Tsutomu Takasu · CC BY 2.0',photoSource:'https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_of_Manchester_United,_November_5,_2008.jpg'},
 {id:'madrid',period:'2009–18',club:'Real Madrid',place:'BERNABÉU',title:'INEVITABLE.',number:'07',color:'#d9dce8',fact:'451',label:'Goals in 438 matches (club count)',text:'Real Madrid credits him with 451 competitive goals and 16 trophies. Four European Cups were won during this chapter.',source:source.madrid,photo:"../assets/immortal-madrid.webp",credit:"Ruben Ortega · CC BY-SA 4.0",photoSource:"https://commons.wikimedia.org/wiki/File:Cristiano_RonaldoEn_el_Real_Madrid.JPG",focal:"50% 42%"},
 {id:'juve',period:'2018–21',club:'Juventus',place:'TURIN',title:'REINVENTION.',number:'07',color:'#b8b8b8',fact:'101',label:'Goals in 133 appearances',text:'Juventus records 101 goals and five trophies during his three seasons in Turin.',source:source.juve,photo:"../assets/immortal-juventus.webp",credit:"IamAlwaysHere / Danyele · CC BY-SA 4.0",photoSource:"https://commons.wikimedia.org/wiki/File:2019-20_Serie_A_-_Torino_v_Juventus_-_Cristiano_Ronaldo_(cropped).jpg",focal:"55% 19%"},
 {id:'portugal',period:'2003–25 · selected milestones',club:'Portugal',place:'SELEÇÃO',title:'FOR A NATION.',number:'07',color:'#e5b97c',fact:'2016',label:'European champion',text:'Portugal defeated France in the EURO 2016 final, its first major senior tournament triumph. Nations League titles followed in 2019 and 2025.',source:source.portugal,secondary:source.nations,photo:"../assets/immortal-portugal.webp",credit:"Chensiyuan · CC BY-SA 4.0",photoSource:"https://commons.wikimedia.org/wiki/File:Euro_2016_Cristiano_Ronaldo.jpg",focal:"42% 18%"},
 {id:'return',period:'2021–22',club:'Manchester United',place:'OLD TRAFFORD',title:'THE RETURN.',number:'07',color:'#ca8388',fact:'2021',label:'Second United spell',text:'Ronaldo returned to Manchester United in 2021 after leaving Juventus. This is a separate chapter from the 2008 prime.',source:source.juve,photo:null},
 {id:'nassr',period:'2023 onward',club:'Al-Nassr',place:'RIYADH',title:'NEW FRONTIER.',number:'07',color:'#d4b87b',fact:'2023',label:'Saudi chapter begins',text:'The AFC reported his signing with Al-Nassr at the end of 2022 and his arrival in Saudi Arabia in January 2023.',source:source.nassr,photo:"../assets/immortal-nassr.webp",credit:"Mohammad Hossein Movahedi Nejad / Tasnim · CC BY 4.0",photoSource:"https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_Al-Nassr_2023.jpg",focal:"52% 22%"}
];
const trophies=[
 {id:'ucl',name:'European Cup',number:5,years:'2008 / 2014 / 2016 / 2017 / 2018',text:'One Champions League title with United and four with Madrid. UEFA honoured Ronaldo as the competition’s all-time top scorer in 2024.',source:source.ucl,kind:'cup'},
 {id:'ballon',name:'Ballon d’Or',number:5,years:'2008 / 2013 / 2014 / 2016 / 2017',text:'The first award came in his Manchester United era. UEFA lists five wins across his career.',source:source.ballon,kind:'sphere'},
 {id:'euro',name:'European Championship',number:1,years:'2016',text:'Portugal won the final against France 1–0 after extra time.',source:source.portugal,kind:'vase'},
 {id:'nations',name:'Nations League',number:2,years:'2019 / 2025',text:'Portugal became the first nation to win the tournament twice.',source:source.nations,kind:'tower'},
 {id:'juve',name:'Juventus honours',number:5,years:'2018–21',text:'The club records five trophies during his Turin chapter. This is a club subtotal, not a career total.',source:source.juve,kind:'cup'}
];
const questions=[
 ['easy','How many goals did he score in all competitions in 2007–08?',['31','42','50','60'],1,'United’s 2007–08 total was 42.',source.goals],
 ['easy','Which club gave him his senior debut?',['Sporting CP','Real Madrid','Juventus','Al-Nassr'],0,'Sporting records the debut in August 2002.',source.sporting],
 ['easy','When did Portugal win its first EURO title?',['2004','2008','2012','2016'],3,'Portugal defeated France in the 2016 final.',source.portugal],
 ['easy','Which year was his first Ballon d’Or?',['2007','2008','2009','2010'],1,'The first of five came in 2008.',source.ballon],
 ['easy','How many Champions League titles did UEFA credit him with in 2024?',['3','4','5','6'],2,'One with United and four with Madrid.',source.ucl],
 ['hard','How many appearances did Juventus record in his three seasons?',['101','123','133','143'],2,'Juventus records 133 appearances.',source.juve],
 ['hard','How many competitive goals does Real Madrid officially credit him with?',['438','450','451','460'],2,'The club uses 451 goals in 438 matches.',source.madrid],
 ['hard','His Sporting senior debut was against which team?',['Inter','Milan','Porto','Benfica'],0,'The qualifying match was against Inter.',source.sporting],
 ['hard','Which two years did Portugal win the Nations League?',['2018 and 2022','2019 and 2021','2019 and 2025','2021 and 2025'],2,'Portugal won in 2019 and 2025.',source.nations],
 ['hard','Which opponent faced his famous April 2018 overhead kick?',['Bayern','Juventus','Liverpool','Atlético'],1,'UEFA records the 3 April 2018 strike in Turin.',source.bicycle],
 ['hard','How many Champions League goals were cited at his UEFA 2024 award?',['120','130','140','150'],2,'UEFA cited 140 goals in 183 appearances.',source.ucl],
 ['hard','How many goals did Juventus record in all competitions?',['81','91','101','111'],2,'Juventus credited him with 101.',source.juve]
];
const discoveries=[
 ['origin','Origins','Start where it began.'],['prime','Prime','The red chapter.'],['white','White chapter','The Bernabéu.'],['journey','Full circle','Visit every chapter.'],['vault','Collector','Inspect three different honours.'],['allcups','Curator','Inspect the whole collection.'],['lights','Floodlights','Every lamp has a switch.'],['pitch','Matchday','Leave the tunnel.'],['stands','Upper tier','Find a different perspective.'],['stadium','Stadium director','Try every camera and light all banks.'],['cipher','Seven chamber','Decode the sequence.'],['focus','Composure','Finish the rehearsal.'],['precision','Perfect rhythm','Complete the rehearsal without a miss.'],['quiz','Historian','Complete a knowledge round.'],['expert','Expert','Ace the hard questions.'],['penalty','Penalty specialist','Win the shootout.'],['perfect','Ice cold','Score all five.'],['data','Analyst','Inspect two record measures.'],['contact','Archive contact','Save an existing match chapter.'],['seal','Legacy','Find the original four keys.'],['reveal','Immortal','Unseal the final film.'],['photographer','Contact print','Look closer at the archive photographs.'],['monochrome','Silver print','Find an alternate way to see the same image.'],['framer','The composition','The viewfinder has a hidden guide.'],['contact-sheet','Contact sheet','Inspect every available career photograph.']
];
const requirements=['journey','vault','stadium','cipher','focus','quiz','penalty'];
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function finite(v,fallback){return Number.isFinite(Number(v))?Number(v):fallback}
function sanitize(raw){raw=raw&&typeof raw==='object'?raw:{};const ids=new Set(discoveries.map(d=>d[0]));return {found:[...new Set((Array.isArray(raw.found)?raw.found:[]).filter(x=>ids.has(x)))],visited:[...new Set((Array.isArray(raw.visited)?raw.visited:[]).filter(x=>chapters.some(c=>c.id===x)))],trophies:[...new Set((Array.isArray(raw.trophies)?raw.trophies:[]).filter(x=>trophies.some(t=>t.id===x)))],cameras:[...new Set((Array.isArray(raw.cameras)?raw.cameras:[]).filter(x=>['tunnel','pitch','stands'].includes(x)))],photos:[...new Set((Array.isArray(raw.photos)?raw.photos:[]).filter(x=>chapters.some(c=>c.id===x&&c.photo)))],measures:[...new Set((Array.isArray(raw.measures)?raw.measures:[]).filter(x=>['goals','matches','ratio'].includes(x)))],best:clamp(Math.trunc(finite(raw.best,0)),0,5),quizBest:clamp(Math.trunc(finite(raw.quizBest,0)),0,7),rhythmBest:clamp(Math.trunc(finite(raw.rhythmBest,0)),0,7)}}
function derived(raw){const s=sanitize(raw),add=id=>{if(!s.found.includes(id))s.found.push(id)};if(s.visited.includes('sporting'))add('origin');if(s.visited.includes('united'))add('prime');if(s.visited.includes('madrid'))add('white');if(s.visited.length===chapters.length)add('journey');if(s.trophies.length>=3)add('vault');if(s.trophies.length===trophies.length)add('allcups');if(s.cameras.includes('pitch'))add('pitch');if(s.cameras.includes('stands'))add('stands');if(s.cameras.length===3&&s.found.includes('lights'))add('stadium');if(s.measures.length>=2)add('data');if(s.photos.length===chapters.filter(c=>c.photo).length)add('contact-sheet');return s}
function ready(s){return requirements.every(k=>sanitize(s).found.includes(k))}
function penalty({aim=0,lift=60,power=75,timing=50,keeper=0,difficulty='normal'}={}){aim=clamp(finite(aim,0),-100,100)/100;lift=clamp(finite(lift,60),0,100)/100;power=clamp(finite(power,75),0,100)/100;timing=clamp(finite(timing,50),0,100)/100;keeper=clamp(finite(keeper,0),-1,1);const error=timing-.5;const x=aim+error*(1.15-power*.45),y=.08+lift*.84+Math.max(0,power-.83)*.8+Math.abs(error)*.15;const outside=Math.abs(x)>1||y>1||power<.22;const reach=(difficulty==='hard'?.41:difficulty==='easy'?.22:.32)+Math.max(0,.68-power)*.4;const saved=!outside&&Math.abs(x-keeper)<reach&&y<.83;return {x,y,power,keeper,goal:!outside&&!saved,outside,saved,verdict:outside?'OFF TARGET':saved?'SAVED':'GOAL'}}
function puzzleStep(sequence,pressed,code=[7,2,0,0,8,7]){const next=[...sequence,pressed];return code.slice(0,next.length).every((n,i)=>n===next[i])?{sequence:next,solved:next.length===code.length}:{sequence:pressed===code[0]?[pressed]:[],solved:false}}
function rhythmScore(distance,threshold=.16){return Math.abs(finite(distance,1))<=threshold}
return {source,chapters,trophies,questions,discoveries,requirements,clamp,sanitize,derived,ready,penalty,puzzleStep,rhythmScore};
});
