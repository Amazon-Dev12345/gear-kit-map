'use strict';

const limit = (value, min, max) => Math.min(max, Math.max(min, value));
function parseKit(data) {
  if (!data || data.format !== 'gear-kit-map/1' || typeof data.name !== 'string' ||
      data.name.length > 80 || typeof data.photo !== 'string' || !/^data:image\/(?:png|webp|jpeg);base64,[a-z0-9+/]+=*$/i.test(data.photo) ||
      !Array.isArray(data.parts) || data.parts.length > 500) throw Error('Invalid Gear Kit Map file.');
  const parts = data.parts.map(({name, x, y, qty, count}) => {
    if (typeof name !== 'string' || name.length > 120 || ![x,y].every(n => Number.isFinite(n) && n >= 0 && n <= 1) ||
        !Number.isInteger(qty) || qty < 1 || qty > 999 || !Number.isInteger(count) || count < 0 || count > qty)
      throw Error('Invalid part details in this file.');
    return {name, x, y, qty, count};
  });
  return {format:data.format, name:data.name, photo:data.photo, parts};
}
function totals(parts) {
  return parts.reduce((result, part) => ({
    qty: result.qty + part.qty, count: result.count + part.count
  }), {qty:0,count:0});
}
function place(part, px, py, rect) {
  part.x = limit((px - rect.left) / rect.width, 0, 1);
  part.y = limit((py - rect.top) / rect.height, 0, 1);
}
if (typeof module !== 'undefined') module.exports = {parseKit, totals, place};

