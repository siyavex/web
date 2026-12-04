'use strict';

/* ============ i18n ============ */
const I18N = {
  ar: {
    brand:'SIYAVEX| سيافكس',
    nav_about:'نبذة', nav_problem:'المشكلة والحل', nav_features:'المميزات', nav_dashboard:'لوحة التحكم', nav_tools:'الأدوات', nav_future:'الرؤية', nav_try:'جرّب الأدوات',
    hero_badge:'سيافكس · موقع مراقبة التهديدات الأمنية',
    hero_title:'راقب التهديدات السيبرانية قبل أن تتحول إلى حوادث',
    hero_sub:'لوحة تحكم أمنية وأدوات سيبرانية في مكان واحد.',
    hero_cta1:'استعرض لوحة التحكم', hero_cta2:'أدوات الأمن السيبراني',
    hs1:'رصد على مدار الساعة', hs2:'ميزات رئيسية', hs3:'مستويات خطورة',
    about_tag:'نبذة عن المشروع', about_title:'نبذة عن المشروع',
    about_p1:'يأتي مشروع «موقع مركز مراقبة التهديدات السيبرانية» استجابةً للحاجة إلى أدوات تساعد المؤسسات والأفراد على متابعة الحالة الأمنية لأنظمتهم بصورة مستمرة، والتنبه إلى المخاطر قبل أن تتحول إلى حوادث تؤثر في سير العمل أو في سلامة البيانات.',
    about_p2:'وتقوم فكرة المشروع على جمع المعلومات الأمنية المتفرقة، من سجلات الأنظمة ونتائج فحص الروابط وعناوين IP والتنبيهات، في لوحة تحكم واحدة تعرض للمستخدم صورة واضحة عن الأنشطة المشبوهة والتهديدات المحتملة، وتساعده على تحليلها واتخاذ الإجراء المناسب.',
    goal1_t:'رصد مستمر', goal1_d:'توفير رصد مستمر للتهديدات والأنشطة المشبوهة.',
    goal2_t:'تحليل دقيق', goal2_d:'تمكين المستخدم من تحليل السجلات والمؤشرات الأمنية بدقة وسهولة.',
    goal3_t:'استجابة أسرع', goal3_d:'تسريع الاستجابة من خلال التنبيهات والتقارير الأمنية.',
    prob_tag:'القسم الثاني', prob_title:'المشكلة التي يحلها المشروع وكيفية حلها',
    prob_h:'أولًا: المشكلة',
    prob_p:'تواجه المؤسسات والأفراد صعوبة في اكتشاف التهديدات السيبرانية ومتابعتها بشكل مستمر، مثل محاولات الاختراق، والروابط الضارة، والأنشطة المشبوهة. وتزداد هذه الصعوبة عندما تكون المعلومات الأمنية موزعة بين سجلات وأدوات مختلفة يصعب تتبعها ومقارنتها يدويًا.',
    cons_h:'نتائج التأخر في الاكتشاف',
    cons_p:'يؤدي التأخر في اكتشاف هذه التهديدات إلى نتائج قد تكون جسيمة، من أبرزها:',
    c1:'تسريب البيانات', c2:'تعطيل الأنظمة', c3:'خسائر تشغيلية وفقدان الثقة',
    sol_tag:'كيفية حل المشكلة', sol_title:'خمس خطوات نحو رصد أمني منظّم',
    sol_sub:'يعمل الموقع كمركز لمراقبة التهديدات السيبرانية عبر لوحة تحكم تجمع المعلومات الأمنية في مكان واحد.',
    s1_t:'عرض التهديدات', s1_d:'تُعرض التهديدات والأنشطة المشبوهة في لوحة تحكم موحدة بنظرة واحدة.',
    s2_t:'تحليل السجلات', s2_d:'تُحلَّل سجلات الأنظمة للكشف عن محاولات الدخول غير الطبيعية كالفاشلة والمتكررة.',
    s3_t:'فحص المؤشرات', s3_d:'تُفحص عناوين IP والروابط المشبوهة باستخدام أدوات وخدمات أمنية.',
    s4_t:'التنبيه', s4_d:'يُرسَل تنبيه إلى المستخدم عند اكتشاف تهديد محتمل ليتدخل في الوقت المناسب.',
    s5_t:'إعداد التقارير', s5_d:'تُقدَّم تقارير بنتائج التحليل لاتخاذ الإجراءات المناسبة وتوثيق ما جرى رصده.',
    aud_tag:'القسم الثالث', aud_title:'الفئة المستهدفة', aud_sub:'يخدم المشروع الجهات التي تحتاج إلى الحماية والجهات التي تحتاج إلى التعلّم من خلال الأدوات نفسها.',
    a1_t:'المؤسسات والشركات الصغيرة والمتوسطة', a1_d:'جهات قد لا تملك فرق أمن متخصصة، ويساعدها الموقع على متابعة التهديدات بسهولة.',
    a2_t:'مسؤولو أمن المعلومات', a2_d:'يستفيدون من الموقع في مراقبة الأنشطة المشبوهة وتحليل المخاطر في مكان واحد.',
    a3_t:'طلاب الأمن السيبراني', a3_d:'يجدون فيه بيئة للتدريب العملي على اكتشاف التهديدات وتحليلها.',
    a4_t:'المراكز والمعاهد التعليمية', a4_d:'التي تستخدم الموقع في التدريب والتوعية الأمنية.',
    feat_tag:'القسم الرابع', feat_title:'مميزات المشروع',
    f1_t:'لوحة تحكم تفاعلية', f1_d:'تعرض عدد التهديدات والتنبيهات والإحصائيات الأمنية.',
    f2_t:'مراقبة الأنشطة المشبوهة', f2_d:'تحليل السجلات للكشف عن محاولات الدخول الفاشلة والمتكررة.',
    f3_t:'فحص الروابط وعناوين IP', f3_d:'التحقق من المؤشرات المشبوهة باستخدام خدمات أمنية مثل VirusTotal.',
    f4_t:'تصنيف مستوى الخطورة', f4_d:'تقسيم التهديدات إلى منخفضة ومتوسطة وعالية.',
    f5_t:'نظام تنبيهات', f5_d:'إشعار المستخدم عند اكتشاف نشاط غير طبيعي.',
    f6_t:'تقارير أمنية', f6_d:'عرض نتائج التحليل مع إمكانية استخراج التقارير.',
    f7_t:'واجهة سهلة الاستخدام', f7_d:'تصميم واضح يساعد المستخدم على فهم الحالة الأمنية بسرعة.',
    dash_tag:'لوحة مباشرة', dash_title:'لوحة التحكم الأمنية', dash_sub:'التهديدات والتنبيهات ومحاولات تسجيل الدخول في لوحة واحدة.',
    d_live:'مباشر',
    nav_login:'تسجيل الدخول', nav_logout:'خروج',
    a_title_login:'تسجيل الدخول', a_title_reg:'إنشاء حساب جديد', a_tab_login:'دخول', a_tab_reg:'حساب جديد',
    a_user:'اسم المستخدم', a_pass:'كلمة المرور', a_confirm:'تأكيد كلمة المرور', a_btn_login:'دخول', a_btn_reg:'إنشاء الحساب',
    a_err_user:'اسم المستخدم من 3 إلى 24 حرفًا (حروف وأرقام و . _ - فقط).', a_err_req:'أدخل اسم المستخدم وكلمة المرور.', a_err_pass:'كلمة المرور 8 أحرف على الأقل.', a_err_match:'كلمتا المرور غير متطابقتين.', a_err_exists:'اسم المستخدم مستخدم مسبقًا.', a_err_bad:'اسم المستخدم أو كلمة المرور غير صحيحة.', a_left:'المحاولات المتبقية قبل القفل المؤقت:', a_locked:'تم قفل الدخول مؤقتًا بسبب كثرة المحاولات الفاشلة. حاول بعد {s} ثانية.', a_err_crypto:'متصفحك لا يدعم التشفير المطلوب (Web Crypto). افتح الموقع عبر HTTPS أو localhost.', a_err_store:'تعذّر الحفظ في المتصفح. فعّل التخزين المحلي.', a_ok_reg:'تم إنشاء الحساب. سجّل الدخول الآن.',
    a_phone:'رقم الجوال (اختياري)', a_phone_h:'عند إدخاله يُفعَّل التحقق بخطوتين، وتصلك رسالة برمز عند كل تسجيل دخول. اكتبه بالصيغة الدولية مثل +966512345678.', a_err_phone:'رقم الجوال غير صالح. استخدم الصيغة الدولية مثل +966512345678.',
    a_title_otp:'التحقق بخطوتين', a_otp:'رمز التحقق (6 أرقام)', a_otp_btn:'تأكيد الرمز', a_resend:'إعادة إرسال الرمز', a_otp_wait:'انتظر 30 ثانية قبل طلب رمز جديد.',
    a_otp_sent:'أُرسل رمز التحقق إلى {p}. صلاحيته 5 دقائق.', a_otp_demo:'وضع تجريبي: خادم الرسائل غير متصل فلم تُرسل رسالة فعلية. رمزك:',
    a_otp_bad:'رمز التحقق غير صحيح.', a_otp_exp:'انتهت صلاحية الرمز. اطلب رمزًا جديدًا.', a_otp_fail:'تعذّر إرسال رسالة التحقق. حاول لاحقًا.', a_otp_left:'المحاولات المتبقية:', a_otp_restart:'أعد تسجيل الدخول للحصول على رمز جديد.',
    ll_title:'سجل محاولات تسجيل الدخول', ll_failed:'محاولات فاشلة', ll_blocked:'محاولات محظورة', ll_last:'آخر محاولة', ll_time:'الوقت', ll_user:'المستخدم', ll_result:'النتيجة', ll_streak:'رقم المحاولة', ll_empty:'لا توجد محاولات مسجلة بعد.', ll_clear:'مسح السجل', r_ok:'ناجحة', r_fail:'فاشلة', r_locked:'محظورة',
    ev_login_fail:'محاولة دخول فاشلة', ev_login_ok:'تسجيل دخول ناجح', ev_login_locked:'محاولة دخول محظورة (قفل مؤقت)', tag_login:'دخول',
    al_text:'تنبيه أمني: {n} محاولات دخول فاشلة متتالية على الحساب «{u}».', al_view:'عرض اللوحة', toast_fail:'محاولة دخول فاشلة على «{u}»', toast_locked:'تم حظر محاولة دخول على «{u}» (قفل مؤقت)',
    d_threats:'التهديدات المكتشفة', d_alerts:'التنبيهات النشطة', d_blocked:'محاولات محظورة', d_risk:'مستوى الخطورة العام',
    d_chart:'النشاط المشبوه خلال آخر الدقائق', d_feed:'آخر الأحداث الأمنية',
    d_sev:'توزيع التهديدات حسب الخطورة', d_top:'أكثر المصادر نشاطًا', d_ip:'العنوان', d_type:'النوع', d_hits:'المحاولات',
    about_brief:'سيافكس موقع يجمع المعلومات الأمنية المتفرقة في لوحة تحكم واحدة، تعرض الأنشطة المشبوهة والتنبيهات وتصنّف خطورتها، ويضم أدوات عملية تساعد على التحليل واتخاذ الإجراء المناسب بسرعة.',
    sev_low:'منخفضة', sev_med:'متوسطة', sev_high:'عالية',
    ev_login:'محاولات دخول فاشلة متكررة', ev_link:'رابط ضار تم اكتشافه', ev_scan:'فحص منافذ مشبوه', ev_ip:'عنوان IP مدرج في قائمة التهديدات', ev_traffic:'حركة مرور غير طبيعية', ev_malware:'توقيع برمجية خبيثة', ev_ok:'فحص روتيني اكتمل بنجاح',
    tools_tag:'أدوات الهكر الأخلاقي', tools_title:'أدوات الأمن السيبراني', tools_sub:'أداتان تعمل بالكامل داخل متصفحك: الأولى لبناء أوامر Nmap وفهمها، والثانية لتحليل الروابط المشبوهة.',
    tab1:'منشئ أوامر Nmap', tab2:'محلل الروابط المشبوهة',
    n_title:'ابنِ أمر Nmap', n_target:'الهدف (IP أو نطاق أو CIDR)', n_scan:'نوع الفحص',
    n_sS:'فحص SYN الخفي (-sS)', n_sT:'فحص اتصال TCP (-sT)', n_sU:'فحص UDP (-sU)', n_sV:'اكتشاف إصدارات الخدمات (-sV)', n_sn:'اكتشاف الأجهزة فقط بدون منافذ (-sn)',
    n_ports:'المنافذ', n_p_def:'الافتراضي (أشهر 1000)', n_p_fast:'سريع (أشهر 100)', n_p_all:'كل المنافذ (65535)', n_p_cus:'مخصص',
    n_timing:'سرعة الفحص', n_t2:'بطيء ومتخفٍ (T2)', n_t3:'عادي (T3)', n_t4:'سريع (T4)',
    n_custom:'المنافذ المخصصة (مثل 22,80,443 أو 1-1024)',
    n_opts:'خيارات إضافية', n_o_sv:'اكتشاف إصدار الخدمة (-sV)', n_o_os:'اكتشاف نظام التشغيل (-O)', n_o_a:'فحص شامل (-A)', n_o_pn:'تخطي اكتشاف الجهاز (-Pn)', n_o_v:'إخراج تفصيلي (-v)',
    n_copy:'نسخ', n_copied:'تم النسخ ✓', n_explain:'شرح الأمر',
    n_sim:'اعرض مخرجات الفحص',
    n_err_target:'أدخل هدفًا صالحًا (أحرف وأرقام ونقاط وشرطات و / فقط).', n_err_ports:'صيغة المنافذ غير صحيحة.',
    u_title:'محلل الروابط المشبوهة', u_hint:'يفحص نص الرابط بحثًا عن علامات التصيّد والاحتيال دون أي اتصال بالموقع.',
    u_label:'الرابط', u_btn:'حلّل الرابط', u_samples:'جرّب أمثلة:', u_empty:'أدخل رابطًا واضغط «حلّل الرابط» لعرض النتيجة.',
    u_invalid:'الرابط غير صالح.',
    u_score:'درجة الخطورة', u_none:'لم تُكتشف مؤشرات مشبوهة في نص الرابط. هذا لا يضمن سلامته.',
    u_r_http:'الرابط لا يستخدم HTTPS', u_r_ip:'يستخدم عنوان IP بدل اسم نطاق', u_r_at:'يحتوي الرمز @ ما قد يخفي الوجهة الحقيقية', u_r_long:'الرابط طويل جدًا', u_r_sub:'عدد كبير من النطاقات الفرعية', u_r_puny:'نطاق بترميز Punycode قد يُستخدم في انتحال الأسماء', u_r_tld:'امتداد نطاق شائع الاستخدام في الاحتيال', u_r_kw:'كلمات حساسة مثل login / verify / account', u_r_hyphen:'عدد كبير من الشرطات في اسم النطاق', u_r_short:'رابط مختصر يخفي الوجهة', u_r_port:'منفذ غير معتاد في الرابط', u_r_enc:'ترميز مكثف للأحرف في المسار',
    u_r_cred:'يحتوي بيانات دخول داخل الرابط (user:pass@)، وهي حيلة لإخفاء الوجهة', u_r_brand:'ينتحل علامة تجارية معروفة: الاسم موجود لكن النطاق الحقيقي لا يعود لها', u_r_look:'اسم نطاق يشبه علامة معروفة بتبديل حرف أو رقم (تقليد)', u_r_redir:'يحتوي معاملًا يعيد التوجيه إلى رابط آخر', u_r_file:'ينتهي بملف تنفيذي أو مضغوط قد يكون خبيثًا', u_r_rand:'اسم نطاق عشوائي المظهر', u_r_local:'عنوان محلي أو خاص لا يُستخدم على الإنترنت العام', u_r_scheme:'مخطط خطِر (javascript: أو data:) قد ينفّذ شيفرة',
    u_trusted:'النطاق ضمن قائمة مواقع معروفة ولم تُكتشف مؤشرات مشبوهة. هذا لا يضمن سلامة الصفحة نفسها.',
    u_note_local:'الفحص الحالي محلي: يحلل نص الرابط فقط ولا يتحقق من سمعة الموقع. لتفعيل فحص السمعة الفعلي (Google Safe Browsing وVirusTotal) شغّل server.js مع مفاتيح API.',
    rep_wait:'جارٍ فحص السمعة…', rep_bad:'خدمات السمعة صنّفت الرابط كخطر — {d}', rep_ok:'لم تُبلّغ خدمات السمعة ({s}) عن هذا الرابط. هذا لا يضمن سلامته.', rep_err:'تعذّر الاتصال بخدمات فحص السمعة.',
    road_tag:'القسم الخامس', road_title:'الرؤية المستقبلية', road_sub:'نسعى إلى تطوير المشروع ليصبح منصة متكاملة لمراقبة وتحليل التهديدات السيبرانية.',
    r1_t:'دمج الذكاء الاصطناعي', r1_d:'للمساعدة في اكتشاف الأنماط غير الطبيعية والتنبؤ بالتهديدات المحتملة.',
    r2_t:'المراقبة اللحظية', r2_d:'متابعة الأحداث الأمنية فور حدوثها.',
    r3_t:'التكامل مع أدوات الأمن السيبراني', r3_d:'لتعزيز قدرات التحليل والمراقبة، مثل:',
    r4_t:'تطبيق للهواتف الذكية', r4_d:'لاستقبال التنبيهات ومتابعة الحالة الأمنية من أي مكان.',
    r5_t:'توسيع نطاق الاستخدام', r5_d:'ليشمل المؤسسات والشركات بمختلف أحجامها.',
    end_tag:'القسم السادس', end_title:'الخاتمة',
    end_p1:'قدّم هذا التقرير مشروع «موقع مركز مراقبة التهديدات السيبرانية»، وعرض المشكلة التي يعالجها والمتمثلة في صعوبة اكتشاف التهديدات السيبرانية ومتابعتها بشكل مستمر، وبيّن كيف يسهم الموقع في حلها عبر لوحة تحكم موحدة وتحليل للسجلات وفحص للمؤشرات وتنبيهات وتقارير أمنية.',
    end_p2:'كما استعرض الفئات المستفيدة من المشروع، وأبرز مميزاته، ورؤيته المستقبلية نحو منصة متكاملة تعتمد على الذكاء الاصطناعي والمراقبة اللحظية والتكامل مع أدوات الأمن السيبراني. ونأمل أن يشكّل المشروع خطوة عملية نحو رفع الوعي الأمني وتسهيل رصد التهديدات والاستجابة لها.',
    team_h:'أعضاء الفريق', m1:'وجدان راجح', m2:'شموخ القرشي', m3:'نوف الجريبي',
    foot:' موقع مراقبة التهديدات الأمنية',
    foot_contact:'للتواصل عبر البريد الإلكتروني:'
  },
  en: {
    brand:'SIYAVEX',
    nav_about:'About', nav_problem:'Problem & Solution', nav_features:'Features', nav_dashboard:'Dashboard', nav_tools:'Tools', nav_future:'Vision', nav_try:'Try the tools',
    hero_badge:'SIYAVEX · Security Threat Monitoring Portal',
    hero_title:'Spot cyber threats before they become incidents',
    hero_sub:'A security dashboard and cybersecurity tools in one place.',
    hero_cta1:'View the dashboard', hero_cta2:'Cybersecurity tools',
    hs1:'Round-the-clock monitoring', hs2:'Core features', hs3:'Severity levels',
    about_tag:'About the project', about_title:'About the Project',
    about_p1:'The "Cyber Threat Monitoring Center Website" answers the need for tools that help organizations and individuals continuously follow the security state of their systems and notice risks before they turn into incidents that disrupt work or compromise data.',
    about_p2:'The idea is to collect scattered security information — system logs, link and IP scan results, and alerts — into a single dashboard that shows suspicious activity and potential threats clearly, and helps the user analyze them and take the right action.',
    goal1_t:'Continuous monitoring', goal1_d:'Provide constant monitoring of threats and suspicious activity.',
    goal2_t:'Accurate analysis', goal2_d:'Let users analyze logs and security indicators accurately and easily.',
    goal3_t:'Faster response', goal3_d:'Speed up response through security alerts and reports.',
    prob_tag:'Section 2', prob_title:'The Problem and How We Solve It',
    prob_h:'First: The problem',
    prob_p:'Organizations and individuals struggle to detect and continuously follow cyber threats such as intrusion attempts, malicious links and suspicious activity. It gets harder when security information is spread across different logs and tools that are difficult to trace and compare manually.',
    cons_h:'Cost of late detection',
    cons_p:'Delays in detecting these threats can have serious consequences, including:',
    c1:'Data leaks', c2:'System outages', c3:'Operational losses & lost trust',
    sol_tag:'The solution', sol_title:'Five steps to organized security monitoring',
    sol_sub:'The site works as a threat monitoring center through a dashboard that gathers security information in one place.',
    s1_t:'Display threats', s1_d:'Threats and suspicious activity are shown in a unified dashboard at a glance.',
    s2_t:'Analyze logs', s2_d:'System logs are analyzed to detect abnormal sign-in attempts, such as failed or repeated ones.',
    s3_t:'Check indicators', s3_d:'Suspicious IP addresses and links are checked using security tools and services.',
    s4_t:'Alert', s4_d:'The user is alerted when a potential threat is found, to step in on time.',
    s5_t:'Generate reports', s5_d:'Reports present analysis results to guide action and document what was observed.',
    aud_tag:'Section 3', aud_title:'Target Audience', aud_sub:'The project serves those who need protection and those who need to learn, using the very same tools.',
    a1_t:'Small & medium organizations', a1_d:'Teams that may lack dedicated security staff, helped to track threats easily.',
    a2_t:'Information security officers', a2_d:'Monitor suspicious activity and analyze risks in one place.',
    a3_t:'Cybersecurity students', a3_d:'A hands-on environment to practice detecting and analyzing threats.',
    a4_t:'Training centers & institutes', a4_d:'Use the site for training and security awareness.',
    feat_tag:'Section 4', feat_title:'Project Features',
    f1_t:'Interactive dashboard', f1_d:'Shows the number of threats, alerts and security statistics.',
    f2_t:'Suspicious activity monitoring', f2_d:'Log analysis to detect failed and repeated sign-in attempts.',
    f3_t:'Link & IP checking', f3_d:'Verify suspicious indicators with security services such as VirusTotal.',
    f4_t:'Severity classification', f4_d:'Threats are split into low, medium and high.',
    f5_t:'Alert system', f5_d:'Notifies the user when abnormal activity is detected.',
    f6_t:'Security reports', f6_d:'Present analysis results with the option to export reports.',
    f7_t:'Easy-to-use interface', f7_d:'A clear design that helps users grasp the security state quickly.',
    dash_tag:'Live view', dash_title:'The Security Dashboard', dash_sub:'Threats, alerts and sign-in attempts in a single view.',
    d_live:'LIVE',
    nav_login:'Sign in', nav_logout:'Sign out',
    a_title_login:'Sign in', a_title_reg:'Create account', a_tab_login:'Sign in', a_tab_reg:'New account',
    a_user:'Username', a_pass:'Password', a_confirm:'Confirm password', a_btn_login:'Sign in', a_btn_reg:'Create account',
    a_err_user:'Username must be 3–24 characters (letters, digits, . _ - only).', a_err_req:'Enter your username and password.', a_err_pass:'Password must be at least 8 characters.', a_err_match:'Passwords do not match.', a_err_exists:'That username is already taken.', a_err_bad:'Incorrect username or password.', a_left:'Attempts left before temporary lock:', a_locked:'Sign-in is temporarily locked after too many failed attempts. Try again in {s} seconds.', a_err_crypto:'Your browser lacks the required Web Crypto support. Open the site over HTTPS or localhost.', a_err_store:'Could not save in the browser. Enable local storage.', a_ok_reg:'Account created. Sign in now.',
    a_phone:'Mobile number (optional)', a_phone_h:'If you add it, two-step verification is turned on and a code is texted to you at every sign-in. Use international format, e.g. +966512345678.', a_err_phone:'Invalid mobile number. Use international format, e.g. +966512345678.',
    a_title_otp:'Two-step verification', a_otp:'Verification code (6 digits)', a_otp_btn:'Verify code', a_resend:'Resend code', a_otp_wait:'Wait 30 seconds before requesting a new code.',
    a_otp_sent:'A verification code was sent to {p}. Valid for 5 minutes.', a_otp_demo:'Demo mode: no SMS server is connected, so no message was actually sent. Your code:',
    a_otp_bad:'Incorrect verification code.', a_otp_exp:'The code has expired. Request a new one.', a_otp_fail:'Could not send the verification message. Try again later.', a_otp_left:'Attempts left:', a_otp_restart:'Sign in again to get a new code.',
    ll_title:'Sign-in attempts log', ll_failed:'Failed attempts', ll_blocked:'Blocked attempts', ll_last:'Last attempt', ll_time:'Time', ll_user:'User', ll_result:'Result', ll_streak:'Attempt #', ll_empty:'No attempts recorded yet.', ll_clear:'Clear log', r_ok:'Success', r_fail:'Failed', r_locked:'Blocked',
    ev_login_fail:'Failed sign-in attempt', ev_login_ok:'Successful sign-in', ev_login_locked:'Blocked sign-in attempt (temporary lock)', tag_login:'LOGIN',
    al_text:'Security alert: {n} consecutive failed sign-in attempts on account "{u}".', al_view:'View dashboard', toast_fail:'Failed sign-in attempt on "{u}"', toast_locked:'Sign-in attempt blocked on "{u}" (temporary lock)',
    d_threats:'Threats detected', d_alerts:'Active alerts', d_blocked:'Blocked attempts', d_risk:'Overall risk level',
    d_chart:'Suspicious activity over recent minutes', d_feed:'Latest security events',
    d_sev:'Threats by severity', d_top:'Most active sources', d_ip:'Address', d_type:'Type', d_hits:'Attempts',
    about_brief:'SIYAVEX gathers scattered security information into one dashboard that shows suspicious activity and alerts and ranks their severity, with practical tools to help you analyze and act quickly.',
    sev_low:'Low', sev_med:'Medium', sev_high:'High',
    ev_login:'Repeated failed sign-in attempts', ev_link:'Malicious link detected', ev_scan:'Suspicious port scan', ev_ip:'IP address on a threat list', ev_traffic:'Abnormal traffic pattern', ev_malware:'Malware signature matched', ev_ok:'Routine scan completed successfully',
    tools_tag:'Ethical hacking tools', tools_title:'Cybersecurity Tools', tools_sub:'Two tools that run entirely in your browser: one builds and explains Nmap commands, the other analyzes suspicious links.',
    tab1:'Nmap Command Builder', tab2:'Suspicious URL Analyzer',
    n_title:'Build an Nmap command', n_target:'Target (IP, hostname or CIDR)', n_scan:'Scan type',
    n_sS:'Stealth SYN scan (-sS)', n_sT:'TCP connect scan (-sT)', n_sU:'UDP scan (-sU)', n_sV:'Service version detection (-sV)', n_sn:'Host discovery only, no ports (-sn)',
    n_ports:'Ports', n_p_def:'Default (top 1000)', n_p_fast:'Fast (top 100)', n_p_all:'All ports (65535)', n_p_cus:'Custom',
    n_timing:'Timing', n_t2:'Slow & stealthy (T2)', n_t3:'Normal (T3)', n_t4:'Fast (T4)',
    n_custom:'Custom ports (e.g. 22,80,443 or 1-1024)',
    n_opts:'Extra options', n_o_sv:'Service version detection (-sV)', n_o_os:'OS detection (-O)', n_o_a:'Aggressive scan (-A)', n_o_pn:'Skip host discovery (-Pn)', n_o_v:'Verbose output (-v)',
    n_copy:'Copy', n_copied:'Copied ✓', n_explain:'Command explained',
    n_sim:'Show scan output',
    n_err_target:'Enter a valid target (letters, digits, dots, dashes and / only).', n_err_ports:'Invalid ports format.',
    u_title:'Suspicious URL Analyzer', u_hint:'Inspects the URL text for phishing and fraud indicators without contacting the site.',
    u_label:'URL', u_btn:'Analyze URL', u_samples:'Try samples:', u_empty:'Enter a URL and press "Analyze URL" to see the result.',
    u_invalid:'Invalid URL.',
    u_score:'Risk score', u_none:'No suspicious indicators found in the URL text. This does not guarantee it is safe.',
    u_r_http:'Link does not use HTTPS', u_r_ip:'Uses an IP address instead of a domain name', u_r_at:'Contains "@", which can hide the real destination', u_r_long:'Very long URL', u_r_sub:'Many subdomains', u_r_puny:'Punycode domain, often used for look-alike spoofing', u_r_tld:'Top-level domain frequently abused in scams', u_r_kw:'Sensitive keywords such as login / verify / account', u_r_hyphen:'Many hyphens in the domain name', u_r_short:'URL shortener hides the destination', u_r_port:'Unusual port in the URL', u_r_enc:'Heavy character encoding in the path',
    u_r_cred:'Contains credentials in the URL (user:pass@), a trick to hide the destination', u_r_brand:'Impersonates a known brand: the name appears but the real domain is not theirs', u_r_look:'Domain looks like a known brand with a swapped letter or digit (typosquat)', u_r_redir:'Has a parameter that redirects to another URL', u_r_file:'Ends in an executable or archive file that may be malicious', u_r_rand:'Random-looking domain name', u_r_local:'Local or private address not used on the public internet', u_r_scheme:'Dangerous scheme (javascript: or data:) that can run code',
    u_trusted:'The domain is on a list of well-known sites and no suspicious indicators were found. This does not guarantee the page itself is safe.',
    u_note_local:'The current check is local: it analyzes the URL text only and does not check the site\'s reputation. To enable real reputation checks (Google Safe Browsing and VirusTotal), run server.js with API keys.',
    rep_wait:'Checking reputation…', rep_bad:'Reputation services flagged this URL — {d}', rep_ok:'Reputation services ({s}) did not report this URL. This does not guarantee it is safe.', rep_err:'Could not reach the reputation services.',
    road_tag:'Section 5', road_title:'Future Vision', road_sub:'We aim to grow the project into a complete platform for monitoring and analyzing cyber threats.',
    r1_t:'AI integration', r1_d:'To help spot abnormal patterns and predict potential threats.',
    r2_t:'Real-time monitoring', r2_d:'Follow security events the moment they happen.',
    r3_t:'Integration with security tools', r3_d:'To strengthen analysis and monitoring, such as:',
    r4_t:'Mobile app', r4_d:'Receive alerts and track the security state from anywhere.',
    r5_t:'Wider usage', r5_d:'Cover organizations and companies of all sizes.',
    end_tag:'Section 6', end_title:'Conclusion',
    end_p1:'This report presented the "Cyber Threat Monitoring Center Website", the problem it addresses — the difficulty of detecting and continuously following cyber threats — and how the site helps solve it through a unified dashboard, log analysis, indicator checks, alerts and security reports.',
    end_p2:'It also covered the beneficiaries, key features, and a future vision toward a complete platform built on AI, real-time monitoring and integration with cybersecurity tools. We hope the project is a practical step toward raising security awareness and making threats easier to detect and respond to.',
    team_h:'Team Members', m1:'Wejdan Rajeh', m2:'Shumoukh Al-Qurashi', m3:'Nouf Al-Juraibi',
    foot:'Security Threat Monitoring Portal',
    foot_contact:'Contact us by email:'
  }
};

