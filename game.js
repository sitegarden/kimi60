const $=id=>document.getElementById(id),app=$('app'),pop=$('pop'),key='kimi60'
let g,timer,speed=23,available=true
try{for(const old of ['kimi60.1','kimi60.2'])localStorage.removeItem(old);speed=+(localStorage.speed60??23);g=JSON.parse(localStorage.getItem(key))}catch{available=false}
function save(){try{localStorage.setItem(key,JSON.stringify(g))}catch{available=false}}
const btn=(label,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>',face=(c,m=0)=>'<img alt="'+cast[c][0]+'" src="c'+c+m+'.webp">',voice=(...t)=>t[g.c],who=()=>cast[g.c][0]
function draw(html){clearInterval(timer);app.innerHTML=html;scrollTo(0,0)}
function modal(html){pop.innerHTML=btn('閉じる','pop.close()')+html;pop.showModal();pop.scrollTop=0}
function home(){document.body.style.setProperty('--a','#694ac5');const strip=[3,0,1,2].map(c=>'<div class="frame f'+c+'">'+face(c,[2,0,1,0][c])+'<b>'+['REI','MIO','HARU','SHIORI'][c]+'</b></div>').join('')
draw('<div class="cover"><div class="poster"><div class="ticket"><div class="print">潮音キネマ　／　最終上映<div class="letter">きみと<span>、</span>最後の<i>60</i>秒<span>。</span></div><b>16タイプ性格診断ノベル</b></div><aside>PAIR TICKET<div></div>№ 0060</aside></div><div class="strip">'+strip+'</div></div><div class="menu">'+btn('▶　はじめから','selectCast(0)','primary')+(g?btn('続きから　・　'+who()+'　'+(g.done?'上映後':g.h.length+' カット'),'resume()'):'<button disabled>続きから</button>')+btn('キャラクター紹介','selectCast(1)')+'</div><footer>独自の性格診断ゲームです。公式MBTI検査ではありません。</footer></div>')}
function selectCast(info){draw('<section>'+btn('‹ タイトル','home()')+'<h2>'+(info?'キャラクター紹介':'誰と映画を撮る？')+'</h2><div class="grid">'+cast.map(([n,name,k,b,s,a],i)=>'<button class="card" style="--a:'+a+'" onclick="profile('+i+')"><div class="headshot f'+i+'">'+face(i,[0,1,0,0][i])+'<b>0'+(i+1)+'</b></div><strong>'+name+'</strong><small>'+k+'タイプ</small><span>'+s+'</span></button>').join('')+'</div></section>')}
function profile(i){let [n,name,k,b,s]=cast[i];modal('<h2>'+name+'</h2>'+face(i,1).replace('<img','<img style="height:27dvh"')+'<p>'+b+'</p>「'+s+'」<div class="choices">'+btn(g?'セーブを上書きして始める':'この人と始める','start('+i+')','primary')+'</div>')}
function start(c){pop.close();g={c,h:[],bond:0,queue:[],log:[],used:[],done:false};resume()}
function resume(){document.body.style.setProperty('--a',cast[g.c][5]);if(g.talking)return whyScene();if(g.pending){save();return scene(g.pending)}if(g.done)return result();let n=g.h.length
if(n>=40&&!g.queue.length){if(n===40)score(g).forEach((x,i)=>{if(Math.abs(x.d)<=1||x.n<6)g.queue.push(i)})
if(!g.queue.length){g.done=true;save();return result()}}
let j=g.queue[0],e=extra[j],q=n<40?scenario(g)[n]:{bg:0,t:(g.review?'たとえばさ。':'ねえ。')+e[0],os:e.slice(1)}
if(!g.order){g.order=q.os.map((_,k)=>k);for(let i=g.order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[g.order[i],g.order[j]]=[g.order[j],g.order[i]]}}
save();scene(q)}
function typeLine(line){
clearInterval(timer);let pos=0
window.finishLine=()=>{clearInterval(timer);$('words').textContent=line}
if(speed)timer=setInterval(()=>{if(++pos>=line.length)finishLine();else $('words').textContent=line.slice(0,pos)},speed);else finishLine()
}
function advance(){g.pending=null;resume()}
function scene(q){
let n=g.h.length, pending=g.pending,idx=pending?n-1:n,away=idx>=22&&idx<=25&&g.h[21].k>=2
let m=[20,21,22,23].includes(idx)||g.bond<0?2:[7,8,12,15,18,26,32,37].includes(idx)?1:0
if(pending&&pending.m!=null)m=pending.m
let line=pending?pending.ret:q.t
let top=pending?'あなた「'+pending.label+'」':q.narr||'上映後、ロビーで。'
let choices=pending?btn(idx===39?'その後へ　▸':'つづき　▸','advance()','primary'):g.order.map(i=>btn(q.os[i].slice(1).split('~')[0],'pick('+i+')')).join('')
draw('<div class="stage" style="--bg:url(b'+q.bg+'.webp)"><div class="top"><span class="tag">'+places[q.bg]+'　'+(idx<40?'CUT '+String(idx+1).padStart(2,'0')+'/40':'上映後')+'</span>'+btn('履歴','historyBox()')+btn('設定','settings()')+'</div><div class="portrait">'+face(g.c,m)+'</div><div class="panel"><div class="speech" onclick="finishLine()"><span class="name">'+who()+(away?'　メッセージ':'')+'</span><div class="narr">'+top+'</div><span id="words"></span></div><div class="choices">'+choices+'</div></div></div>')
typeLine(line)
if(pending)return
window.pick=k=>{
if(g.pending||n!==g.h.length)return
let [raw,ret]=q.os[k].split('~'),s=raw[0],label=raw.slice(1)
if(n===20&&k===1)ret=voice('逆ギレで映像が戻るなら、いくらでも付き合うけどさ。','……責めたかったわけじゃないよ。','待った、今のはちょっと刺さった。','……今は誰のせいか決めなくていいと思う。')
if(n===21&&k>=2)ret=voice('……行ったか。傘くらい持ってけよ。','風邪、ひかないでね。','……あーあ。やっちゃったな。','少し時間を置こう。あとで連絡するね。')
if(n===16&&k===2)ret=voice('じゃあ俺、誰に向かって言い訳してたんだよ。','そっか。今度は一緒に見てね。','俺の人生最大の見せ場が！','……もう一度やってみようか。')
if(n===23&&k===1&&g.bond<0)g.bond+=2
if(n===23&&k===2)g.bond-=3
if(n===39&&k===2)g.bond=Math.min(0,g.bond)
if([0,20,21,25,30,35].includes(n))g.bond+=({0:[1,0,0],20:[2,-4,-2,0],21:[1,1,-3,-3],25:[1,0,0],30:[1,0,-1],35:[0,0,1]})[n][k]
if(raw.startsWith('-')&&/無視|返事をせず|適当に/.test(label))g.bond--
g.h.push({s,k,label,ret,w:[7,26,11,36,13,38,10,39].includes(n)||n>=40?1.5:1,bg:q.bg})
g.log.push([top+'<br>'+who()+'「'+line+'」',label,ret])
if(n>=40)g.used.push(g.queue.shift())
g.order=null
if(ret){g.pending={bg:q.bg,label,ret,m:g.bond<0||n===20||n===21||n===39&&k===2?2:k===2?0:1}}
resume()
}}
function historyBox(){modal('<h3>上映記録</h3>'+g.log.map(([t,l,r])=>'<p>'+t+'</p><strong>あなた　'+l+'</strong><p>'+(r||'')+'</p><hr>').join('')+(!g.log.length?'まだ記録はありません':''))}
function settings(){modal('<h3>設定</h3>文字送り　<select onchange="speed=+this.value;try{localStorage.speed60=speed}catch{};finishLine()">'+[0,12,23,45].map((s,i)=>'<option value="'+s+'" '+(s===speed?'selected':'')+'>'+['一括','速い','標準','ゆっくり'][i]+'</option>').join('')+'</select><p>'+(available?'この端末に自動保存中':'保存できません。ブラウザの設定を確認してください。')+'</p>'+btn('タイトルへ','pop.close();home()'))}
const type=()=>score(g).map(x=>x.win).join('')
function quote(x){let o=x.proof.at(-1);return places[o.bg]+'で「'+o.label+'」'}
function result(){
let t=type(),xs=score(g),cold=g.bond<0
let summary=(g.h[39].k===2?'今日だけの相棒だね。':cold?'いろいろあったね。':g.h[39].k===0?'次の約束、忘れないでね。':'また気が向いたらね。')+voice('口では何とでも言えるけど、','私が今日、素敵だなと思ったのは、','本日の主演賞！ 決め手は、','今日の記録で特に目立ったのは、')+notes[t[1]]+'ところ。'+(cold||g.h[39].k===2?'二人の映画、完成してよかった。':voice('その癖、次の映画でも見せてよ。','また一緒に撮れたら嬉しいな。','次回作も期待してるぞ！','次の作品でも同じ傾向が出るか、楽しみだね。'))
draw('<section>'+btn('‹ タイトル','home()')+' '+btn('履歴','historyBox()')+'<article><img class="face" src="c'+g.c+(cold?2:1)+'.webp"><small>END　／　'+(g.h[39].k===2?'今日だけの相棒':cold?'離れた席で':g.bond>2?'ふたりの監督':'一日だけの相棒')+'</small><h1>'+t+'</h1><small>エニアグラム候補　'+enLabel()+'</small><br><strong>'+titles[t]+'</strong><p>'+who()+'「'+summary+'」</p>'+(g.review?'<b>再検証　'+g.review+' → '+t+'</b>':'')+xs.map(x=>'<div class="row"><span>'+x.pair[0]+'　'+x.p+'%</span><span>'+(100-x.p)+'%　'+x.pair[1]+'</span></div><div class="bar"><div style="width:'+x.p+'%"></div></div>').join('')+'<small>回答の傾向を示す目安。得点が同じ場合は直近の選択を優先。</small><p>'+notes[t[0]]+'。'+notes[t[3]]+'タイプ。</p><b>長所</b>　'+(t[2]==='T'?'課題の核心を整理できる':'人の思いをくみ取れる')+'。'+(t[3]==='J'?'段取りで周囲を支える。':'急な変更にも柔軟。')+'<p><b>短所</b>　'+(t[1]==='N'?'発想が先を走り、細部を飛ばしがち。':'目の前に集中して別の可能性を見落としがち。')+(t[0]==='E'?'相手が考える間も大切に。':'頭の中の結論が周りに伝わりにくいことも。')+'</p><div class="choices">'+btn('性格分析・エニアグラムを見る',"document.getElementById('insight').scrollIntoView()",'primary')+btn('結果画像を保存','picture()')+btn('SNSでシェア','shareIt()')+'</div></article><article id="reply"></article>'+insights()+'<article><h3>フィルムに残った理由</h3>'+xs.map(x=>'<p><strong>'+x.win+'　'+notes[x.win]+'</strong><br>'+quote(x)+'。ほかの場面を含めて'+x.n+'回中'+x.proof.length+'回、この方向を選んだ。'+(Math.abs(x.d)<=1?' かなり僅差。':'')+'</p>').join('')+'</article>'+btn('もう一度遊ぶ','selectCast(0)')+'</section>')
reply(voice('で、異議は？','どう感じた？','感想タイム！','検討したい点はある？'),['納得した！','こんなの俺じゃないよ','他のタイプが良かった','本当にこのタイプなの？'],false)}
function reply(t,os,scroll=true){$('reply').innerHTML='<strong>'+who()+'</strong><p>'+t+'</p><div class="choices">'+os.map((o,i)=>btn(o,'debate('+i+')')).join('')+'</div>';if(scroll)$('reply').scrollIntoView({block:'center'})}
function debate(i){if(i===0&&$('reply').innerText.includes('タイトルに戻る'))return home();if(i===0)return reply(voice('素直じゃん。じゃ、またな。','聞いてくれてありがとう。','これにてクランクアップ！','了解。記録は残しておくね。'),['タイトルに戻る','やっぱり反論する'])
if(i===3)return compare('')
reply(voice('じゃあ、何タイプだと思うわけ？','どのタイプがしっくりくる？','対抗馬を指名して！','比較したい候補を選んで。'),[])
$('reply').innerHTML+='<div class="types">'+Object.keys(titles).sort().map(t=>btn(t,"compare('"+t+"')")).join('')+'</div>'}
function compare(t){let xs=score(g),diff=xs.map((x,i)=>i).filter(i=>t&&t[i]!==xs[i].win)
if(!diff.length)diff=[xs.map(x=>Math.abs(x.d)).indexOf(Math.min(...xs.map(x=>Math.abs(x.d))))]
const example={E:'みんなと話したい',I:'今は一人でいたい',S:'実際に何が見えた？',N:'もしかして、こういうこと？',T:'どっちが公平かな',F:'相手はどう感じるかな',J:'今決めちゃおう',P:'その時に考えよう'}
let line=(t===type()?'あれ、同じだよ。':t?t+'か。':'一番迷ったのはここ。')+diff.map(i=>{
let x=xs[i],other=t&&t[i]!==x.win?t[i]:x.pair.replace(x.win,''),o=x.proof.find(y=>y.bg!==8)||x.proof[0]
return '<p>'+places[o.bg]+'で「'+o.label+'」'+voice('って言ったよな？ こっちは覚えてるぞ。','って言ってたの、覚えてる？','って言ってたじゃん！','という返事があったね。')+'</p><p>「'+example[other]+'」（'+other+'）より、「'+example[x.win]+'」（'+x.win+'）に近い返事が目立ったんだ。'+(Math.abs(x.d)<=1?'でも、かなり迷ったよ。':'')+'</p>'}).join('')
reply(line,[]);$('reply').innerHTML+='<div class="choices">'+btn('あの時は特別だった。再検証して','retry(['+diff+'])')+btn('別のタイプなら？','debate(2)')+btn('納得した！','debate(0)')+'</div>'}
function retry(ids){let queue=ids.flatMap(i=>[i+4,i+8].filter(j=>!g.used.includes(j)))
if(!queue.length)return reply('この違いはもう二度確かめたよ。別の日ならどうなるか、新しい物語で試してみる？',['納得した！','別のタイプと比べる'])
g.review=type();g.queue=queue;g.done=false;resume()}
async function shareIt(){let text='『きみと、最後の60秒。』 私は '+type()+'｜'+titles[type()]+' ／ エニアグラム候補 '+enLabel()+' #きみろく診断',url=location.protocol.startsWith('http')?location.href:''
if(navigator.share)try{await navigator.share({text,url:url||undefined});return}catch(e){if(e.name==='AbortError')return}
window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(text+' '+url),'_blank','noopener')}
async function picture(){let c=document.createElement('canvas'),a=c.getContext('2d'),im=document.querySelector('.face');try{await im.decode()}catch{await im.decode()}c.width=1080;c.height=1080;a.fillStyle='#efecff';a.fillRect(0,0,1080,1080);a.save();a.beginPath();a.rect(570,0,510,490);a.clip();a.drawImage(im,585,35,465,465*im.naturalHeight/im.naturalWidth);a.restore();a.fillStyle='white';a.fillRect(35,490,1010,550)
function txt(s,x,y,size){a.fillStyle=cast[g.c][5];a.font='bold '+size+'px sans-serif';a.fillText(s,x,y,950)}
txt('きみと、最後の60秒。',60,120,46);txt(type(),55,325,156);txt(titles[type()],62,420,44);score(g).forEach((x,i)=>{let y=585+110*i;txt(x.pair[0]+' '+x.p+'%',80,y,36);txt((100-x.p)+'% '+x.pair[1],860,y,36);a.fillStyle='#ffd1c1';a.fillRect(225,y-30,600,30);a.fillStyle=cast[g.c][5];a.fillRect(225,y-30,6*x.p,30)});txt('エニアグラム候補　'+enLabel()+'　／　with '+cast[g.c][1],80,995,30)
try{let u=c.toDataURL();modal('<h3>長押しでも保存できます</h3><img src="'+u+'"><a href="'+u+'" download="kimi60-'+type()+'.png">PNGを保存</a>')}catch{modal('画像保存は公開先のブラウザでご利用ください。')}}
home()
