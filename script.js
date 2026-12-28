// Smart Library Management System - logic (JavaScript)
// Developed by Krishna Kumar Bharti (BCA)
// Scratch se seekhne ke liye: data, calculations aur button actions yahin hain.
// Data browser ke LocalStorage me save hota hai, server ki zaroorat nahi.

function toast(m){let t=document.getElementById('toast');t.textContent=m;t.style.opacity=1;
setTimeout(()=>t.style.opacity=0,2600)}
function downloadCSV(name,rows){let csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
a.download=name;a.click();toast('CSV file download ho gayi')}
function barChart(id,labels,vals,color){let c=document.getElementById(id);if(!c)return;
let x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
let max=Math.max(...vals,1),bw=c.width/(labels.length*1.6);
vals.forEach((v,i)=>{let h=v/max*(c.height-55),px=30+i*(bw*1.6);
x.fillStyle=color||'#4f46e5';x.beginPath();x.roundRect(px,c.height-32-h,bw,h,5);x.fill();
x.fillStyle='#1e293b';x.font='bold 13px Arial';x.fillText(v,px,c.height-38-h);
x.font='12px Arial';x.fillText(labels[i],px,c.height-12);});}

let books=JSON.parse(localStorage.getItem('libBooks')||'null')||[
{title:'Let Us C',author:'Yashavant Kanetkar',copies:5},
{title:'DBMS Concepts',author:'Korth',copies:3},
{title:'Java Complete Reference',author:'Herbert Schildt',copies:4},
{title:'Operating Systems',author:'Galvin',copies:2},
{title:'Computer Networks',author:'Tanenbaum',copies:3}];
let loans=JSON.parse(localStorage.getItem('libLoans')||'null')||[
{stu:'Krishna Kumar Bharti',book:'Let Us C',due:Date.now()-4*864e5,ret:false},
{stu:'Priya Singh',book:'DBMS Concepts',due:Date.now()+6*864e5,ret:false}];
function persist(){localStorage.setItem('libBooks',JSON.stringify(books));
 localStorage.setItem('libLoans',JSON.stringify(loans))}
function clearDemo(){if(!confirm('Demo books aur issued records hat jayenge. Apni library shuru karein?'))return;
 books=[];loans=[];persist();render();toast('Demo band ho gaya — ab apni books add karo');focusAdd()}
function loadDemo(){if(!confirm('Demo library wapas layein? Maujooda data demo se badal jayega.'))return;
 localStorage.removeItem('libBooks');localStorage.removeItem('libLoans');location.reload()}
function focusAdd(){document.getElementById('nb').scrollIntoView({behavior:'smooth',block:'center'});
 setTimeout(()=>document.getElementById('nb').focus(),450)}
function avail(b){return b.copies-loans.filter(l=>l.book===b.title&&!l.ret).length}
function addBook(){if(!nb.value.trim()||!nc.value||nc.value<1)return toast('Book title aur copies bharein');
 books.push({title:nb.value,author:na.value||'Unknown',copies:+nc.value});
 persist();render();nb.value=na.value=nc.value='';toast('Book catalog me add ho gayi')}
function issue(i){let b=books[i];if(avail(b)<=0)return toast('Ye book available nahi hai!');
 let stu=prompt('Student ka naam likhein:');if(!stu)return;
 loans.unshift({stu:stu,book:b.title,due:Date.now()+14*864e5,ret:false});
 persist();render();toast(b.title+' issue ho gayi (14 din)')}
function retBook(i){loans[i].ret=true;persist();render();toast('Book return ho gayi, stock update')}
function fine(l){let late=Math.floor((Date.now()-l.due)/864e5);return late>0?late*5:0}
function render(){
 let overdue=loans.filter(l=>!l.ret&&fine(l)>0);
 stats.innerHTML=`<div class='stat'><b>${books.length}</b><span>Book Titles</span></div>
 <div class='stat'><b>${books.reduce((a,b)=>a+avail(b),0)}</b><span>Copies Available</span></div>
 <div class='stat'><b>${loans.filter(l=>!l.ret).length}</b><span>Issued Now</span></div>
 <div class='stat'><b>${overdue.length}</b><span>Overdue Alerts</span></div>`;
 catalog.innerHTML=books.map((b,i)=>({b,i}))
  .filter(x=>(x.b.title+x.b.author).toLowerCase().includes(q.value.toLowerCase()))
  .map(x=>{let av=avail(x.b);return `<tr><td><b>${x.b.title}</b></td><td>${x.b.author}</td>
  <td>${x.b.copies}</td><td>${av>0?'<span class="badge green">'+av+' available</span>':'<span class="badge redb">Out of stock</span>'}</td>
  <td><button ${av<=0?'disabled':''} onclick='issue(${x.i})'>Issue</button></td></tr>`}).join('');
 issued.innerHTML=loans.map((l,i)=>{let f=l.ret?0:fine(l);
  let st=l.ret?'<span class="badge green">Returned</span>':f>0?'<span class="badge redb">Overdue</span>':'<span class="badge yellow">Issued</span>';
  return `<tr><td>${l.stu}</td><td>${l.book}</td><td>${new Date(l.due).toLocaleDateString('en-IN')}</td>
  <td>${st}</td><td>Rs.${f}</td><td>${l.ret?'—':`<button class='green' onclick='retBook(${i})'>Return</button>`}</td></tr>`}).join('')
  ||'<tr><td colspan=6>Koi book issue nahi hai</td></tr>';}
render();
