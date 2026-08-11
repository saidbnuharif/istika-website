document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js");
  const items=document.querySelectorAll(".csr-reveal,.csr-image-reveal");
  if(!items.length) return;
  if(!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("csr-visible"));return;}
  const observer=new IntersectionObserver((entries,obs)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("csr-visible");obs.unobserve(entry.target);}})},{threshold:.12,rootMargin:"0px 0px -50px 0px"});
  items.forEach(x=>observer.observe(x));
});
