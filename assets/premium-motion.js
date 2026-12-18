/* Progressive enhancement only. Content is visible before this script runs. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const hero = document.querySelector('#intro');
  const prism = document.querySelector('#prism');
  if (!hero || !prism) return;
  if (!reduced.matches) prism.classList.add('prism-enter');
  // Composite the existing high-resolution artwork: no redraw of 166 plates each frame.
  const drift = prism.animate([
    {translate:'0 0',rotate:'-1deg'},
    {translate:'0 -10px',rotate:'1deg'},
    {translate:'0 0',rotate:'-1deg'}
  ], {duration:12500,iterations:Infinity,easing:'ease-in-out'});
  drift.pause();
  let visible = false;
  const sync = () => {
    const modalOpen = !!document.querySelector('dialog[open]');
    if (!reduced.matches && visible && !document.hidden && !modalOpen) drift.play();
    else { drift.pause(); if (reduced.matches) drift.currentTime=0; }
  };
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.05}).observe(hero);
  new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  // Native dialogs retain Escape, focus trapping and focus restoration.
  document.querySelectorAll('[data-nx-open]').forEach(button=>{
    const dialog=document.getElementById(button.dataset.nxOpen);
    if (!dialog) return;
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-controls',dialog.id);
    button.setAttribute('aria-expanded','false');
    new MutationObserver(()=>button.setAttribute('aria-expanded',String(dialog.open))).observe(dialog,{attributes:true,attributeFilter:['open']});
  });
  const skip=document.createElement('a');
  skip.href='#solutions';skip.className='premium-skip';skip.textContent='Перейти к содержанию';
  document.body.prepend(skip);
})();
