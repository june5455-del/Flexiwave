/* Contact form — Web3Forms async submit (정적 사이트, 서버 불필요) */
(function(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const btn = document.getElementById('submit-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // honeypot tripped → silently ignore
    if(form.querySelector('[name=botcheck]')?.checked) return;

    const key = form.querySelector('[name=access_key]').value;
    if(!key || key === 'YOUR_ACCESS_KEY_HERE'){
      alert('폼이 아직 연결되지 않았습니다 (Web3Forms access key 미설정).');
      return;
    }

    btn.disabled = true;
    const original = btn.textContent;
    btn.textContent = 'Sending…';

    try{
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form),
      });
      const data = await res.json();
      if(res.ok && data.success){
        form.classList.add('is-sent');
      }else{
        throw new Error(data.message || 'send failed');
      }
    }catch(err){
      btn.disabled = false;
      btn.textContent = original;
      alert('전송에 실패했습니다. 잠시 후 다시 시도하거나 이메일로 직접 연락주세요.');
    }
  });
})();
