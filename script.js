const reveals=document.querySelectorAll('.reveal');
const obs=new IntersectionObserver((entries)=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('visible'),i*70);
      obs.unobserve(e.target);
    }
  });
},{threshold:0.1});
reveals.forEach(el=>obs.observe(el));

function submitForm(){
  const name=document.getElementById('fname').value.trim();
  const email=document.getElementById('femail').value.trim();
  const company=document.getElementById('fcompany').value.trim();
  const msg=document.getElementById('fmessage').value.trim();

  if(!name||!email||!msg){
    alert('Please fill in your name, email, and message.');
    return;
  }

  const btn=document.querySelector('#contact-form .btn-lime');
  btn.textContent='Sending…';
  btn.style.opacity='0.6';

  const templateParams = {
    name: name,
    email: email,
    company: company,
    message: msg
  };

  emailjs.send("service_aeepqaz", "template_h1fwcbr", templateParams)
    .then(function(response){
      btn.textContent='Sent ✓';
      
      const m=document.getElementById('form-msg');
      m.style.display='block';

      ['fname','femail','fcompany','fmessage']
        .forEach(id=>document.getElementById(id).value='');

    })
    .catch(function(error){
      alert('Failed to send message. Please try again.');
      btn.textContent='Send Message →';
      btn.style.opacity='1';
      console.error('EmailJS Error:', error);
    });
}