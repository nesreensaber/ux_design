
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
overviewSub:"THE IDEA BEHIND YAQZA",
overviewTitle:"The Idea Behind YaQza",
overviewTagline:"A safer digital experience starts with awareness.",
story1:"As people increasingly rely on the internet for communication, shopping, and everyday transactions, they are becoming more exposed to digital scams. These threats often appear through fake links impersonating trusted websites or deceptive messages designed to manipulate users into sharing sensitive personal or financial information.",
story2:"Despite the growing presence of these threats, many users lack the technical knowledge needed to distinguish between legitimate and suspicious content. This makes it difficult to know which links or messages can be trusted and when it is safer to stop and check.",
story3:"This challenge inspired YaQza: an application designed to make digital protection more accessible and understandable. By analyzing suspicious links and messages, assessing their risk levels, and explaining the reasons behind each result, YaQza aims to help users recognize potential threats and make more informed decisions online.",
discoveryTitle:"Project Discovery & Problem Definition",
discoveryDesc:"Defining the challenge, understanding who we are designing for, and establishing what the product aims to achieve.",
problem:"The Challenge",
problemText:"People receive suspicious links and deceptive messages through messaging apps, websites, and social media. These can look similar to legitimate content, making it difficult for users to recognize potential scams, especially without technical knowledge.",
goal:"Project Goals",
goalItems:["Analyze suspicious links and messages.","Present risk levels in a clear and understandable way.","Explain the reasons behind each scan result.","Help users make more informed and safer online decisions."],
audience:"Target Audience",
audienceText:"Everyday internet users who communicate, shop, and access digital services online. The project focuses on people who may receive unfamiliar links or messages and need a simple, understandable way to check them before interacting.",
scope:"Project Scope",
mvp:"CORE FEATURES · MVP",
future:"FUTURE ENHANCEMENTS",
mvpItems:["Link scanning and risk assessment.","Message scanning in Arabic and English.","Risk Score from 0 to 100.","Simple explanations behind scan results.","Scan history and user accounts.","Reporting suspicious content."],
futureItems:["QR code scanning.","Direct link sharing with YaQza.","Security alerts and awareness tips.","Personal scan statistics."],