// Original sample illustration. Render once so it travels in the same format as a photo.
function sampleImage() {
  const c = document.createElement('canvas');
  c.width=1560; c.height=990;
  const g=c.getContext('2d');
  g.scale(1.5,1.5);
  function paint(color) { g.fillStyle=color; g.fill(); }
  function box(x,y,w,h,r,color) { g.beginPath(); g.roundRect(x,y,w,h,r); paint(color); }
  function disc(x,y,r,color) { g.beginPath();g.arc(x,y,r,0,Math.PI*2);paint(color); }
  function metal(x,y,w,h,...colors) {
    const grad=g.createLinearGradient(x,y,x+w,y+h);
    colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));
    return grad;
  }
  function cast(blur=22) {g.shadowColor='#080d17ab';g.shadowBlur=blur;g.shadowOffsetY=blur/2;}
  function flat(){g.shadowColor='transparent';}
  function label(msg,x,y,color='#e7e9ed',size=14) {
    g.font='bold '+size+'px Arial';g.fillStyle=color;g.fillText(msg,x,y);
  }
  function lens(x,y,r){
    g.save();g.translate(x,y);g.scale(r/100,r/100);
    cast();disc(0,0,101,'#11161b');flat();
    disc(0,0,98,metal(-50,-80,110,130,'#6c7378','#151c21','#333a40','#080910'));
    for(let i=0;i<120;i++){g.rotate(Math.PI/60);box(-.85,87,1.7,11,0,'#0008');}
    for(const [size,col] of [[91,'#878d93'],[89,'#101419'],[86,'#292d32'],[84,'#111518'],[67,'#404143'],[65,'#030709'],[60,'#19242e'],[58,'#05050b']]) disc(0,0,size,col);
    const glass=g.createRadialGradient(-12,-10,2,0,0,56);
    ['#05040d','#171738','#24254f','#113640','#070e14','#355057'].forEach((col,i)=>glass.addColorStop(i/5,col));
    disc(0,0,55,glass); disc(0,0,23,'#000818dd');disc(-24,-23,14,'#deeffc33');disc(-17,-18,6,'#ffffff2e');
    disc(15,26,10,'#b78bee26');label('1:1.8   /   Ø 52',-30,-71,'#e1e4e6',9);
    label('ASPHERICAL',-30,77,'#d0d5df',9);
    g.restore();
  }
  box(0,0,1040,660,0,metal(0,0,800,550,'#f3f0e9','#d5d4ce'));
  // Molded shell and recessed foam.
  cast();box(40,40,960,574,55,'#1b2025');flat();
  for(const x of [165,775]){box(x,31,104,30,6,'#161b20');box(x,596,104,28,5,'#0c1015');box(x+8,595,88,23,4,'#32383f');}
  box(42,36,956,569,54,metal(0,40,0,570,'#42474d','#11151b'));
  box(53,45,934,550,43,'#15191c');box(62,55,916,531,35,'#454a4e');
  let seed=1;
  for(let i=0;i<115000;i++){
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    box(75+rand()*890,68+rand()*505,1.7,1.7,0,rand()>.5?'#fff1':'#0002');
  }
  for(const [x,y,w,h,r] of [[106,113,451,245,32],[637,76,290,290,145],[111,400,221,141,16],[385,397,174,145,10],[608,382,170,170,85],[853,386,71,165,10]]){
    box(x,y,w,h,r,'#13171a'); box(x+3,y+5,w-6,h-6,r,'#24292d');
  }
  cast();box(123,128,416,206,27,'#13171c');flat();
  box(122,127,418,193,23,metal(0,130,0,164,'#43484d','#171b20','#22272b'));
  box(123,124,413,39,13,metal(0,124,0,39,'#666c70','#232932','#42454b'));
  box(153,107,62,18,6,'#181e26');box(446,110,56,15,4,'#121418');
  box(125,155,91,165,23,metal(125,0,85,0,'#13171b','#30363b','#17191d'));
  box(267,89,130,88,21,metal(0,90,0,86,'#494f54','#12171c'));
  label('A U R A',299,117,'white',17);label('S  8',467,191);
  disc(160,143,12,'#85878b');disc(160,143,10,'#20242a');disc(461,296,8,'#ec673b');
  lens(329,243,108);lens(783,220,130);
  for(const x of [124,228]){
    cast(8);box(x,412,90,116,8,'#13191f');flat();
    box(x,410,89,111,8,metal(x,410,60,115,'#4e545b','#191d22'));
    box(x+9,427,71,81,3,'#151c24');box(x+9,427,71,14,1,'#4687be');
    label('Li-ion',x+17,462);label('7.2V  14Wh',x+17,479,'#ccc',10);label('+   −',x+17,499);
  }
  for(const x of [400,482]){
    cast(8);box(x,420,62,96,6,'#080e13');flat();box(x+4,425,54,83,4,'#eeeeec');
    box(x+4,425,54,24,2,'#ac2727');label('SDXC',x+12,441,'white',11);label('64',x+12,480,'#24272d',25);label('GB',x+32,496,'#24272d',11);
  }
  for(let i=0;i<4;i++){disc(693,467,76-i*10,'#0c1016');disc(693,467,74-i*10,'#383d42');disc(693,467,71-i*10,'#141920');disc(693,467,66-i*10,'#23292e');}
  box(679,391,27,42,5,'#101215');box(632,506,64,17,5,'#101215');box(696,509,18,11,3,'#c7c9c7');
  box(873,396,31,40,0,'#b3b6b5');box(878,401,7,9,0,'#444');box(892,401,7,9,0,'#444');
  cast(10);box(861,428,55,113,8,metal(861,0,56,0,'#727882','#cfd1d2','#989ca1'));flat();
  box(864,526,49,10,3,'#121621');label('USB',873,490,'#464849',12);
  return c.toDataURL('image/jpeg',.92);
}

