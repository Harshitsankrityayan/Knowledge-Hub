const s=document.getElementById('search'),r=document.getElementById('results');
function draw(list){
r.innerHTML='';
list.forEach(w=>{
r.innerHTML+=`<div class="card"><h2>${w.name}</h2>
<p><b>Meaning:</b> ${w.meaning}</p>
<p><b>Hindi:</b> ${w.hindi}</p>
<p><b>Synonyms:</b> ${w.syn}</p>
<p><b>Antonyms:</b> ${w.ant}</p>
<p><b>Example:</b> ${w.ex}</p>
<p class='small'>SSC Importance: ★★★★★</p></div>`;
});
if(!list.length)r.innerHTML="<p>No matching word.</p>";
}
draw(WORDS);
s.oninput=()=>draw(WORDS.filter(w=>w.name.toLowerCase().includes(s.value.toLowerCase())));