researchTitle:"Understanding Our Users",
researchDesc:"Before designing a solution, we needed to understand how people deal with suspicious links and messages, what makes them feel uncertain, and what kind of support they need.",
researchIntro:"We conducted an online survey to explore users’ digital safety awareness, current behaviors, and expectations from a tool that helps them check suspicious content.",
researchObjective:"Research Objective",
objectiveItems:["Understand how users deal with unfamiliar links.","Explore users’ ability to recognize online scams.","Identify the difficulties users face when checking suspicious content."],
researchMethod:"Research Method",
methodItems:["Online questionnaire using Google Forms.","A combination of multiple-choice and open-ended questions.","Questions designed to collect both behavioral insights and personal experiences."],
researchQuestions:"Research Questions",
questionItems:["Have users previously received suspicious links or messages?","How do users react when they receive a link from an unknown source?","What makes it difficult to distinguish real links from fraudulent ones?","How confident are users in identifying online scams?","What would make users trust a link or message?","What kind of help would users expect from a link-checking application?"],
researchResults:"Research Results",
resultsIntro:"Survey responses will be analyzed to identify common behaviors, concerns, and user expectations.",
participants:"Number of Participants",
participantsValue:"To be added",
resultsPlaceholder:"Add actual survey responses, charts, percentages, and key insights here.",
surveyLabel:"ONLINE SURVEY · GOOGLE FORMS",
questionCount:"07 QUESTIONS",
researchNote:"Research findings will be added after collecting and analyzing responses.",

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
overviewSub:"الفكرة وراء يقظة",
overviewTitle:"الفكرة وراء يقظة",
overviewTagline:"تجربة رقمية أكثر أمانًا تبدأ بالوعي.",
story1:"مع تزايد اعتمادنا على الإنترنت في التواصل والتسوق وإجراء المعاملات اليومية، أصبحنا أكثر عرضة لمحاولات الاحتيال الرقمي. وتظهر هذه التهديدات في صور مختلفة، مثل الروابط المزيفة التي تنتحل مواقع موثوقة، أو الرسائل الخادعة التي تحاول دفع المستخدم لمشاركة بياناته الشخصية أو المالية.",
story2:"ورغم انتشار هذه التهديدات، لا يمتلك الكثير من المستخدمين المعرفة التقنية الكافية للتمييز بين المحتوى الحقيقي والمحتوى المشبوه. وهو ما يجعل تحديد الروابط والرسائل التي يمكن الوثوق بها أمرًا صعبًا، خاصة عندما لا تتوافر وسيلة بسيطة للتحقق منها.",
story3:"من هنا جاءت فكرة يقظة؛ تطبيق يهدف إلى جعل الحماية الرقمية أكثر سهولة ووضوحًا. فمن خلال تحليل الروابط والرسائل المشبوهة، وتقييم مستوى خطورتها، وتوضيح الأسباب وراء كل نتيجة، تسعى يقظة إلى مساعدة المستخدم على فهم المخاطر المحتملة واتخاذ قرارات أكثر وعيًا وأمانًا أثناء استخدام الإنترنت.",
discoveryTitle:"اكتشاف المشروع وتحديد المشكلة",
discoveryDesc:"تحديد التحدي، وفهم المستخدم الذي نصمم من أجله، وتوضيح ما يسعى المشروع إلى تحقيقه.",
problem:"التحدي",
problemText:"يتلقى المستخدمون روابط ورسائل قد تكون احتيالية عبر تطبيقات المراسلة والمواقع ومنصات التواصل الاجتماعي. وقد تبدو هذه الرسائل والروابط مشابهة للمحتوى الحقيقي، مما يجعل اكتشاف محاولات الاحتيال أمرًا صعبًا، خاصة لمن لا يمتلكون معرفة تقنية كافية.",
goal:"أهداف المشروع",
goalItems:["تحليل الروابط والرسائل المشبوهة.","عرض مستوى الخطورة بطريقة واضحة وسهلة الفهم.","توضيح الأسباب وراء نتيجة كل عملية فحص.","مساعدة المستخدم على اتخاذ قرارات رقمية أكثر وعيًا وأمانًا."],
audience:"الجمهور المستهدف",
audienceText:"مستخدمو الإنترنت بشكل يومي، ممن يعتمدون عليه في التواصل والتسوق واستخدام الخدمات الرقمية. ويركز المشروع على الأشخاص الذين قد يتلقون روابط أو رسائل غير معروفة ويحتاجون إلى وسيلة بسيطة وواضحة للتحقق منها قبل التفاعل معها.",
scope:"نطاق المشروع",
mvp:"الخصائص الأساسية · النسخة الأولية",
future:"تطويرات مستقبلية",
mvpItems:["فحص الروابط وتقييم مستوى خطورتها.","فحص الرسائل باللغتين العربية والإنجليزية.","عرض درجة خطورة من 0 إلى 100.","توضيح أسباب نتائج الفحص بلغة بسيطة.","الاحتفاظ بسجل الفحوصات وحسابات المستخدمين.","إتاحة الإبلاغ عن المحتوى المشبوه."],
futureItems:["فحص رموز QR.","مشاركة الروابط مباشرة مع يقظة لفحصها.","تنبيهات أمنية ونصائح توعوية.","إحصائيات شخصية لعمليات الفحص."],