function init() {
  const $=id=>document.getElementById(id);
  const el=(type,text,cls)=>{
    const node=document.createElement(type);
    if(text!==undefined) node.textContent=text;
    if(cls) node.className=cls;
    return node;
  };
  let kit, checking=false, dirty=false;
  const notice=text=>{$('status').textContent=text;};
  const changed=()=>{dirty=true;notice('Unsaved changes. Save kit to keep the photo, parts and counts.');};
  const replaceOK=()=>!dirty || confirm('Replace this kit and discard unsaved changes?');
  function fit(){
    const node=$('name');
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.font='700 '+getComputedStyle(node).fontSize+' '+getComputedStyle(node).fontFamily;
    node.style.width=(ctx.measureText(node.value||node.placeholder).width+4)+'px';
  }
  function update(){
    const {qty,count}=totals(kit.parts);
    $('total').textContent=checking? count+' / '+qty+' returned':qty+' piece'+(qty===1?'':'s');
    $('hint').textContent=checking?(qty===count?'All items accounted for.':(qty-count)+' still out. Select a pin to check off all pieces of that part.'):'Click the photo to add a pin. Drag pins to move them.';
    kit.parts.forEach((part,i)=>{
      const row=$('list').children[i],pin=$('pins').children[i];
      pin.style.left='clamp(14px, '+part.x*100+'%, calc(100% - 14px))';
      pin.style.top='clamp(14px, '+part.y*100+'%, calc(100% - 14px))';
      pin.title=pin.ariaLabel=(i+1)+'. '+(part.name||'Unnamed part')+' × '+part.qty;
      const done=checking&&part.count===part.qty;
      row.classList.toggle('done',done);
      pin.classList.toggle('done',done);
      if(checking) {
        row.querySelector('[type=checkbox]').checked=done;
        row.querySelector('.count').value=part.count;
        pin.setAttribute('aria-pressed',done);
      }
    });
  }
  function render(){
    document.body.classList.toggle('returning',checking);
    $('editMode').setAttribute('aria-pressed',!checking);
    $('returnMode').setAttribute('aria-pressed',checking);
    $('listTitle').textContent=checking?'Return checklist':'Parts list';
    $('qty').textContent=checking?'Returned':'Qty';
    $('add').hidden=checking;
    $('reset').hidden=!checking;
    $('list').replaceChildren();$('pins').replaceChildren();
    if (!kit.parts.length) $('list').append(el('p','Place a pin for each different part.'));
    kit.parts.forEach((part,i)=>{
      const row=el('div',undefined,'items');
      const pin=el('button',i+1,'pin');
      const input=el(checking?'span':'input',checking?part.name||'Unnamed part':undefined,'part');
      const number=el('input',undefined,'count');
      const toggle=el('input');
      const field=checking?'count':'qty';
      number.type='number';number.min=checking?0:1;number.max=checking?part.qty:999;number.value=part[field];
      number.ariaLabel=(checking?'Returned for part ':'Quantity for part ')+(i+1);
      number.onchange=()=>{
        part[field]=limit(Math.round(+number.value),+number.min,+number.max);
        part.count=Math.min(part.count,part.qty);
        number.value=part[field];changed();update();
      };
      row.append(el('span',i+1,'badge'),input,number);
      if (checking) {
        const group=el('div');group.append(number,' / '+part.qty);row.append(group);
        toggle.type='checkbox';toggle.ariaLabel='All returned for part '+(i+1);
        toggle.onchange=pin.onclick=()=>{part.count=part.count===part.qty?0:part.qty;changed();update();};
        row.append(toggle);
      } else {
        input.value=part.name;input.placeholder='Name this part';input.maxLength=120;input.ariaLabel='Part '+(i+1)+' name';
        input.oninput=()=>{part.name=input.value;changed();update();};
        const remove=el('button',undefined,'remove');
        remove.title=remove.ariaLabel='Remove part '+(i+1);
        remove.innerHTML='<svg><use href="#bin"/></svg>';
        remove.onclick=()=>{kit.parts.splice(i,1);changed();render();};
        row.append(remove);
        let drag, dragged=false;
        pin.onpointerdown=e=>{
          if(e.button!==0) return;
          dragged=false;drag={x:e.clientX,y:e.clientY};pin.setPointerCapture(e.pointerId);
        };
        pin.onpointermove=e=>{
          if(!drag||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<3)return;
          dragged=true;place(part,e.clientX,e.clientY,$('map').getBoundingClientRect());changed();update();
        };
        pin.onpointerup=pin.onpointercancel=()=>{drag=undefined;};
        pin.onclick=e=>{if(!dragged||!e.detail){input.focus();input.select();}};
        pin.onkeydown=e=>{
          const move={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
          if(!move)return;e.preventDefault();
          part.x=limit(part.x+move[0]*.01,0,1);part.y=limit(part.y+move[1]*.01,0,1);changed();update();
        };
      }
      row.onfocusin=row.onmouseenter=()=>pin.classList.add('active');
      row.onfocusout=row.onmouseleave=()=>pin.classList.remove('active');
      $('list').append(row);$('pins').append(pin);
    });
    update();
  }
  function setKit(next,message){
    kit=next;checking=false;dirty=false;
    $('image').src=kit.photo;$('name').value=kit.name;fit();render();notice(message);
  }
  function example(){
    if(!replaceOK())return;
    const items=[['Camera body',1,.21,.23],['Prime lens',1,.82,.22],['Battery',2,.15,.65],['SD card',2,.40,.65],['USB cable',1,.61,.64],['Card reader',1,.84,.64]];
    setKit({name:'Field camera kit',format:'gear-kit-map/1',photo:sampleImage(),parts:items.map(([name,qty,x,y])=>({name,qty,x,y,count:0}))},'Example kit · Choose New photo or drop an image to start your own.');
  }
  function add(event){
    if(checking||kit.parts.length>=500) return notice('Edit mode supports up to 500 pins.');
    const part={name:'',qty:1,count:0,x:.5,y:.5};
    if(event)place(part,event.clientX,event.clientY,$('map').getBoundingClientRect());
    kit.parts.push(part);render();changed();$('list').lastElementChild.querySelector('.part').focus();
  }
  $('map').onclick=e=>{if(!checking && !e.target.closest('button'))add(e);};
  $('add').onclick=()=>add();
  $('name').oninput=()=>{kit.name=$('name').value;fit();changed();};
  window.onresize=fit;
  $('editMode').onclick=()=>{checking=false;render();};
  $('returnMode').onclick=()=>{checking=true;render();};
  $('reset').onclick=()=>{if(confirm('Clear all return counts?')){kit.parts.forEach(p=>p.count=0);changed();render();}};
  $('sample').onclick=example;
  $('open').onclick=()=>$('file').click();
  $('change').onclick=()=>$('picture').click();
  async function load(file,json) {
    if(!file)return;
    try {
      if(file.size>32*1024*1024)throw Error('Choose a file smaller than 32 MB.');
      let next;
      const img=new Image();
      if(json){
        next=parseKit(JSON.parse(await file.text()));img.src=next.photo;
        await img.decode();
      }else{
        if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Use a JPG, PNG or WebP photo.');
        const url=URL.createObjectURL(file);
        try{img.src=url;await img.decode();}finally{URL.revokeObjectURL(url);}
        const canvas=el('canvas'),s=Math.min(1,2800/Math.max(img.naturalWidth,img.naturalHeight));
        canvas.width=Math.max(1,Math.round(img.naturalWidth*s));canvas.height=Math.max(1,Math.round(img.naturalHeight*s));
        const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
        next={name:file.name.replace(/\.[^.]+$/,'').slice(0,80),photo:canvas.toDataURL('image/jpeg',.93),format:'gear-kit-map/1',parts:[]};
      }
      if(replaceOK())setKit(next,json?'Kit opened locally.':'Photo ready. Place your first pin on the map.');
    }catch(error){notice('Could not open file. '+error.message);}
  }
  for(const id of ['picture','file'])$(id).onchange=e=>{load(e.target.files[0],id==='file');e.target.value='';};
  $('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('over');};
  $('drop').ondragleave=()=>$('drop').classList.remove('over');
  $('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('over');const f=e.dataTransfer.files[0];load(f,/\.json$/i.test(f?.name));};
  $('saveKit').onclick=()=>{
    const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(kit,null,2)],{type:'application/json'}));
    a.download=(kit.name.trim()||'kit').replace(/[^a-z0-9 -]/gi,'_')+'.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);dirty=false;notice('Download requested. Open the JSON file to resume later.');
  };
  $('print').onclick=()=>window.print();
  window.onbeforeprint=()=>{
    const paper=$('paper'),map=$('map').cloneNode(true);
    map.querySelectorAll('.pin').forEach(p=>p.classList.remove('active'));
    paper.replaceChildren(el('h1',kit.name||'Untitled kit'),map,el('h3',checking?'Return record':'Return checklist'));
    kit.parts.forEach((p,i)=>{
      const line=el('div',undefined,'line');
      line.append(el('b',i+1),el('span',p.name||'Unnamed part'),el('strong',checking?p.count+' / '+p.qty:'× '+p.qty),el('i',checking&&p.count===p.qty?'✓':''));
      paper.append(line);
    });
    paper.append(el('p','Checked by _______________________    Date _______________'));
    map.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
    map.removeAttribute('id');
  };
  window.onafterprint=()=>$('paper').replaceChildren();
  window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true;}};
  example();
}
if (typeof document !== 'undefined') init();
