const stories = [
 {category:"India",date:"DD MMM YYYY",hi:"यहाँ अपनी सत्यापित भारत-संबंधी खबर की हेडलाइन जोड़ें",en:"Add your verified India news headline here",descHi:"इस नमूना कार्ड को प्रकाशित करने से पहले वास्तविक रिपोर्ट, संदर्भ और स्रोत से बदलें।",descEn:"Replace this sample card with a verified report, context and source before publishing.",mark:"INDIA"},
 {category:"Politics",date:"DD MMM YYYY",hi:"राजनीति से जुड़ी रिपोर्ट का शीर्षक यहाँ लिखें",en:"Write your politics report headline here",descHi:"दावे, आधिकारिक बयान और विपक्षी प्रतिक्रिया को स्पष्ट स्रोतों के साथ शामिल करें।",descEn:"Include claims, official statements and responses with clear sourcing.",mark:"POLITICS"},
 {category:"Haryana",date:"DD MMM YYYY",hi:"हरियाणा की स्थानीय खबर का शीर्षक यहाँ लिखें",en:"Write your Haryana local news headline here",descHi:"जिला, स्थान, संबंधित पक्ष और पुष्टि की गई जानकारी जोड़ें।",descEn:"Add the district, location, relevant parties and confirmed information.",mark:"HARYANA"},
 {category:"Ground Reports",date:"DD MMM YYYY",hi:"ग्राउंड रिपोर्ट: मुद्दे को समझाने वाला शीर्षक",en:"Ground report: a clear headline about the issue",descHi:"मैदान से रिपोर्टिंग में स्थान, तारीख, प्रत्यक्षदर्शी और दस्तावेज़ी पुष्टि दें।",descEn:"For field reporting, include location, date, eyewitnesses and documentary confirmation.",mark:"GROUND"},
 {category:"World",date:"DD MMM YYYY",hi:"दुनिया की खबर का सत्यापित शीर्षक यहाँ जोड़ें",en:"Add a verified world news headline here",descHi:"अंतरराष्ट्रीय खबर के लिए मूल स्रोत और समय-संदर्भ अवश्य दें।",descEn:"For international stories, cite original sources and the relevant time context.",mark:"WORLD"},
 {category:"Explainers",date:"DD MMM YYYY",hi:"किसी महत्वपूर्ण मुद्दे को आसान भाषा में समझें",en:"Explain an important issue in plain language",descHi:"कानून, नीति या घटना के प्रभाव को तथ्य और पृष्ठभूमि के साथ समझाएँ।",descEn:"Explain the impact of a law, policy or event with facts and background.",mark:"EXPLAIN"}
];
let lang="hi", activeCategory="all";
const grid=document.getElementById("storyGrid"), search=document.getElementById("searchInput"), filter=document.getElementById("categoryFilter");
function render(){
 const q=search.value.toLowerCase().trim();
 const list=stories.filter(s=>(activeCategory==="all"||s.category===activeCategory)&&(!q||[s.category,s.hi,s.en,s.descHi,s.descEn].join(" ").toLowerCase().includes(q)));
 grid.innerHTML=list.map(s=>`<article class="story-card"><div class="story-visual"><span>${s.mark}</span><b>KAMS NEWS • STORY PLACEHOLDER</b></div><div class="story-content"><div class="story-meta"><strong>${s.category}</strong><span>${s.date}</span></div><h3>${lang==="hi"?s.hi:s.en}</h3><p>${lang==="hi"?s.descHi:s.descEn}</p><a class="read-more" href="mailto:contact@kamsnews.com?subject=Website%20story%20update">${lang==="hi"?"स्टोरी अपडेट करें":"Update this story"} ↗</a></div></article>`).join("");
 document.getElementById("emptyState").hidden=list.length!==0;
}
document.getElementById("langToggle").addEventListener("click",()=>{
 lang=lang==="hi"?"en":"hi";document.documentElement.lang=lang;
 document.getElementById("langToggle").textContent=lang==="hi"?"English":"हिन्दी";
 document.querySelectorAll("[data-hi][data-en]").forEach(el=>{el.innerHTML=el.dataset[lang]});
 search.placeholder=lang==="hi"?"खबर खोजें / Search stories":"Search stories";
 render();
});
document.querySelectorAll(".nav a[data-cat]").forEach(a=>a.addEventListener("click",()=>{activeCategory=a.dataset.cat;filter.value=activeCategory;document.querySelectorAll(".nav a").forEach(x=>x.classList.remove("active"));a.classList.add("active");render()}));
filter.addEventListener("change",()=>{activeCategory=filter.value;render()});search.addEventListener("input",render);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
const now=new Date();document.getElementById("year").textContent=now.getFullYear();document.getElementById("today").textContent=now.toLocaleDateString("en-IN",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});
render();