researchTitle:"فهم المستخدمين واحتياجاتهم",
researchDesc:"قبل تصميم الحل، كان من الضروري فهم طريقة تعامل المستخدمين مع الروابط والرسائل المشبوهة، وما يثير قلقهم، ونوع المساعدة التي يحتاجون إليها.",
researchIntro:"أجرينا استبيانًا إلكترونيًا للتعرف على مدى وعي المستخدمين بالأمان الرقمي، وسلوكهم عند التعامل مع المحتوى المشبوه، وتوقعاتهم من تطبيق يساعدهم على التحقق منه.",
researchObjective:"هدف البحث",
objectiveItems:["فهم طريقة تعامل المستخدمين مع الروابط غير المعروفة.","التعرف على مدى قدرتهم على اكتشاف محاولات الاحتيال الإلكتروني.","تحديد الصعوبات التي تواجههم عند التحقق من أمان المحتوى."],
researchMethod:"منهجية البحث",
methodItems:["استبيان إلكتروني باستخدام Google Forms.","مزيج من أسئلة الاختيار من متعدد والأسئلة المفتوحة.","أسئلة تهدف إلى جمع معلومات عن سلوك المستخدمين وتجاربهم الشخصية."],
researchQuestions:"محاور البحث",
questionItems:["هل سبق للمستخدمين استقبال روابط أو رسائل مشبوهة؟","كيف يتصرف المستخدم عند وصول رابط من مصدر غير معروف؟","ما الذي يصعّب التمييز بين الروابط الحقيقية والاحتيالية؟","إلى أي مدى يثق المستخدم في قدرته على اكتشاف الاحتيال؟","ما الذي يجعل المستخدم يثق في رابط أو رسالة؟","ما نوع المساعدة التي يتوقعها المستخدم من تطبيق لفحص الروابط؟"],
researchResults:"نتائج البحث",
resultsIntro:"سيتم تحليل إجابات الاستبيان لاكتشاف السلوكيات المتكررة والمخاوف واحتياجات المستخدمين.",
participants:"عدد المشاركين",
participantsValue:"يُضاف لاحقًا",
resultsPlaceholder:"أضيفوا هنا نتائج الاستبيان الفعلية والرسوم البيانية والنسب المئوية وأهم الاستنتاجات.",
surveyLabel:"استبيان إلكتروني · Google Forms",
questionCount:"٧ أسئلة",
researchNote:"ستُضاف نتائج البحث بعد جمع الإجابات وتحليلها.",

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

  const items = [t("cover"), t("overview"), ...stages.map(stage => stage[lang])];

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

function footer() {
  const lastPage = stages.length + 1;

  return `
    <div class="footer-nav">
      <button class="btn" onclick="go(${Math.max(0,current - 1)})" ${current === 0 ? "disabled" : ""}>
        ${t("prev")}
      </button>

      <button class="btn primary" onclick="go(${Math.min(lastPage,current + 1)})" ${current === lastPage ? "disabled" : ""}>
        ${t("next")}
      </button>
    </div>
  `;
}

function renderOverview() {
  return `
    <section class="page active overview-page">
      <div class="overview-story">
        <div class="eyebrow">${t("overviewSub")}</div>
        <h1><span class="gradient">${t("overviewTitle")}</span></h1>
        <div class="overview-tagline">${t("overviewTagline")}</div>

        <div class="story-copy">
          <p>${t("story1")}</p>
          <p>${t("story2")}</p>
          <p>${t("story3")}</p>
        </div>
      </div>

      <div class="overview-signoff">
        <span>YAQZA · UX CASE STUDY</span>
        <span>01 / PROJECT OVERVIEW</span>
      </div>

      ${footer()}
    </section>
  `;
}

function renderDiscovery() {
  const goals = t("goalItems");
  const mvpItems = t("mvpItems");
  const futureItems = t("futureItems");

  return `
    <section class="page active discovery-page">
      <div class="intro">
        <div class="eyebrow">STAGE 01 · PROJECT FOUNDATION</div>
        <h1>${t("discoveryTitle")}</h1>
        <p>${t("discoveryDesc")}</p>
      </div>

      <div class="discovery-grid">
        <article class="card discovery-card">
          <div class="icon">⌕</div>
          <h3>${t("problem")}</h3>
          <p>${t("problemText")}</p>
        </article>

        <article class="card discovery-card">
          <div class="icon">✦</div>
          <h3>${t("goal")}</h3>
          <ul>${goals.map(item => `<li>${item}</li>`).join("")}</ul>
        </article>

        <article class="card discovery-card">
          <div class="icon">◎</div>
          <h3>${t("audience")}</h3>
          <p>${t("audienceText")}</p>
        </article>

        <article class="card discovery-card scope-card">
          <div class="icon">▤</div>
          <h3>${t("scope")}</h3>

          <div class="scope-columns">
            <div class="scope-group">
              <span class="scope-label">${t("mvp")}</span>
              <ul>${mvpItems.map(item => `<li>${item}</li>`).join("")}</ul>
            </div>

            <div class="scope-group future">
              <span class="scope-label">${t("future")}</span>
              <ul>${futureItems.map(item => `<li>${item}</li>`).join("")}</ul>
            </div>
          </div>
        </article>
      </div>

      ${footer()}
    </section>
  `;
}

