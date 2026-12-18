// Each marked choice contributes one observation. No changes to the four axes.
const habits=[
 ['言いたいことを言う',[[0,1],[6,2],[9,2],[20,1],[20,3],[21,2],[23,2],[39,2]]],
 ['笑いに変える',[[6,1],[11,2],[13,2],[16,1],[20,2],[22,1],[30,1]]],
 ['距離を置く',[[0,2],[2,2],[4,2],[7,2],[12,2],[21,2],[21,3],[39,2]]],
 ['相手を気づかう',[[5,1],[9,1],[13,1],[18,1],[23,1],[28,1],[33,1],[35,0],[35,1],[38,1]]],
 ['先に動く',[[4,0],[10,0],[15,0],[19,0],[24,0],[25,0],[29,0],[34,0]]]
]
const enNames=['','改革する人','助ける人','達成する人','個性を大切にする人','探究する人','慎重に備える人','楽しさを探す人','挑戦する人','平和を望む人']
const enText=['','納得できる基準で、ちゃんとやりたい。自分にも厳しくなりやすい。','人の役に立てたと感じると嬉しい。自分の望みを後回しにしやすい。','頑張った分だけ結果を出したい。評価が気になって休みづらいことも。','自分にしか出せない色を残したい。人と比べると、自分らしさを見失うことも。','自分で仕組みを理解したい。考えがまとまるまで抱え込みやすい。','信じられる仲間や見通しがほしい。心配な点が次々と浮かぶことも。','楽しみを増やして、可能性を残しておきたい。気まずい話を笑いで流すことも。','自分のことは自分で決めたい。身を守ろうとした言葉が強く響くことも。','無理せず穏やかに過ごしたい。場を丸く収めるうちに本音が隠れることも。']
// Four opportunities per type across the main story. Motivations in the optional scene weigh twice as much.
const clues=[[],[[9,0],[14,0],[20,0],[33,0]],[[5,1],[9,1],[18,1],[35,0]],[[10,0],[17,0],[24,0],[26,0]],[[11,1],[25,2],[27,1],[31,1]],[[6,0],[11,0],[22,0],[26,1]],[[4,0],[18,0],[29,0],[34,0]],[[6,1],[10,1],[14,1],[37,0]],[[0,1],[9,2],[20,3],[39,2]],[[0,0],[21,1],[24,1],[35,1]]]
const backstage=[
['朝、あのチケット拾った時さ。何が気になった？','1使っていい券なのか、ちゃんと確かめたかった','5裏に何が書いてあるのか知りたかった','9取り合いで気まずくなるのは嫌だった'],
['シロの映画、誰か一人に感想を聞けるなら？','2館長さん。少しでも喜んでくれたかな','6信頼できる友達。安心して本音を聞けそう','7子どもたち！ 予想外の感想が出そう'],
['もし別の組に「うちと同じ映画にして」って言われたら？','3もっといい結果を出せるなら考える','4嫌だな。二人だけの色は残したい','8こっちの映画はこっちで決めたい'],
['あの真っ黒な１０秒。いちばん避けたかったのは？','1間違いに気づいたのに見て見ぬふりすること','6何が起きたかわからないまま進むこと','8勝手に自分のせいにされること'],
['雨の中で、どんな一言がほしかった？','2「一緒にいてくれて助かった」','4「その気持ち、ちゃんとわかるよ」','9「もう大丈夫。ゆっくり話そう」'],
['もう一回だけ撮れるなら、どうしたい？','3今度こそ会場で一番ウケたい','5どう撮ればうまくいくか試したい','7次は思いっきりふざけたい！'],
['映画に一つだけ賞をもらえるとしたら？','1最後まで丁寧に作ったで賞','4ほかの誰にも撮れないで賞','7見てるだけで楽しくなるで賞'],
['後輩が同じ失敗をしたら、どんな先輩でいたい？','2いつでも手を貸せる人','5原因をわかりやすく教えられる人','8責められたら前に出て守れる人'],
['何年後かに今日を思い出すなら、どんな一日がいい？','3自分にもできるって証明できた日','6信じていい人ができた日','9最後はほっとできた日']]
function analyze(s){
 const match=([i,k])=>s.h[i]?.k===k
 const acts=habits.map(([name,keys])=>({name,items:keys.filter(match).map(([i])=>s.h[i].label),max:new Set(keys.map(x=>x[0])).size}))
 const rank=clues.map((keys,id)=>{
 let evidence=keys.filter(match).map(([i])=>s.h[i].label),why=(s.why||[]).filter(x=>x[0]===String(id)).map(x=>x.slice(1))
 return {id,evidence,why,points:evidence.length+2*why.length}
 }).slice(1).sort((a,b)=>b.points-a.points)
 return {acts,rank,leaders:rank.filter(x=>x.points===rank[0].points&&x.points)}
}
function enLabel(){let {leaders}=analyze(g);return !leaders.length?'保留':leaders.length>3?'候補多数':'タイプ '+leaders.map(x=>x.id).join('・')}
function insights(){
 const {acts,rank,leaders}=analyze(g),k=g.h.map(x=>x.k),n=g.why?.length||0
 let first=[voice('自分から謝ったな。あれ、助かった。','先に謝ってくれたね。','先に謝られると、こっちも背筋伸びるわ。','確認不足を先に認めてくれたね。'),voice('『は？ そっちだって』って、返しだけは速かったよな。','あの時、強く言い返したよね。','あの『は？』、雨音よりはっきり聞こえたぞ！','疑われた瞬間、そっちの確認はどうかと聞き返したね。'), g.c===2?'暗い映画の冗談、あれでだいぶ気が楽になった！':'あの暗い映画の冗談、今なら笑えるかも。','映ってたって、はっきり反論したね。'][k[20]]
 let follow=['そのあと、誰のせいかよりも直せるかを聞いてた。','そのあと『話してくれてありがと』って言ってくれたの、覚えてるよ。','あとからも、疑われて怒ったことを隠さなかったね。'][k[23]]
 let label=k[20]===1?['言い返して、切り替える','言い返しても、歩み寄れる','怒った理由まで伝える'][k[23]]:['先に謝る','反発する','冗談でかわす','事実を伝える'][k[20]]
 
 return '<article id="insight"><small>TAKE 02　／　性格分析</small><h2>'+label+'</h2><p><strong>'+who()+'</strong>「'+first+(k[21]>=2?' いったん離れたよね。':' ')+follow+'」</p>'+(k[20]===1?'<p><strong>逆ギレ　＋１点</strong>　「言いたいことを言う」に加算</p>':'')+'<small>その反応を選んだ回数 ／ 選べた場面数</small>'+acts.map(x=>'<details><summary>'+x.name+'　'+x.items.length+' / '+x.max+'</summary>'+ (x.items.map(o=>'<p>「'+o+'」</p>').join('')||'今回は選ばなかったよ。')+'</details>').join('')+'<small>１場面につき各項目１点。複数に入ることもあります。４軸の点数には加算しません。</small></article>'+
 '<article id="ennea"><small>TAKE 03　／　エニアグラム候補</small><h2>'+enLabel()+'</h2><p>'+(n===9?'本編とおまけの会話から見た傾向。':'本編の選択からの仮予想。おまけの会話で、そうした理由も聞かせて。')+(leaders.length>1?' 首位は同点です。':'')+'</p>'+
 (n<9?'<div class="choices">'+btn(n?'本音トークの続き　'+n+'/9':'おまけの本音トークへ（全９話）','whyStart()','primary')+'</div>':'')+
 rank.map((x,i)=>'<details '+(leaders.length<=3&&leaders.includes(x)?'open':'')+'><summary>'+x.id+'　'+enNames[x.id]+'　'+x.points+'点</summary><p>'+enText[x.id]+'</p>'+[...x.why,...x.evidence].slice(0,3).map(z=>'<p>「'+z+'」</p>').join('')+'</details>').join('')+'<small>各タイプとも本編４場面は各１点、本音トーク３場面は各２点。最高10点。逆ギレだけでタイプは決めません。ゲーム独自の推測です。</small></article>'
}
function whyStart(){g.why??=[];g.talking=true;whyScene()}
function whyScene(){
 let i=g.why.length
 if(i>=9||!g.talking){g.talking=false;save();result();$('ennea').scrollIntoView();return}
 const [t,...os]=backstage[i]
 if(!g.wOrder){g.wOrder=[...os];for(let j=2;j>0;j--){let k=Math.floor(Math.random()*(j+1));[g.wOrder[j],g.wOrder[k]]=[g.wOrder[k],g.wOrder[j]]}}
 save()
 draw('<div class="stage" style="--bg:url(b8.webp)"><div class="top"><span class="tag">本音トーク　'+(i+1)+'/9</span>'+btn('結果に戻る','g.talking=false;whyScene()')+'</div><div class="portrait">'+face(g.c,i===3?2:i%2)+'</div><div class="panel"><div class="speech" onclick="finishLine()"><span class="name">'+who()+'</span><div class="narr">'+(i===0?voice('本編は終わり。ここからは本音で頼むぞ。','最後に、少しだけお話ししよう。','おまけ映像、スタート！','行動の理由も少し聞かせて。'):i===3?'あの時の返事は「'+g.h[20].label+'」':g.why[i-1]==='-'?'それはパスでいいよ。':'あなた「'+g.why[i-1].slice(1)+'」')+'</div><span id="words"></span></div><div class="choices">'+[...g.wOrder,'-わからない・パス'].map((x,j)=>btn(x.slice(1),'whyPick('+j+')')).join('')+'</div></div></div>')
 typeLine(t)
}
function whyPick(j){const x=g.wOrder[j]||'-';g.log.push([backstage[g.why.length][0],x.slice(1)||'パス']);g.why.push(x);g.wOrder=null;whyScene()}
