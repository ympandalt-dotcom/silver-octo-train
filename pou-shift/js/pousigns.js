// signs for Pou's shop, painted over the boards this game does not use
window.POUSG=(put,x)=>{const F='"Arial Rounded MT Bold","Hiragino Maru Gothic ProN","Arial Black",sans-serif',B='#14406e',O='#f5841f',W='#fff3df';
put('pou',0,0,1024,256,O,W,['Pou’s','Rabbit Carrots'],'900 112px '+F,W);
[['pshow','SHOWROOM'],['prack','WAREHOUSE'],['pcafe','CARROT CAFÉ'],['pplay','PLAY'],['pcold','COLD STORE'],['pfarm','CARROT FIELD'],['pstaf','STAFF ONLY'],['pdock','LOADING DOCK']].forEach(([k,t],i)=>put(k,(i<4?1024:0)+(i%2)*512,(i<4?192:1536)+((i>>1)%2)*128,512,128,i===6?'#3a2415':B,i===6?'#f0d9b0':W,[t],'900 62px '+F,O));
put('pgen',1024,1728,512,96,'#f7d21a','#15130b',['GENERATOR'],'900 66px "Arial Black",Impact,sans-serif','#15130b');put('pout',1536,1728,512,96,'#0c5a30','#eafff0',['WAY OUT'],'900 66px "Arial Black",Impact,sans-serif','#eafff0');
put('pmiss',1024,448,512,512,'#efe3c4','#2a1a10',['HAVE YOU','SEEN HIM?','','','Night shift.','He liked carrots.'],'700 54px '+F);
x.fillStyle='#8a7a60';x.fillRect(1150,610,260,170);x.fillStyle='#d9b48f';x.beginPath();x.arc(1280,700,58,0,7);x.fill();x.fillStyle='#4a4a52';x.fillRect(1212,636,136,40);x.fillStyle='#222';for(const a of[1262,1298]){x.beginPath();x.arc(a,702,6,0,7);x.fill()}x.fillRect(1262,726,36,4)}
