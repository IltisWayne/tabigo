const fs=require('fs');eval(fs.readFileSync(__dirname+'/vocab.js','utf8')+';globalThis.C=CARDS;globalThis.R=romaji;globalThis.D=DECKS');
const ids=new Set();let bad=0;const e=(m,c)=>{bad++;console.log(m,c.id)};
for(const c of C){if(ids.has(c.id))e('doppelt',c);ids.add(c.id);if(!c.de||!(c.lv>=1&&c.lv<=3))e('Feld fehlt',c);
 if(c.s&&!(c.sk&&c.sd))e('Satz unvollständig',c);
 for(const k of [c.kana,c.sk||''])if(/[^a-z' ]/.test(R(k)))e('Romaji: '+R(k),c);
 // Kana der Vorlage müssen in gleicher Reihenfolge in der Lesung stehen
 for(const [j,k] of [[c.jp,c.kana],[c.s||'',c.sk||'']]){let p=0;const h=k.replace(/ /g,'');for(const ch of j.replace(/[^ぁ-ゖァ-ヶー]/g,'')){p=h.indexOf(ch,p);if(p<0){e('Lesung passt nicht: '+j+' / '+k,c);break}p++}}}
for(const d of D)console.log(d.id,C.filter(c=>c.deck===d.id).length);
console.log(C.length,'Karten,',bad,'Fehler');console.log(R('チェックイン を おねがいします'),'|',R('いっしょ に まっちゃ'),'|',R('しんいち は スーパー'));process.exit(bad?1:0)
