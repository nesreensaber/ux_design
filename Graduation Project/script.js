
const stages = [
{
en:"Project Discovery & Problem Definition",
ar:"اكتشاف المشروع وتحديد المشكلة",
descEn:"Understand the project, its problem, goals, and scope.",
descAr:"فهم المشروع والمشكلة التي يعالجها والأهداف ونطاق التطبيق.",
purposeEn:"Define a clear direction for the product before starting the design process.",
purposeAr:"تحديد اتجاه واضح للتطبيق قبل البدء في عملية التصميم.",
deliverEn:["Project background and concept","Problem statement","Project goals","Project scope"],
deliverAr:["خلفية المشروع وفكرته","تحديد المشكلة","أهداف المشروع","نطاق المشروع"],
promptEn:"Add your project discovery research and problem statement.",
promptAr:"أضيفوا بحث اكتشاف المشروع وصياغة المشكلة."
},
{
en:"User Research",
ar:"بحث المستخدمين",
descEn:"Study users, their needs, habits, concerns, and behaviors.",
descAr:"دراسة المستخدمين واحتياجاتهم وعاداتهم ومخاوفهم وسلوكهم.",
purposeEn:"Understand the target audience through research instead of assumptions.",
purposeAr:"فهم الجمهور المستهدف من خلال البحث بدلًا من الافتراضات.",
deliverEn:["Research objectives","Interview questions","Survey results","Key research findings"],
deliverAr:["أهداف البحث","أسئلة المقابلات","نتائج الاستبيان","أهم نتائج البحث"],
promptEn:"Add survey charts, interviews, and research findings.",
promptAr:"أضيفوا نتائج الاستبيان والمقابلات وأهم الاستنتاجات."
},
{
en:"Competitor Analysis",
ar:"تحليل المنافسين",
descEn:"Analyze similar applications and compare their features and user experience.",
descAr:"تحليل التطبيقات المنافسة ومقارنة خصائصها وتجربة المستخدم فيها.",
purposeEn:"Identify competitors' strengths, weaknesses, and opportunities.",
purposeAr:"تحديد نقاط القوة والضعف والفرص المتاحة.",
deliverEn:["Competitor list","Feature comparison","Strengths and weaknesses","Market opportunities"],
deliverAr:["قائمة المنافسين","مقارنة الخصائص","نقاط القوة والضعف","الفرص المتاحة"],
promptEn:"Add competitor screenshots and comparison tables.",
promptAr:"أضيفوا صور التطبيقات المنافسة وجداول المقارنة."
},
{
en:"User Personas",
ar:"شخصيات المستخدمين",
descEn:"Create fictional profiles representing the main target users.",
descAr:"إنشاء شخصيات افتراضية تمثل المستخدمين المستهدفين.",
purposeEn:"Understand users' goals, motivations, needs, and frustrations.",
purposeAr:"فهم أهداف المستخدمين ودوافعهم واحتياجاتهم والمشكلات التي تواجههم.",
deliverEn:["Persona profile","Goals and motivations","User behaviors","Needs and frustrations"],
deliverAr:["ملف الشخصية","الأهداف والدوافع","سلوك المستخدم","الاحتياجات والمشكلات"],
promptEn:"Add your user persona cards based on research.",
promptAr:"أضيفوا بطاقات شخصيات المستخدمين بناءً على البحث."
},
{
en:"Empathy Map",
ar:"خريطة التعاطف",
descEn:"Understand what users say, think, do, and feel.",
descAr:"فهم ما يقوله المستخدم ويفكر فيه ويفعله ويشعر به.",
purposeEn:"Understand the user's experience and emotions.",
purposeAr:"فهم تجربة المستخدم ومشاعره بشكل أعمق.",
deliverEn:["Says","Thinks","Does","Feels","Pains and Gains"],
deliverAr:["يقول","يفكر","يفعل","يشعر","المعاناة والمكاسب"],
promptEn:"Add your empathy map diagram.",
promptAr:"أضيفوا مخطط خريطة التعاطف."
},
{
en:"User Journey Map",
ar:"خريطة رحلة المستخدم",
descEn:"Map the user's journey from encountering a suspicious link to understanding the result.",
descAr:"رسم رحلة المستخدم من مواجهة رابط مشبوه حتى معرفة نتيجة الفحص.",
purposeEn:"Identify user actions, emotions, and pain points throughout the journey.",
purposeAr:"تحديد تصرفات المستخدم ومشاعره ونقاط الألم خلال الرحلة.",
deliverEn:["Journey stages","User actions","Thoughts and emotions","Pain points","Opportunities"],
deliverAr:["مراحل الرحلة","تصرفات المستخدم","الأفكار والمشاعر","نقاط الألم","فرص التحسين"],
promptEn:"Add your YaQza user journey map.",
promptAr:"أضيفوا خريطة رحلة المستخدم الخاصة بتطبيق يقظة."
},
{
en:"Information Architecture (IA)",
ar:"هيكلة المعلومات",
descEn:"Organize application content and define the relationship between sections.",
descAr:"تنظيم محتويات التطبيق وتحديد العلاقات بين الأقسام.",
purposeEn:"Create a clear structure that makes information easy to find.",
purposeAr:"إنشاء هيكل واضح يسهل الوصول إلى المعلومات.",
deliverEn:["Content inventory","Main sections","Navigation structure","Sitemap"],
deliverAr:["حصر المحتوى","الأقسام الرئيسية","هيكل التنقل","خريطة التطبيق"],
promptEn:"Add your Information Architecture diagram.",
promptAr:"أضيفوا مخطط هيكلة المعلومات."
},
{
en:"User Flow",
ar:"مسارات المستخدم",
descEn:"Show the steps users follow to complete tasks inside the application.",
descAr:"توضيح الخطوات التي يتبعها المستخدم لإتمام المهام داخل التطبيق.",
purposeEn:"Understand how users move from one action to another.",
purposeAr:"فهم كيفية انتقال المستخدم من خطوة إلى أخرى.",
deliverEn:["Main task flows","User decisions","Success paths","Error paths"],
deliverAr:["مسارات المهام الرئيسية","قرارات المستخدم","مسارات النجاح","مسارات الخطأ"],
promptEn:"Add your user flow diagrams.",
promptAr:"أضيفوا مخططات مسارات المستخدم."
},
{
en:"Wireframes",
ar:"الإطارات الهيكلية",
descEn:"Create basic layouts of application screens without visual details.",
descAr:"إنشاء تخطيطات أولية لشاشات التطبيق بدون تفاصيل بصرية.",
purposeEn:"Focus on screen structure and content hierarchy.",
purposeAr:"التركيز على هيكل الشاشة وترتيب المحتوى.",
deliverEn:["Screen layouts","Content hierarchy","Navigation elements","Screen annotations"],
deliverAr:["تخطيطات الشاشات","ترتيب المحتوى","عناصر التنقل","ملاحظات الشاشات"],
promptEn:"Add your low-detail wireframe screens.",
promptAr:"أضيفوا صور الـ Wireframes الأولية."
},
{
en:"Low-Fidelity Prototype",
ar:"النموذج الأولي منخفض الدقة",
descEn:"Connect wireframes to create a simple interactive prototype.",
descAr:"ربط الـ Wireframes لإنشاء نموذج أولي تفاعلي بسيط.",
purposeEn:"Test basic navigation and interactions before detailed design.",
purposeAr:"اختبار التنقل والتفاعلات الأساسية قبل التصميم التفصيلي.",
deliverEn:["Connected screens","Basic interactions","Prototype link","Navigation testing"],
deliverAr:["ربط الشاشات","التفاعلات الأساسية","رابط النموذج الأولي","اختبار التنقل"],
promptEn:"Add your clickable prototype and screenshots.",
promptAr:"أضيفوا النموذج الأولي القابل للتفاعل وصوره."
},
{
en:"Usability Testing",
ar:"اختبار قابلية الاستخدام",
descEn:"Test the prototype with users and observe their experience.",
descAr:"اختبار النموذج الأولي مع المستخدمين وملاحظة تجربتهم.",
purposeEn:"Discover usability problems and understand how users interact with the design.",
purposeAr:"اكتشاف مشكلات الاستخدام وفهم تفاعل المستخدمين مع التصميم.",
deliverEn:["Testing objectives","Test scenarios","User feedback","Observed problems"],
deliverAr:["أهداف الاختبار","سيناريوهات الاختبار","آراء المستخدمين","المشكلات الملحوظة"],
promptEn:"Add your actual usability testing results.",
promptAr:"أضيفوا نتائج اختبار قابلية الاستخدام الفعلية."
},
{
en:"UX Iteration",
ar:"تحسين تجربة المستخدم",
descEn:"Improve the design based on usability testing results.",
descAr:"تحسين التصميم بناءً على نتائج اختبار قابلية الاستخدام.",
purposeEn:"Turn user feedback into practical design improvements.",
purposeAr:"تحويل ملاحظات المستخدمين إلى تحسينات فعلية في التصميم.",
deliverEn:["Identified issues","Design improvements","Before and after screens","Final changes"],
deliverAr:["المشكلات المكتشفة","تحسينات التصميم","الشاشات قبل وبعد","التعديلات النهائية"],
promptEn:"Show the design before and after improvements.",
promptAr:"اعرضوا التصميم قبل التحسين وبعده."
}
];