function renderUserResearch() {
  const objectives = t("objectiveItems");
  const methods = t("methodItems");
  const questions = t("questionItems");

  return `
    <section class="page active research-page">
      <div class="intro">
        <div class="eyebrow">STAGE 02 · USER UNDERSTANDING</div>
        <h1>${t("researchTitle")}</h1>
        <p>${t("researchDesc")}</p>
      </div>

      <div class="research-intro">
        <div class="research-intro-icon">◎</div>
        <div>
          <span class="research-kicker">${t("surveyLabel")}</span>
          <p>${t("researchIntro")}</p>
        </div>
      </div>

      <div class="research-grid">
        <article class="card research-card">
          <div class="icon">⌕</div>
          <h3>01 · ${t("researchObjective")}</h3>
          <ul>${objectives.map(item => `<li>${item}</li>`).join("")}</ul>
        </article>

        <article class="card research-card">
          <div class="icon">▤</div>
          <h3>02 · ${t("researchMethod")}</h3>
          <ul>${methods.map(item => `<li>${item}</li>`).join("")}</ul>
        </article>

        <article class="card research-card research-questions">
          <div class="icon">?</div>
          <h3>03 · ${t("researchQuestions")}</h3>

          <div class="research-question-list">
            ${questions.map((item, index) => `
              <div class="research-question">
                <span>${String(index + 1).padStart(2,"0")}</span>
                <p>${item}</p>
              </div>
            `).join("")}
          </div>
        </article>

        <article class="card research-card research-results">
          <div class="results-heading">
            <div>
              <div class="icon">▥</div>
              <h3>04 · ${t("researchResults")}</h3>
            </div>
            <span class="results-count">${t("questionCount")}</span>
          </div>

          <p>${t("resultsIntro")}</p>

          <div class="participants-box">
            <span>${t("participants")}</span>
            <strong>${t("participantsValue")}</strong>
          </div>

          <div class="research-results-placeholder">
            <div class="results-visual">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
            <strong>${t("resultsPlaceholder")}</strong>
            <small>${t("researchNote")}</small>
          </div>
        </article>
      </div>

      ${footer()}
    </section>
  `;
}

function renderStage(stage) {
  const description = lang === "en" ? stage.descEn : stage.descAr;
  const purpose = lang === "en" ? stage.purposeEn : stage.purposeAr;
  const deliverables = lang === "en" ? stage.deliverEn : stage.deliverAr;
  const prompt = lang === "en" ? stage.promptEn : stage.promptAr;
  const stageNumber = current - 1;

  return `
    <section class="page active">
      <div class="intro">
        <div class="eyebrow">
          ${t("stage")} ${String(stageNumber).padStart(2,"0")} ${t("of")} ${stages.length}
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
            <span>${String(deliverables.length).padStart(2,"0")} ITEMS</span>
          </div>

          <div class="step-list">
            ${deliverables.map((item, index) => `
              <div class="step">
                <b>${String(index + 1).padStart(2,"0")}</b>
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

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i]").forEach(element => {
    element.textContent = t(element.dataset.i);
  });

  $("#langBtn").textContent = lang === "en" ? "العربية" : "English";
  $("#crumbTitle").textContent = title(current);

  const lastPage = stages.length + 1;
  $("#progress").style.width = (current / lastPage * 100) + "%";

  const pages = $("#pages");

  if (current === 0) {
    pages.innerHTML = `
      <section class="page active hero">
        <img class="hero-logo" src="assets/yaqza-logo.png" alt="YaQza Logo">

        <h1><span class="gradient">YaQza</span></h1>

        <div class="tagline">
          Check <span>•</span> Verify <span>•</span> Stay Safe
        </div>

        <div class="hero-note">${t("start").toUpperCase()}</div>

        <div class="footer-nav" style="border:0;justify-content:center">
          <button class="btn primary" onclick="go(1)">${t("next")}</button>
        </div>
      </section>
    `;
  } else if (current === 1) {
    pages.innerHTML = renderOverview();
  } else if (current === 2) {
    pages.innerHTML = renderDiscovery();
  } else if (current === 3) {
    pages.innerHTML = renderUserResearch();
  } else {
    const stage = stages[current - 2];
    pages.innerHTML = renderStage(stage);
  }

  buildNav();
}

$("#langBtn").onclick = () => {
  lang = lang === "en" ? "ar" : "en";
  render();
};

function go(index) {
  const lastPage = stages.length + 1;
  current = Math.max(0, Math.min(lastPage, index));
  render();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

render();
