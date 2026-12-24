/* Fills the theory section of pages outside the experiment library; the page names its note in data-note. */
(()=>{'use strict';const el=document.getElementById('theory');if(el){el.innerHTML=QSeq.theoryHTML(el.dataset.note,el.dataset.title);QSeq.showAbout(el.dataset.note);}})();