const ui = {
en: {
process:"UX PROCESS",
portfolio:"Product design process",
case:"CASE STUDY",
print:"Export / Print",
overview:"Project Overview",
overviewSub:"THE PRODUCT",
about:"YaQza is a digital safety application designed to help people check unfamiliar links, verify information, and stay safe online.",
problem:"The Challenge",
problemText:"Users receive links through messages, websites, and social media without always knowing whether they are safe.",
goal:"Project Goals",
goalText:"Create a simple experience that helps users check links and understand their safety results.",
audience:"Target Audience",
audienceText:"Internet users who receive unfamiliar links and need a clearer way to verify them.",
scope:"Project Scope",
scopeText:"Link checking, safety results, and the complete user journey.",
purpose:"Why This Stage Matters",
deliver:"Key Outputs",
add:"PROJECT MATERIAL",
addText:"Add your research, screenshots, diagrams, and actual project results here.",
prev:"← Previous",
next:"Next →",
cover:"Cover",
start:"EXPLORE THE UX PROCESS",
stage:"STAGE",
of:"OF",
note:"Use actual project evidence in this section."
},
ar: {
process:"مراحل تجربة المستخدم",
portfolio:"رحلة تصميم المنتج",
case:"دراسة حالة",
print:"طباعة / حفظ PDF",
overview:"نبذة عن المشروع",
overviewSub:"التطبيق",
about:"يقظة هو تطبيق للأمان الرقمي يساعد المستخدمين على فحص الروابط غير المعروفة والتحقق من المعلومات والبقاء بأمان أثناء استخدام الإنترنت.",
problem:"التحدي",
problemText:"يتلقى المستخدمون روابط عبر الرسائل والمواقع ومنصات التواصل دون معرفة مدى أمانها.",
goal:"أهداف المشروع",
goalText:"إنشاء تجربة بسيطة تساعد المستخدم على فحص الروابط وفهم نتائج الأمان.",
audience:"الجمهور المستهدف",
audienceText:"مستخدمو الإنترنت الذين يتلقون روابط غير معروفة ويحتاجون إلى طريقة أوضح للتحقق منها.",
scope:"نطاق المشروع",
scopeText:"فحص الروابط وعرض نتائج الأمان ورحلة المستخدم الكاملة.",
purpose:"أهمية هذه المرحلة",
deliver:"المخرجات الأساسية",
add:"محتوى المشروع",
addText:"أضيفوا نتائج البحث والصور والمخططات والنتائج الفعلية للمشروع هنا.",
prev:"السابق ←",
next:"التالي →",
cover:"الغلاف",
start:"استكشف مراحل تجربة المستخدم",
stage:"المرحلة",
of:"من",
note:"استخدموا نتائج وأدلة فعلية من المشروع في هذا القسم."
}
};

