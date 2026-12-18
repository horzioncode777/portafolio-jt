// Remove decorative headings while preserving the labels in Skills.
module.exports = function removeSectionLabels(html, pageName) {
 if(pageName==='habilidades.html')return html;
 let skills='';
 if(pageName==='index.html'){
  html=html.replace(/<section\b[^>]*\bid="habilidades"[^>]*>[\s\S]*?<\/section>/,section=>{
   skills=section;
   return '<!-- preserved-skills-section -->';
  });
 }
 html=html.replace(/<(div|span)\b[^>]*\bclass="(?:kicker|eyebrow|contact-eyebrow|career-eyebrow|outline-label|project-evidence-context)"[^>]*>[\s\S]*?<\/\1>/g,'');
 html=html.replace(/(<div class="case-banner(?: [^"]*)?"><div>)<span>[^<]*<\/span>/g,'$1');
 return skills?html.replace('<!-- preserved-skills-section -->',skills):html;
};