let lang = 'ar';
const t = k => (I18N[lang] && I18N[lang][k]) || k;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* backend (server.js) — detected at startup via /api/health; without it the site runs in local/demo mode */
const CONFIG = { api: false, base: '', sms: false, rep: false };
async function api(path, body) {
  const r = await fetch(CONFIG.base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('api');
  return r.json();
}

function applyLang(l, persist = true) {
  lang = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $('#lang-toggle').textContent = l === 'ar' ? 'EN' : 'ع';
  document.title = l === 'ar' ? 'سيافكس | موقع مراقبة التهديدات الأمنية' : 'SIYAVEX | Security Threat Monitoring Portal';
  $$('.avatar').forEach((a, i) => { a.textContent = t('m' + (i + 1)).trim()[0]; });
  if (persist) { try { localStorage.setItem('cw-lang', l); } catch (e) {} }
  renderFeed(); updateRisk(); renderExtra(); buildNmap(); if (lastUrlResult) renderUrl(lastUrlResult); else { $('#u-empty').hidden = false; renderRep(null); }
  if (nmapSimShown) runSim();
  drawChart(); renderAuthUi(); renderLoginLog();
}

/* ============ language gate ============ */
const gate = $('#lang-gate');
let saved = null;
try { saved = localStorage.getItem('cw-lang'); } catch (e) {}
if (saved === 'ar' || saved === 'en') { gate.classList.add('hide'); }
$$('[data-pick]').forEach(b => b.addEventListener('click', () => {
  applyLang(b.dataset.pick); gate.classList.add('hide');
}));
$('#lang-toggle').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));

