const games=[
 {title:'TITAN <small>vs</small><br>EVERYONE 2',desc:'One player becomes the Titan. Everyone else has a city to survive.',art:'10775983963-0',alt:'A giant robotic ape towers over a voxel city',id:'112493958597461'},
 {title:'TIRE<br>CHAOS',desc:'Charge your spinner and send your rivals flying out of the arena.',art:'10770914699-0',alt:'Tire Chaos game artwork',id:'118005327104661'}
];
const buttons=document.querySelectorAll('[data-slide]');
buttons.forEach((button,index)=>button.addEventListener('click',()=>{
 const game=games[index];
 document.getElementById('title').innerHTML=game.title;
 document.getElementById('desc').textContent=game.desc;
 const art=document.getElementById('art');art.src='assets/'+game.art+'.png';art.alt=game.alt;
 document.getElementById('play').href='https://www.roblox.com/games/'+game.id;
 buttons.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
}));