let lang = "en";
let current = 0;

const $ = selector => document.querySelector(selector);

function t(key) {
  return ui[lang][key] || key;
}

function title(index) {
  if (index === 0) return t("cover");
  if (index === 1) return t("overview");
  return stages[index - 2][lang];
}

function buildNav() {
  const nav = $("#nav");
  nav.innerHTML = "";

  const items = [
    t("cover"),
    t("overview"),
    ...stages.map(stage => stage[lang])
  ];

  items.forEach((name, index) => {
    const button = document.createElement("button");

    button.className = index === current ? "active" : "";

    button.innerHTML = `
      <span class="num">${String(index).padStart(2,"0")}</span>
      <span>${name}</span>
    `;

    button.onclick = () => go(index);
    nav.appendChild(button);
  });
}

function card(icon, heading, body) {
  return `
    <article class="card">
      <div class="icon">${icon}</div>
      <h3>${heading}</h3>
      <p>${body}</p>
    </article>
  `;
}

function footer() {
  return `
    <div class="footer-nav">
      <button class="btn" onclick="go(${current - 1})">
        ${t("prev")}
      </button>

      <button class="btn primary" onclick="go(${current + 1})">
        ${t("next")}
      </button>
    </div>
  `;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i]").forEach(element => {
    element.textContent = t(element.dataset.i);
  });

  $("#langBtn").textContent =
    lang === "en" ? "العربية" : "English";

  $("#crumbTitle").textContent = title(current);

  $("#progress").style.width = (current / 14 * 100) + "%";

  const pages = $("#pages");
  pages.innerHTML = "";

  /* COVER PAGE */

  if (current === 0) {
    pages.innerHTML = `
      <section class="page active hero">

        <img
          class="hero-logo"
          src="assets/yaqza-logo.png"
          alt="YaQza Logo"
        >

        <h1>
          <span class="gradient">YaQza</span>
        </h1>

        <div class="tagline">
          Check <span>•</span>
          Verify <span>•</span>
          Stay Safe
        </div>

        <div class="hero-note">
          ${t("start").toUpperCase()}
        </div>

        <div class="footer-nav"
             style="border:0;justify-content:center">

          <button class="btn primary" onclick="go(1)">
            ${t("next")}
          </button>

        </div>
      </section>
    `;
  }

  /* PROJECT OVERVIEW */

  else if (current === 1) {
    pages.innerHTML = `
      <section class="page active">

        <div class="intro">
          <div class="eyebrow">${t("overviewSub")}</div>

          <h1>
            ${t("overview")}<br>
            <span class="gradient">YaQza</span>
          </h1>

          <p>${t("about")}</p>
        </div>

        <div class="grid">

          ${card("⌕", t("problem"), t("problemText"))}

          ${card("✦", t("goal"), t("goalText"))}

          ${card("◎", t("audience"), t("audienceText"))}

          ${card("▤", t("scope"), t("scopeText"))}

        </div>

        <div class="placeholder">
          ${t("addText")}
        </div>

        ${footer()}

      </section>
    `;
  }

  /* UX STAGES */

  else {
    const stage = stages[current - 2];

    const description =
      lang === "en" ? stage.descEn : stage.descAr;

    const purpose =
      lang === "en" ? stage.purposeEn : stage.purposeAr;

    const deliverables =
      lang === "en" ? stage.deliverEn : stage.deliverAr;

    const prompt =
      lang === "en" ? stage.promptEn : stage.promptAr;

    pages.innerHTML = `
      <section class="page active">

        <div class="intro">

          <div class="eyebrow">
            ${t("stage")}
            ${String(current - 1).padStart(2,"0")}
            ${t("of")} 13
          </div>

          <h1>${stage[lang]}</h1>

          <p>${description}</p>

        </div>

        <div class="grid">

          <article class="card wide">

            <div class="icon">✧</div>

            <h3>${t("purpose")}</h3>

            <p>${purpose}</p>

          </article>

          <article class="card wide">

            <div class="section-head">

              <h3>${t("deliver")}</h3>

              <span>
                ${String(deliverables.length).padStart(2,"0")}
                ITEMS
              </span>

            </div>

            <div class="step-list">

              ${deliverables.map((item, index) => `
                <div class="step">

                  <b>
                    ${String(index + 1).padStart(2,"0")}
                  </b>

                  <p>${item}</p>

                </div>
              `).join("")}

            </div>

          </article>

        </div>

        <div class="section-head">

          <h3>${t("add")}</h3>

          <span>YAQZA / UX</span>

        </div>

        <div class="placeholder">

          <div>
            <strong>${prompt}</strong>
            <br><br>
            ${t("note")}
          </div>

        </div>

        ${footer()}

      </section>
    `;
  }

  buildNav();
}

/* LANGUAGE SWITCH */

$("#langBtn").onclick = () => {
  lang = lang === "en" ? "ar" : "en";
  render();
};

/* PAGE NAVIGATION */

function go(index) {
  current = Math.max(0, Math.min(14, index));

  render();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* INITIALIZE WEBSITE */

render();