/* ============ nav ============ */
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
$('#burger').addEventListener('click', () => $('#links').classList.toggle('open'));
$$('#links a').forEach(a => a.addEventListener('click', () => $('#links').classList.remove('open')));

/* ============ reveal + counters ============ */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

function countUp(el, to, dur = 1400) {
  const t0 = performance.now();
  (function f(now) {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}
$$('[data-count]').forEach(el => countUp(el, +el.dataset.count));

/* ============ dashboard ============ */
const EVENTS = [
  { k: 'ev_login',   s: 'high', d: '203.0.113.' },
  { k: 'ev_link',    s: 'high', d: 'hxxp://pay-verify.xyz' },
  { k: 'ev_scan',    s: 'med',  d: '198.51.100.' },
  { k: 'ev_ip',      s: 'med',  d: '192.0.2.' },
  { k: 'ev_traffic', s: 'med',  d: 'TCP/443 ↑ 340%' },
  { k: 'ev_malware', s: 'high', d: 'sig: Trojan.Gen.2' },
  { k: 'ev_ok',      s: 'low',  d: 'scan #' }
];
const feedData = [];
const sevCounts = { low: 0, med: 0, high: 0 };
const SRC_TYPES = { ev_login: 'Brute-force', ev_scan: 'Port scan', ev_ip: 'Blacklisted', ev_traffic: 'Anomaly', ev_malware: 'Malware', ev_link: 'Phishing' };
const topSrc = [];
const stats = { threats: 24, alerts: 6, blocked: 138 };
const rnd = n => Math.floor(Math.random() * n);

function stamp() { return new Date().toTimeString().slice(0, 8); }
function addEvent() {
  const e = EVENTS[rnd(EVENTS.length)];
  const detail = e.d.endsWith('.') ? e.d + (1 + rnd(254)) : e.d.endsWith('#') ? e.d + (1000 + rnd(9000)) : e.d;
  feedData.unshift({ k: e.k, s: e.s, d: detail, at: stamp() });
  sevCounts[e.s]++;
  if (SRC_TYPES[e.k]) {
    const ip = e.d.endsWith('.') ? detail : '203.0.113.' + (1 + rnd(254));
    const row = topSrc.find(r => r.ip === ip);
    if (row) row.hits += 1 + rnd(5); else topSrc.push({ ip, type: SRC_TYPES[e.k], hits: 3 + rnd(20), s: e.s });
    topSrc.sort((a, b) => b.hits - a.hits); if (topSrc.length > 5) topSrc.length = 5;
  }
  if (feedData.length > 7) feedData.pop();
  if (e.s !== 'low') { stats.threats++; stats.blocked += 1 + rnd(4); }
  if (e.s === 'high') stats.alerts++; else if (stats.alerts > 2 && Math.random() < .35) stats.alerts--;
  $('#k-threats').textContent = stats.threats;
  $('#k-alerts').textContent = stats.alerts;
  $('#k-blocked').textContent = stats.blocked;
  renderFeed(); updateRisk(); renderExtra();
}
function renderFeed() {
  const ul = $('#feed'); if (!ul) return;
  ul.textContent = '';
  feedData.forEach(ev => {
    const li = document.createElement('li');
    const dot = document.createElement('i'); dot.className = 'sev ' + ev.s;
    const box = document.createElement('div');
    const strong = document.createElement('span'); strong.textContent = t(ev.k);
    if (ev.real) { const tag = document.createElement('em'); tag.className = 'real-tag'; tag.textContent = t('tag_login'); strong.append(tag); }
    const small = document.createElement('small'); small.textContent = ev.at + ' · ' + ev.d;
    box.append(strong, small); li.append(dot, box); ul.append(li);
  });
}
function renderExtra() {
  const box = $('#sev-bars'), tb = $('#top-src'); if (!box || !tb) return;
  const total = Math.max(1, sevCounts.low + sevCounts.med + sevCounts.high);
  box.textContent = '';
  ['high', 'med', 'low'].forEach(k => {
    const row = document.createElement('div'); row.className = 'bar-row';
    const lab = document.createElement('span'); lab.textContent = t('sev_' + k);
    const track = document.createElement('div'); track.className = 'bar-track';
    const fill = document.createElement('div'); fill.className = 'bar-fill ' + k; fill.style.width = Math.round(sevCounts[k] / total * 100) + '%';
    track.append(fill);
    const n = document.createElement('b'); n.textContent = sevCounts[k];
    row.append(lab, track, n); box.append(row);
  });
  tb.textContent = '';
  topSrc.forEach(r => {
    const tr = document.createElement('tr');
    const a = document.createElement('td'); a.className = 'mono'; a.textContent = r.ip;
    const b = document.createElement('td'); const dot = document.createElement('i'); dot.className = 'sev ' + r.s; b.append(dot, ' ' + r.type);
    const c = document.createElement('td'); c.className = 'mono'; c.textContent = r.hits;
    tr.append(a, b, c); tb.append(tr);
  });
}
function updateRisk() {
  const el = $('#k-risk'); if (!el) return;
  const lvl = stats.alerts >= 9 ? 'high' : stats.alerts >= 5 ? 'med' : 'low';
  el.textContent = t('sev_' + lvl);
  el.style.color = `var(--${lvl})`;
}
$('#k-threats').textContent = stats.threats; $('#k-alerts').textContent = stats.alerts; $('#k-blocked').textContent = stats.blocked;
for (let i = 0; i < 4; i++) addEvent();

/* chart */
const chartData = Array.from({ length: 30 }, () => 20 + rnd(30));
const cv = $('#chart'); const ctx = cv.getContext('2d');
function drawChart() {
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth, h = 230;
  if (!w) return;
  cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(179,179,255,.16)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) { const y = 10 + i * (h - 30) / 4; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  const max = 100, step = w / (chartData.length - 1);
  const pts = chartData.map((v, i) => [i * step, h - 20 - (v / max) * (h - 40)]);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(143,133,255,.55)'); g.addColorStop(1, 'rgba(100,74,255,0)');
  ctx.beginPath(); ctx.moveTo(pts[0][0], h - 10);
  pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(w, h - 10); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = '#b3b3ff'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();
  pts.forEach(([x, y], i) => {
    const v = chartData[i];
    if (v > 70 || v < 28) {
      ctx.beginPath(); ctx.arc(x, y, 4, 0, 7);
      ctx.fillStyle = v > 70 ? '#f87171' : '#34d399'; ctx.fill();
    }
  });
}
function tickChart() {
  const last = chartData[chartData.length - 1];
  chartData.push(Math.max(8, Math.min(95, last + (rnd(31) - 15))));
  chartData.shift(); drawChart();
}
addEventListener('resize', drawChart);
setInterval(tickChart, 1800);
setInterval(addEvent, 3800);

/* ============ tabs ============ */
$$('.tab').forEach(b => b.addEventListener('click', () => {
  $$('.tab').forEach(x => x.classList.toggle('active', x === b));
  $$('.tool').forEach(x => x.classList.toggle('active', x.id === 'tool-' + b.dataset.tab));
}));

/* ============ Tool 1: Nmap command builder ============ */
const EXPL = {
  ar: {
    '-sS': 'فحص SYN نصف مفتوح: سريع وأقل ظهورًا في السجلات، ويتطلب صلاحيات مدير.',
    '-sT': 'فحص اتصال TCP كامل: لا يحتاج صلاحيات مدير لكنه أكثر ظهورًا في السجلات.',
    '-sU': 'فحص منافذ UDP: أبطأ بكثير من TCP لأن الاستجابات أقل.',
    '-sV': 'تحديد اسم وإصدار الخدمة العاملة على كل منفذ مفتوح.',
    '-sn': 'اكتشاف الأجهزة المتصلة فقط (Ping scan) دون فحص المنافذ.',
    '-O': 'محاولة تخمين نظام التشغيل من بصمة الاستجابات.',
    '-A': 'فحص شامل يجمع -sV و -O وسكربتات افتراضية و traceroute.',
    '-Pn': 'افتراض أن الجهاز متصل وتخطي مرحلة الاكتشاف، مفيد عند حجب ping.',
    '-v': 'إظهار تفاصيل أكثر أثناء تقدم الفحص.',
    '-F': 'فحص أشهر 100 منفذ فقط لتسريع النتيجة.',
    '-p-': 'فحص جميع المنافذ من 1 إلى 65535.',
    '-p': 'تحديد المنافذ المطلوب فحصها يدويًا.',
    '-T2': 'قالب توقيت بطيء يقلل الضغط على الشبكة ويقلل احتمال الرصد.',
    '-T3': 'قالب التوقيت الافتراضي المتوازن.',
    '-T4': 'قالب توقيت سريع مناسب للشبكات الموثوقة.',
    target: 'الهدف الذي سيُفحص.'
  },
  en: {
    '-sS': 'Half-open SYN scan: fast and quieter in logs; requires admin privileges.',
    '-sT': 'Full TCP connect scan: no admin rights needed but more visible in logs.',
    '-sU': 'UDP port scan: much slower than TCP because responses are rarer.',
    '-sV': 'Identify the service name and version on each open port.',
    '-sn': 'Host discovery only (ping scan), no port scanning.',
    '-O': 'Try to guess the operating system from response fingerprints.',
    '-A': 'Aggressive scan combining -sV, -O, default scripts and traceroute.',
    '-Pn': 'Assume the host is up and skip discovery; useful when ping is blocked.',
    '-v': 'Show more detail as the scan progresses.',
    '-F': 'Scan only the 100 most common ports for faster results.',
    '-p-': 'Scan every port from 1 to 65535.',
    '-p': 'Manually choose which ports to scan.',
    '-T2': 'Slow timing template that eases network load and reduces detection.',
    '-T3': 'Default balanced timing template.',
    '-T4': 'Fast timing template suited to trusted networks.',
    target: 'The target to scan.'
  }
};
const TARGET_RE = /^[A-Za-z0-9._\-\/:]{1,100}$/;
const PORTS_RE = /^[0-9]{1,5}([,\-][0-9]{1,5})*$/;
let nmapSimShown = false;
let nmapState = null;

function buildNmap() {
  const targetEl = $('#n-target'), err = $('#n-target-err');
  const scan = $('#n-scan').value, portsMode = $('#n-ports').value, timing = $('#n-timing').value;
  const custom = $('#n-custom').value.trim();
  const isPing = scan === '-sn';
  $('#n-ports').disabled = isPing;
  $('#n-custom-wrap').hidden = portsMode !== 'custom' || isPing;
  const a = $('#o-a').checked;
  ['o-sv', 'o-os'].forEach(id => { $('#' + id).disabled = a || isPing; });
  $('#o-a').disabled = isPing;

  const target = targetEl.value.trim();
  let msg = '';
  if (!TARGET_RE.test(target)) msg = t('n_err_target');
  else if (!isPing && portsMode === 'custom' && !PORTS_RE.test(custom)) msg = t('n_err_ports');
  err.hidden = !msg; err.textContent = msg;

  const parts = ['nmap', scan];
  const flags = [[scan, EXPL[lang][scan]]];
  if (!isPing) {
    if (portsMode === '-F' || portsMode === '-p-') { parts.push(portsMode); flags.push([portsMode, EXPL[lang][portsMode]]); }
    else if (portsMode === 'custom' && PORTS_RE.test(custom)) { parts.push('-p', custom); flags.push(['-p ' + custom, EXPL[lang]['-p']]); }
  }
  parts.push(timing); flags.push([timing, EXPL[lang][timing]]);
  const opt = (id, f) => { if ($('#' + id).checked && !$('#' + id).disabled) { if (!parts.includes(f)) { parts.push(f); flags.push([f, EXPL[lang][f]]); } } };
  if (!isPing) {
    if (a) { parts.push('-A'); flags.push(['-A', EXPL[lang]['-A']]); }
    else { if (scan !== '-sV') opt('o-sv', '-sV'); opt('o-os', '-O'); }
  }
  if ($('#o-pn').checked) { parts.push('-Pn'); flags.push(['-Pn', EXPL[lang]['-Pn']]); }
  if ($('#o-v').checked) { parts.push('-v'); flags.push(['-v', EXPL[lang]['-v']]); }
  parts.push(msg && !TARGET_RE.test(target) ? '<target>' : target);
  flags.push([TARGET_RE.test(target) ? target : '<target>', EXPL[lang].target]);

  $('#n-cmd').textContent = parts.join(' ').replace(/^nmap /, 'nmap ');
  const ul = $('#n-explain'); ul.textContent = '';
  flags.forEach(([f, txt]) => {
    const li = document.createElement('li'), c = document.createElement('code'), s = document.createElement('span');
    c.textContent = f; s.textContent = txt; li.append(c, s); ul.append(li);
  });
  nmapState = { valid: !msg, target, scan, portsMode, custom, a, os: $('#o-os').checked, sv: $('#o-sv').checked || scan === '-sV', isPing };
}
['n-target', 'n-scan', 'n-ports', 'n-timing', 'n-custom', 'o-sv', 'o-os', 'o-a', 'o-pn', 'o-v'].forEach(id => {
  $('#' + id).addEventListener('input', () => { buildNmap(); });
  $('#' + id).addEventListener('change', () => { buildNmap(); });
});
$('#nmap-form').addEventListener('submit', e => e.preventDefault());

$('#n-copy').addEventListener('click', async () => {
  const txt = $('#n-cmd').textContent, b = $('#n-copy');
  try { await navigator.clipboard.writeText(txt); }
  catch (e) { const r = document.createRange(); r.selectNodeContents($('#n-cmd')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); s.removeAllRanges(); }
  b.textContent = t('n_copied'); setTimeout(() => b.textContent = t('n_copy'), 1600);
});

const SAMPLE = { 21: ['ftp', 'closed', 'vsftpd 3.0.5'], 22: ['ssh', 'open', 'OpenSSH 8.9p1 Ubuntu'], 25: ['smtp', 'filtered', 'Postfix smtpd'], 53: ['domain', 'open', 'ISC BIND 9.18'], 80: ['http', 'open', 'nginx 1.24.0'], 110: ['pop3', 'closed', 'Dovecot pop3d'], 443: ['https', 'open', 'nginx 1.24.0'], 3306: ['mysql', 'filtered', 'MySQL 8.0.36'], 8080: ['http-proxy', 'open', 'Apache Tomcat 9.0'] };
function expandPorts(str) {
  const out = new Set();
  str.split(',').forEach(p => {
    const [a, b] = p.split('-').map(Number);
    if (b === undefined) { if (a >= 1 && a <= 65535) out.add(a); }
    else if (a >= 1 && b <= 65535 && a <= b) for (let i = a; i <= Math.min(b, a + 2000); i++) out.add(i);
  });
  return [...out].sort((x, y) => x - y);
}
function runSim() {
  if (!nmapState || !nmapState.valid) return;
  const s = nmapState; const L = [];
  L.push('Starting Nmap 7.94 ( https://nmap.org )');
  L.push(`Nmap scan report for ${s.target} (203.0.113.10)`);
  L.push('Host is up (0.021s latency).');
  if (!s.isPing) {
    let list;
    if (s.portsMode === 'custom') list = expandPorts(s.custom).filter(p => SAMPLE[p]);
    else if (s.portsMode === '-F') list = [21, 22, 25, 53, 80, 110, 443];
    else list = Object.keys(SAMPLE).map(Number);
    const showVer = s.sv || s.a;
    L.push('');
    L.push(`PORT      STATE     SERVICE${showVer ? '     VERSION' : ''}`);
    list.filter(p => SAMPLE[p][1] !== 'closed').forEach(p => {
      const [svc, st, ver] = SAMPLE[p];
      L.push(`${(p + '/' + (s.scan === '-sU' ? 'udp' : 'tcp')).padEnd(10)}${st.padEnd(10)}${svc.padEnd(12)}${showVer ? ver : ''}`.trimEnd());
    });
    if (s.os || s.a) { L.push(''); L.push('OS details: Linux 5.15 - 6.1'); }
    L.push('');
    L.push('Not shown: other ports closed');
  }
  L.push('');
  L.push('Nmap done: 1 IP address (1 host up) scanned in 2.41 seconds');
  const out = $('#n-out'); out.hidden = false; out.textContent = L.join('\n'); nmapSimShown = true;
}
$('#n-sim').addEventListener('click', runSim);

/* ============ Tool 2: URL analyzer ============ */
const BAD_TLDS = ['zip', 'mov', 'tk', 'ml', 'ga', 'cf', 'gq', 'xyz', 'top', 'click', 'work', 'support', 'country', 'loan', 'rest'];
const SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly', 'cutt.ly', 'rebrand.ly', 'shorturl.at'];
const KEYWORDS = /(login|signin|verify|secure|account|update|banking|password|confirm|wallet|paypal|billing)/i;
let lastUrlResult = null;

const SLD2 = new Set(['co.uk', 'org.uk', 'com.sa', 'net.sa', 'org.sa', 'gov.sa', 'edu.sa', 'med.sa', 'com.au', 'co.jp', 'com.br', 'co.in', 'com.eg', 'com.tr', 'co.za', 'com.mx', 'com.cn', 'co.nz', 'co.ae', 'gov.ae']);
const BRANDS = {
  paypal: ['paypal.com'],
  google: ['google.com', 'google.com.sa', 'google.co.uk', 'googleapis.com', 'googleusercontent.com', 'gstatic.com', 'goo.gl'],
  apple: ['apple.com', 'icloud.com'],
  microsoft: ['microsoft.com', 'microsoftonline.com', 'live.com', 'office.com', 'windows.com', 'azure.com'],
  amazon: ['amazon.com', 'amazon.sa', 'amazon.ae', 'amazon.co.uk', 'amazon.de', 'amazonaws.com'],
  facebook: ['facebook.com', 'fb.com'],
  instagram: ['instagram.com'],
  whatsapp: ['whatsapp.com', 'whatsapp.net'],
  netflix: ['netflix.com'],
  linkedin: ['linkedin.com'],
  twitter: ['twitter.com', 'x.com'],
  dropbox: ['dropbox.com'],
  github: ['github.com', 'github.io', 'githubusercontent.com'],
  binance: ['binance.com'],
  alrajhi: ['alrajhibank.com.sa'],
  absher: ['absher.sa', 'moi.gov.sa'],
  tawakkalna: ['tawakkalna.sa', 'sdaia.gov.sa'],
  aramco: ['aramco.com']
};
const TRUSTED = new Set([].concat(...Object.values(BRANDS), ['wikipedia.org', 'mozilla.org', 'youtube.com', 'openai.com', 'anthropic.com', 'nmap.org']));
const REDIR_KEYS = /^(url|u|redirect|redirect_uri|redirect_url|next|return|returnurl|continue|dest|destination|goto|target|link|r)$/i;
const BAD_FILES = /\.(exe|scr|bat|cmd|msi|apk|jar|js|vbs|ps1|iso|img|dmg|docm|xlsm|lnk|hta|zip|rar|7z)$/i;
const LEET = { 0: 'o', 1: 'l', 3: 'e', 4: 'a', 5: 's', 7: 't' };

function regDomain(host) {
  const p = host.split('.');
  if (p.length <= 2) return host;
  return SLD2.has(p.slice(-2).join('.')) ? p.slice(-3).join('.') : p.slice(-2).join('.');
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

function analyzeUrl(raw) {
  let input = raw.trim();
  if (!input) return null;
  if (/^(javascript|data|vbscript|file):/i.test(input)) return { found: [{ k: 'u_r_scheme', w: 6 }], score: 6, level: 'high', href: '' };
  const hasScheme = /^[a-z][a-z0-9+.\-]*:\/\//i.test(input);
  let u;
  try { u = new URL(hasScheme ? input : 'https://' + input); } catch (e) { return { invalid: true }; }
  if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.') && !u.hostname.includes(':')) return { invalid: true };
  const host = u.hostname.toLowerCase().replace(/\.$/, '');
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[');
  const reg = isIp ? host : regDomain(host);
  const found = [];
  const add = (k, w) => found.push({ k, w });
  if (hasScheme && u.protocol === 'http:') add('u_r_http', 2);
  if (isIp) {
    add('u_r_ip', 3);
    if (/^(10\.|127\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host) || host === '[::1]') add('u_r_local', 1);
  }
  if (u.username || u.password) add('u_r_cred', 3);
  else if (input.includes('@')) add('u_r_at', 2);
  if (input.length > 75) add('u_r_long', 1);
  if (!isIp && host.split('.').length > 4) add('u_r_sub', 2);
  if (host.includes('xn--')) add('u_r_puny', 3);
  if (!isIp && BAD_TLDS.includes(host.split('.').pop())) add('u_r_tld', 2);
  if (!TRUSTED.has(reg) && KEYWORDS.test(u.pathname + u.search + host)) add('u_r_kw', 2);
  if ((host.match(/-/g) || []).length > 2) add('u_r_hyphen', 1);
  if (SHORTENERS.includes(host)) add('u_r_short', 2);
  if (u.port && !['80', '443'].includes(u.port)) add('u_r_port', 1);
  if ((u.pathname.match(/%[0-9a-f]{2}/gi) || []).length >= 3) add('u_r_enc', 1);
  if ([...u.searchParams].some(([k, v]) => REDIR_KEYS.test(k) && /^(https?:)?\/\//i.test(v))) add('u_r_redir', 2);
  if (BAD_FILES.test(u.pathname)) add('u_r_file', 2);

  if (!isIp) {
    const tokens = host.split(/[.\-]/).filter(Boolean);
    let hit = null;
    for (const [brand, legit] of Object.entries(BRANDS)) {
      if (legit.includes(reg)) continue;
      if (tokens.some(tk => tk.includes(brand))) { hit = ['u_r_brand', 3]; break; }
      const leet = tk => tk.replace(/[013457]/g, c => LEET[c] || c);
      if (tokens.some(tk => tk.length >= 5 && (leet(tk).includes(brand) || lev(tk, brand) <= 1))) hit = ['u_r_look', 4];
    }
    if (hit) add(hit[0], hit[1]);
    const label = reg.split('.')[0];
    if (label.length >= 10 && (/[bcdfghjklmnpqrstvwxz]{6,}/.test(label) || (label.match(/\d/g) || []).length / label.length > .3)) add('u_r_rand', 1);
  }
  const score = found.reduce((n, f) => n + f.w, 0);
  const level = score >= 5 ? 'high' : score >= 2 ? 'med' : 'low';
  return { found, score, level, href: u.href, trusted: !found.length && TRUSTED.has(reg) };
}
function renderUrl(r) {
  const ul = $('#u-list'), v = $('#u-verdict'), empty = $('#u-empty');
  ul.textContent = '';
  renderRep(r);
  if (!r) { v.hidden = true; empty.hidden = false; return; }
  empty.hidden = true;
  if (r.invalid) {
    v.hidden = true;
    const li = document.createElement('li'); li.className = 'bad';
    const c = document.createElement('code'); c.textContent = '!'; const s = document.createElement('span'); s.textContent = t('u_invalid');
    li.append(c, s); ul.append(li); return;
  }
  v.hidden = false;
  const pct = r.rep && r.rep.state === 'bad' ? 100 : Math.min(100, r.score * 11 + (r.score ? 6 : 0));
  const g = $('#u-gauge'); g.style.width = pct + '%'; g.style.background = `var(--${r.level})`;
  const b = $('#u-badge'); b.className = 'sev-badge ' + r.level; b.textContent = t('sev_' + r.level);
  $('#u-score').textContent = t('u_score') + ': ' + r.score;
  if (!r.found.length) {
    const li = document.createElement('li'); li.className = 'good';
    const c = document.createElement('code'); c.textContent = '✓'; const s = document.createElement('span'); s.textContent = t(r.trusted ? 'u_trusted' : 'u_none');
    li.append(c, s); ul.append(li); return;
  }
  r.found.forEach(f => {
    const li = document.createElement('li'); li.className = f.w >= 3 ? 'bad' : '';
    const c = document.createElement('code'); c.textContent = '+' + f.w; const s = document.createElement('span'); s.textContent = t(f.k);
    li.append(c, s); ul.append(li);
  });
}
function renderRep(r) {
  const box = $('#u-rep'), note = $('#u-note'); if (!box) return;
  note.textContent = CONFIG.rep ? '' : t('u_note_local');
  const p = r && !r.invalid && r.rep;
  box.hidden = !p; if (!p) return;
  box.className = 'rep' + (p.state === 'bad' ? ' bad' : p.state === 'ok' ? ' good' : '');
  box.textContent = p.state === 'wait' ? t('rep_wait')
    : p.state === 'bad' ? t('rep_bad').replace('{d}', p.detail)
    : p.state === 'ok' ? t('rep_ok').replace('{s}', p.checked.join(' + '))
    : t('rep_err');
}
let repSeq = 0;
async function checkRep(r) {
  if (!r || r.invalid || !r.href || !CONFIG.rep) return;
  const seq = ++repSeq;
  r.rep = { state: 'wait' }; renderUrl(r);
  try {
    const d = await api('/api/url/check', { url: r.href });
    if (seq !== repSeq) return;
    const sb = d.safeBrowsing || {}, vt = d.virustotal || {}, bad = [], checked = [];
    if (sb.checked) checked.push('Safe Browsing');
    if (vt.checked) checked.push('VirusTotal');
    if (sb.threats && sb.threats.length) bad.push('Safe Browsing: ' + sb.threats.join(', '));
    if (vt.malicious > 0 || vt.suspicious > 0) bad.push('VirusTotal: ' + (vt.malicious || 0) + ' malicious / ' + (vt.suspicious || 0) + ' suspicious');
    if (bad.length) { r.rep = { state: 'bad', detail: bad.join(' · ') }; r.level = 'high'; }
    else r.rep = checked.length ? { state: 'ok', checked } : { state: 'err' };
  } catch (e) { if (seq !== repSeq) return; r.rep = { state: 'err' }; }
  if (lastUrlResult === r) renderUrl(r);
}
function runUrl(raw) {
  repSeq++;
  lastUrlResult = analyzeUrl(raw); renderUrl(lastUrlResult); checkRep(lastUrlResult);
}
$('#url-form').addEventListener('submit', e => {
  e.preventDefault();
  runUrl($('#u-input').value);
});
$$('[data-sample]').forEach(b => b.addEventListener('click', () => {
  $('#u-input').value = b.dataset.sample;
  runUrl(b.dataset.sample);
}));

/* ============ Auth: sign-in with real attempt tracking ============ */
const LS_USERS = 'cw-users', LS_LOG = 'cw-log', SS_SESSION = 'cw-session';
const WARN_AT = 3, MAX_FAILS = 5, LOCK_MS = 60000, WINDOW_MS = 10 * 60000, LOG_MAX = 200;
const USER_RE = /^[\p{L}\p{N}_.\-]{3,24}$/u;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
let session = null;
try { session = sessionStorage.getItem(SS_SESSION); } catch (e) {}
let authMode = 'login', bannerState = null, authBusy = false, authStep = 'cred', otpState = null;
let lastSeenT = Math.max(0, ...store.get(LS_LOG, []).map(e => e.t));

const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = x => Uint8Array.from(atob(x), c => c.charCodeAt(0));
async function hashPw(pw, saltB64) {
  if (!(window.crypto && crypto.subtle)) throw new Error('nocrypto');
  const salt = saltB64 ? unb64(saltB64) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, key, 256);
  return { salt: b64(salt), hash: b64(bits) };
}
function safeEq(a, b) {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function failStreak(u) {
  const log = store.get(LS_LOG, []), now = Date.now();
  let n = 0, last = 0;
  for (let i = log.length - 1; i >= 0; i--) {
    const e = log[i];
    if (e.u !== u) continue;
    if (e.r === 'ok' || now - e.t > WINDOW_MS) break;
    if (e.r === 'fail' || e.r === 'unknown') { n++; if (!last) last = e.t; }
  }
  return { n, last };
}
function logAttempt(u, r, n) {
  const log = store.get(LS_LOG, []);
  const e = { t: Math.max(Date.now(), lastSeenT + 1), u, r, n };
  log.push(e); if (log.length > LOG_MAX) log.splice(0, log.length - LOG_MAX);
  store.set(LS_LOG, log);
  lastSeenT = e.t;
  ingestAttempt(e, true);
  renderLoginLog();
}

/* dashboard integration */
function syncKpis() {
  $('#k-threats').textContent = stats.threats;
  $('#k-alerts').textContent = stats.alerts;
  $('#k-blocked').textContent = stats.blocked;
}
function ingestAttempt(e, live) {
  const sev = e.r === 'ok' ? 'low' : (e.r === 'locked' || e.n >= WARN_AT) ? 'high' : 'med';
  const k = e.r === 'ok' ? 'ev_login_ok' : e.r === 'locked' ? 'ev_login_locked' : 'ev_login_fail';
  feedData.unshift({ k, s: sev, d: e.u + (e.n ? ' · #' + e.n : ''), at: new Date(e.t).toTimeString().slice(0, 8), real: true });
  if (feedData.length > 7) feedData.pop();
  sevCounts[sev]++;
  if (e.r !== 'ok') { stats.threats++; if (e.r === 'locked') stats.blocked++; if (sev === 'high') stats.alerts++; }
  syncKpis(); renderFeed(); updateRisk(); renderExtra();
  if (!live) return;
  if (e.r === 'ok') { hideBanner(); return; }
  toast(t(e.r === 'locked' ? 'toast_locked' : 'toast_fail').replace('{u}', e.u), sev);
  if (e.n >= WARN_AT) showBanner(e.u, e.n);
}
function showBanner(u, n) {
  bannerState = { u, n };
  $('#alert-text').textContent = t('al_text').replace('{n}', n).replace('{u}', u);
  $('#alert-banner').hidden = false;
}
function hideBanner() { bannerState = null; $('#alert-banner').hidden = true; }
function toast(msg, sev) {
  const w = $('#toasts'), d = document.createElement('div');
  d.className = 'toast ' + sev;
  const i = document.createElement('i'); i.className = 'sev ' + sev;
  const s = document.createElement('span'); s.textContent = msg;
  const a = document.createElement('a'); a.href = '#dashboard'; a.textContent = t('al_view');
  d.append(i, s, a); w.append(d);
  while (w.children.length > 3) w.firstChild.remove();
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 450); }, 7000);
}
function renderLoginLog() {
  const tb = $('#ll-body'); if (!tb) return;
  const log = store.get(LS_LOG, []);
  $('#ll-failed').textContent = log.filter(e => e.r === 'fail' || e.r === 'unknown').length;
  $('#ll-blocked').textContent = log.filter(e => e.r === 'locked').length;
  const last = log[log.length - 1];
  $('#ll-last').textContent = last ? new Date(last.t).toTimeString().slice(0, 8) : '—';
  tb.textContent = '';
  log.slice(-8).reverse().forEach(e => {
    const lvl = e.r === 'ok' ? 'low' : (e.r === 'locked' || e.n >= WARN_AT) ? 'high' : 'med';
    const tr = document.createElement('tr');
    const c1 = document.createElement('td'); c1.className = 'mono'; c1.textContent = new Date(e.t).toTimeString().slice(0, 8);
    const c2 = document.createElement('td'); c2.className = 'mono'; c2.textContent = e.u;
    const c3 = document.createElement('td'); const bd = document.createElement('span'); bd.className = 'sev-badge ' + lvl;
    bd.textContent = t(e.r === 'ok' ? 'r_ok' : e.r === 'locked' ? 'r_locked' : 'r_fail'); c3.append(bd);
    const c4 = document.createElement('td'); c4.className = 'mono'; c4.textContent = e.n ? '#' + e.n : '—';
    tr.append(c1, c2, c3, c4); tb.append(tr);
  });
  $('#ll-empty').hidden = log.length > 0;
  $('#ll-clear').hidden = !session || !log.length;
}

/* UI */
function showMsg(msg, good) {
  const m = $('#a-msg'); m.hidden = !msg; m.textContent = msg; m.style.color = good ? 'var(--low)' : '';
}
function setAuthMode(m, keep) {
  authMode = m; const reg = m === 'reg';
  $('#auth-title').textContent = t(reg ? 'a_title_reg' : 'a_title_login');
  $('#atab-login').textContent = t('a_tab_login'); $('#atab-reg').textContent = t('a_tab_reg');
  $('#atab-login').classList.toggle('active', !reg); $('#atab-reg').classList.toggle('active', reg);
  $('#a-user-l').textContent = t('a_user'); $('#a-pass-l').textContent = t('a_pass'); $('#a-confirm-l').textContent = t('a_confirm');
  $('#a-phone-l').textContent = t('a_phone'); $('#a-phone-h').textContent = t('a_phone_h'); $('#a-otp-l').textContent = t('a_otp'); $('#a-resend').textContent = t('a_resend');
  $('#a-pass').autocomplete = reg ? 'new-password' : 'current-password';
  $('#a-submit').textContent = t(reg ? 'a_btn_reg' : 'a_btn_login');
  applyAuthView();
  if (!keep) showMsg('');
}
function renderAuthUi() {
  const lb = $('#login-btn'), chip = $('#user-chip');
  lb.textContent = t('nav_login'); lb.hidden = !!session;
  chip.hidden = !session; $('#user-name').textContent = session || ''; $('#logout-btn').textContent = t('nav_logout');
  setAuthMode(authMode, true);
  if (bannerState) showBanner(bannerState.u, bannerState.n);
}
function openAuth(mode) {
  otpState = null; authStep = 'cred'; $('#auth-form').reset(); setAuthMode(mode || 'login');
  $('#auth').classList.remove('hide'); setTimeout(() => $('#a-user').focus(), 60);
}
function closeAuth() { $('#auth').classList.add('hide'); otpState = null; authStep = 'cred'; applyAuthView(); }

async function doRegister(u, p, c, ph) {
  if (!USER_RE.test(u)) return showMsg(t('a_err_user'));
  if (p.length < 8) return showMsg(t('a_err_pass'));
  if (p !== c) return showMsg(t('a_err_match'));
  ph = normPhone(ph || '');
  if (ph && !PHONE_RE.test(ph)) return showMsg(t('a_err_phone'));
  const users = store.get(LS_USERS, {});
  if (Object.prototype.hasOwnProperty.call(users, 'u:' + u)) return showMsg(t('a_err_exists'));
  const h = await hashPw(p);
  users['u:' + u] = ph ? { salt: h.salt, hash: h.hash, at: Date.now(), phone: ph } : { salt: h.salt, hash: h.hash, at: Date.now() };
  if (!store.set(LS_USERS, users)) return showMsg(t('a_err_store'));
  setAuthMode('login', true);
  $('#a-user').value = u; $('#a-pass').value = ''; $('#a-confirm').value = ''; $('#a-phone').value = '';
  showMsg(t('a_ok_reg'), true); $('#a-pass').focus();
}
async function doLogin(u, p) {
  if (!u || !p) return showMsg(t('a_err_req'));
  const users = store.get(LS_USERS, {}), rec = users['u:' + u];
  const { n, last } = failStreak(u);
  const remain = n >= MAX_FAILS ? LOCK_MS - (Date.now() - last) : 0;
  if (remain > 0) { logAttempt(u, 'locked', n); return showMsg(t('a_locked').replace('{s}', Math.ceil(remain / 1000))); }
  let ok = false;
  if (rec) { const h = await hashPw(p, rec.salt); ok = safeEq(h.hash, rec.hash); } else { await hashPw(p); }
  if (ok && rec.phone) return startOtp(u, rec.phone);
  if (ok) {
    session = u; try { sessionStorage.setItem(SS_SESSION, u); } catch (e) {}
    logAttempt(u, 'ok', 0); closeAuth(); renderAuthUi(); return;
  }
  const nn = n + 1;
  logAttempt(u, rec ? 'fail' : 'unknown', nn);
  showMsg(t('a_err_bad') + ' ' + (nn < MAX_FAILS ? t('a_left') + ' ' + (MAX_FAILS - nn) : t('a_locked').replace('{s}', LOCK_MS / 1000)));
  $('#a-pass').value = ''; $('#a-pass').focus();
}

$('#login-btn').addEventListener('click', () => openAuth('login'));
$('#auth-x').addEventListener('click', closeAuth);
$('#auth').addEventListener('click', e => { if (e.target === $('#auth')) closeAuth(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeAuth(); });
$$('.atab').forEach(b => b.addEventListener('click', () => setAuthMode(b.dataset.auth)));
$('#logout-btn').addEventListener('click', () => {
  session = null; try { sessionStorage.removeItem(SS_SESSION); } catch (e) {}
  renderAuthUi(); renderLoginLog();
});
$('#alert-close').addEventListener('click', hideBanner);
$('#ll-clear').addEventListener('click', () => { if (!session) return; store.set(LS_LOG, []); hideBanner(); renderLoginLog(); });
$('#auth-form').addEventListener('submit', async e => {
  e.preventDefault(); if (authBusy) return;
  authBusy = true; $('#a-submit').disabled = true;
  try {
    const u = $('#a-user').value.trim().toLowerCase().slice(0, 24), p = $('#a-pass').value;
    if (authStep === 'otp') await doOtp($('#a-otp').value.trim());
    else if (authMode === 'reg') await doRegister(u, p, $('#a-confirm').value, $('#a-phone').value);
    else await doLogin(u, p);
  } catch (err) { showMsg(t(err && err.message === 'nocrypto' ? 'a_err_crypto' : 'a_err_store')); }
  finally { authBusy = false; $('#a-submit').disabled = false; }
});
addEventListener('storage', ev => {
  if (ev.key !== LS_LOG) return;
  const log = store.get(LS_LOG, []);
  log.filter(x => x.t > lastSeenT).forEach(x => ingestAttempt(x, true));
  if (log.length) lastSeenT = Math.max(lastSeenT, log[log.length - 1].t);
  renderLoginLog();
});

/* ============ Two-step verification (SMS code) ============ */
const PHONE_RE = /^\+[1-9]\d{7,14}$/;
const OTP_TTL = 5 * 60000, OTP_MAX_TRIES = 3, OTP_RESEND_MS = 30000;
const normPhone = x => x.replace(/[\s\-()]/g, '').replace(/^00/, '+');
const maskPhone = p => p.slice(0, 4) + '•'.repeat(Math.max(3, p.length - 6)) + p.slice(-2);

function applyAuthView() {
  const otp = authStep === 'otp', reg = authMode === 'reg';
  $('#a-user').closest('label').hidden = otp;
  $('#a-pass').closest('label').hidden = otp;
  $('#a-confirm-wrap').hidden = otp || !reg;
  $('#a-phone-wrap').hidden = otp || !reg;
  $('#a-otp-wrap').hidden = !otp;
  $('#a-resend').hidden = !otp;
  $('#otp-note').hidden = !otp;
  $('#auth .tabs').style.display = otp ? 'none' : '';
  if (otp) {
    $('#auth-title').textContent = t('a_title_otp');
    $('#a-submit').textContent = t('a_otp_btn');
    const note = $('#otp-note'); note.textContent = '';
    if (otpState) {
      note.append(t('a_otp_sent').replace('{p}', maskPhone(otpState.phone)));
      if (otpState.demo) {
        note.append(document.createElement('br'), t('a_otp_demo'));
        const c = document.createElement('span'); c.className = 'otp-demo'; c.textContent = otpState.code; note.append(c);
      }
    }
  }
}
async function startOtp(u, phone) {
  const prev = otpState;
  const st = { u, phone, exp: Date.now() + OTP_TTL, tries: 0, sentAt: Date.now(), demo: false, code: '' };
  try {
    if (CONFIG.api && CONFIG.sms) { const r = await api('/api/otp/send', { phone }); if (!r.ok) throw new Error('send'); }
    else { st.demo = true; st.code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0'); }
  } catch (e) { otpState = prev; return showMsg(t('a_otp_fail')); }
  otpState = st; authStep = 'otp'; showMsg(''); applyAuthView();
  $('#a-otp').value = ''; setTimeout(() => $('#a-otp').focus(), 60);
}
async function doOtp(code) {
  const s = otpState;
  if (!s) { authStep = 'cred'; applyAuthView(); return; }
  if (!/^\d{6}$/.test(code)) return showMsg(t('a_otp_bad'));
  if (Date.now() > s.exp) return showMsg(t('a_otp_exp'));
  let ok;
  if (CONFIG.api && CONFIG.sms && !s.demo) {
    try { ok = !!(await api('/api/otp/verify', { phone: s.phone, code })).ok; } catch (e) { return showMsg(t('a_otp_fail')); }
  } else ok = safeEq(code, s.code);
  if (ok) {
    session = s.u; try { sessionStorage.setItem(SS_SESSION, s.u); } catch (e) {}
    otpState = null; authStep = 'cred';
    logAttempt(s.u, 'ok', 0); closeAuth(); renderAuthUi(); return;
  }
  s.tries++;
  logAttempt(s.u, 'fail', failStreak(s.u).n + 1);
  if (s.tries >= OTP_MAX_TRIES) {
    otpState = null; authStep = 'cred'; applyAuthView(); $('#a-pass').value = '';
    return showMsg(t('a_otp_bad') + ' ' + t('a_otp_restart'));
  }
  showMsg(t('a_otp_bad') + ' ' + t('a_otp_left') + ' ' + (OTP_MAX_TRIES - s.tries));
  $('#a-otp').value = ''; $('#a-otp').focus();
}
$('#a-otp').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6); });
$('#a-resend').addEventListener('click', async () => {
  if (!otpState) return;
  if (Date.now() - otpState.sentAt < OTP_RESEND_MS) return showMsg(t('a_otp_wait'));
  await startOtp(otpState.u, otpState.phone);
});

/* ============ init ============ */
applyLang(saved === 'en' ? 'en' : 'ar', false);

(async () => {
  try {
    const base = typeof window.CYBER_API === 'string' ? window.CYBER_API : '';
    const r = await fetch(base + '/api/health', { cache: 'no-store' });
    const d = await r.json();
    if (d && d.ok) { CONFIG.api = true; CONFIG.base = base; CONFIG.sms = !!d.sms; CONFIG.rep = !!d.rep; }
  } catch (e) { /* no backend: local mode */ }
  renderRep(lastUrlResult);
})();

