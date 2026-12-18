// A separate, editable reading of conversations. Never read the player's four-letter result.
const dialogues=[
 {pair:'EI',cuts:[2,12,17,32,37],title:'上映後の過ごし方',scene:'打ち上げに誘われた帰り道。相手に言われて嬉しいのは？',
 E:['人の輪に誘ってくれる人','みんな、まだいるって！ 一緒に顔出そうよ。','今日は二人だけがいい時は、先に伝えてみて。'],
 I:['二人の時間を大切にする人','ちょっと歩かない？ 二人でもう少し話したい。','にぎやかに遊びたい日は、自分から誘うのもあり。']},
 {pair:'SN',cuts:[6,11,22,27],title:'話が弾むきっかけ',scene:'シロが写った古い写真を見せた。続きを聞きたいのは？',
 S:['小さな発見を一緒に楽しむ人','見て、首輪の星！ チケットのスタンプと同じ形だよ。','空想を楽しみたい時は「もしもの話だけど」と切り出すと伝わりやすそう。'],
 N:['もしもの話を広げてくれる人','もしシロが映画の監督だったら、どんな話にするかな？','今すぐ答えが必要な時は、先にそれを伝えておこう。']},
 {pair:'TF',cuts:[9,13,23,28,33],title:'トラブルのあと',scene:'撮ったはずの動画が真っ黒。最初にほしい一言は？',
 T:['一緒に解決策を探してくれる人','別の動画が残ってるかも。一緒に探そう。','まず話だけ聞いてほしい日は、そのひと言を添えてみて。'],
 F:['先に気持ちを受け止めてくれる人','あんなに頑張ったのに悔しいよね。ちょっと休もっか。','すぐ動きたい時は、具体的に頼むと足並みがそろいそう。']},
 {pair:'JP',cuts:[4,10,24,29,39],title:'次の約束',scene:'翌朝、相手からメッセージ。思わず返信したくなるのは？',
 J:['次の予定を具体的に決めてくれる人','土曜の２時、駅前でどう？ お店は予約しとくよ。','自由に動きたい日は、集合時間だけ決めるのも手。'],
 P:['その日の気分に付き合ってくれる人','今日、暇になったら連絡して。行き先は歩きながら決めよ！','外せない予定だけは早めに共有しておくと安心。']}
]
function readMatch(s){
 const rows=dialogues.map((q,i)=>{
  const votes=q.cuts.map(j=>s.h[j]).filter(o=>o&&q.pair.includes(o.s))
  const diff=votes.reduce((a,o)=>a+(o.s===q.pair[0]?1:-1),0)
  const own=diff===0?'':q.pair[+(diff<0)]
  const manual=s.wishes?.[i]
  const pick=manual===undefined||manual===null?own:manual
  const source=votes.find(o=>o.s===own)
  return {q,own,pick,manual,source,weight:!pick?0:manual?6:Math.abs(diff)}
 })
 const all=Object.keys(titles).map(t=>({t,miss:rows.flatMap((r,i)=>r.pick&&r.pick!==t[i]?[i]:[])}))
 for(const a of all)a.cost=a.miss.reduce((sum,i)=>sum+rows[i].weight,0)
 return {rows,all:all.sort((a,b)=>a.cost-b.cost)}
}
function matchCard(){
 const {rows,all}=readMatch(g),best=all.filter(a=>!a.cost),specific=rows.filter(x=>x.pick)
 const chosen=rows.filter(x=>x.manual!=null).length
 const heading=best.length<=4?best.map(a=>a.t).join(' ・ '):'まだ絞りきれないみたい'
 let note=chosen===4?'選んだ４場面の好みを反映したよ。':!chosen?'本編で選んだ会話に近い返しをする相手を、仮に当てはめたよ。':'自分で選んだ相手の返事を優先したよ。未回答のところは本編からの予想だよ。'
 if(best.length>1)note+=' 差がつかなかったところは、両方を候補に残したよ。'
 const contrast=rows.find(r=>r.manual&&r.own&&r.manual!==r.own)
 if(contrast)note+=' 「'+contrast.q.title+'」では、自分が選んだ言葉と相手に望む返事が違ったね。'
 const examples=rows.map(({q,own,pick,manual,source},i)=>{

  return '<details class="wish"><summary>'+q.title+'　'+(pick||'自由')+'</summary>'+
  (source?'<p>あなたは'+places[source.bg]+'で「'+source.label+'」を選んだよ。</p>':'<p>本編ではどちらも同じくらい選んだよ。</p>')+
  '<p>'+q.scene+'</p><div class="choices">'+[...q.pair,''].map(x=>btn(x?'「'+q[x][1]+'」':'どっちもあり', "setWish("+i+",'"+x+"')",manual===x?'primary':'')).join('')+'</div>'+
  (manual!=null&&own&&manual&&manual!==own?'<p>自分が返す言葉と、相手からほしい言葉が違うところだね。</p>':'')+'</details>'
 }).join('')
 return '<small>次の相棒　／　16タイプ相性予想</small><h2>'+heading+'</h2>'+
 (specific.length?'<p>'+specific.map(x=>x.q[x.pick][0]).join('。')+'。</p>':'')+
 '<p>'+note+'</p><div class="sample">'+voice('自分が言うのと、言われたいのは別だろ？','こんな返事が来たら、どう感じるかな？','次の相棒オーディション、やろうぜ！','自分の返事と、欲しい返事を比べてみよう。')+'</div>'+
 '<h3>相手に何て言ってほしい？　'+chosen+'/4</h3>'+examples+
 '<div class="row">'+btn('本編の予想に戻す','setWish(-1)')+btn('16タイプを比較','comparePartners()')+'</div>'+
 '<small>会話の好みを16タイプに当てはめたゲーム内の予想です。あなたのタイプや相棒の関係値は使いません。</small>'
}
function setWish(i,x){
 if(i<0)delete g.wishes
 else{g.wishes??={};g.wishes[i]=x}
 save();const box=$('match');box.innerHTML=matchCard()
 const next=[0,1,2,3].find(j=>g.wishes?.[j]==null)
 if(i>=0&&next!=null){const el=box.querySelectorAll('.wish')[next];el.open=true;el.scrollIntoView({block:'center'})}
 else box.scrollIntoView({block:'start'})
}
function comparePartners(){
 const {rows,all}=readMatch(g)
 modal('<h3>16タイプの返事を比べる</h3><p>選んだ希望や予想に近い順。同じ条件なら同じグループだよ。</p>'+all.map(({t,miss,cost},i)=>{
 const focus=miss[0]??2
 return (i===0||(cost>0&&all[i-1].cost===0)?'<h4>'+(cost?'違いが出る候補':'希望や予想に合う候補')+'</h4>':'')+
 '<details><summary>'+t+'　'+titles[t]+'</summary>'+rows.map(({q,pick},j)=>'<p><strong>'+q.title+(pick&&pick!==t[j]?'　・違いあり':'')+'</strong><br>「'+q[t[j]][1]+'」</p>').join('')+'<p>'+rows[focus].q[t[focus]][2]+'</p></details>'
 }).join(''))
}
