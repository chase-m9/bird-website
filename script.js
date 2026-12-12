document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'));});}
 const form=document.querySelector('.suggestion-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const selected=[...form.querySelectorAll('input[name="bird"]:checked')].map(x=>x.value);const other=form.querySelector('#other').value.trim();if(!selected.length&&!other){form.querySelector('.form-message').textContent='';return;}const subject=encodeURIComponent('Bird suggestions');const body=encodeURIComponent(selected.join(', ')+'\\n'+other);window.location.href='mailto:clem.mayflower@gmail.com?subject='+subject+'&body='+body;});}
});
document.addEventListener('DOMContentLoaded',()=>{
 const quiz=document.querySelector('#bird-quiz');
 if(!quiz) return;
 quiz.addEventListener('submit',event=>{
   event.preventDefault();
   const counts={owl:0,macaw:0,vulture:0,hummingbird:0};
   for(let i=1;i<=5;i++){const answer=quiz.querySelector(`input[name="q${i}"]:checked`);if(answer)counts[answer.value]++;}
   const winner=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];
   const results={
     owl:"You're an owl! Observant, thoughtful, and maybe a little bit of a night owl. (pun intended)",
     macaw:"You're a scarlet macaw! Colorful, social, and definitely not afraid to stand out. YOU ARE THE LIFE OF THE PARTY WOOOOOO!!!!!", 
     vulture:"You're a bearded vulture! Independent, curious, and a little unconventional, but that makes you you!", 
     hummingbird:"You're a hummingbird! Tiny but mighty, always moving, and absolutely full of energy; You make the most out of every little moment!"
   };
   document.querySelector('#quiz-result').textContent=results[winner];
 });
});
