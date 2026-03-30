let currentDirectLink = "";
let activeCategory = "mods";

const data = {
    mods: [
        { id: 'm1', name: 'مود التحليل السريع للموارد', img: 'Ta.jpg', desc:'يسمح لك بتحليل الموارد بسرعة فائقة مثل نسخة الجافا.', stars: '⭐⭐⭐⭐', link:'https://drive.google.com/file/d/16OfO55F-afNLmnNLyPUma54PW3UyG2K0/view' },
        { id: 'm2', name: 'اللغة العربية اخر اصدار', img:'Ar.jpg', desc:'تعريب كامل وشامل للعبة ماين كرافت.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1EgXrj9-dR1vSWrCNKZ0T2pEWmqQ_xlrV/view' },
        { id: 'm3', name: 'المصعد البلوكة', img:'5.jpg', desc:'مود المصعد احسن من الدرج و سهل صناعة.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1SVQLIVrD57W5DHdI1OR7qYoAWvgyXqPI/view?usp=drivesdk' },
        { id: 'm4', name:'رسوس باك برتقالي', img:'Or.jpg', desc:'رسوس باك مخصص للـ PVP باللون البرتقالي.', stars: '⭐⭐⭐', link: 'https://drive.google.com/file/d/1wdG2rQt0_CLz0u6neh0IlNbitCClhTkD/view' },
        { id: 'm5', name: 'الصعوبة المستحيلة', img:'lm.jpg', desc:'تحديات البقاء الأصعب على الإطلاق.', stars: '⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1GYJpMMZSIoJDBLwDpKQZojHq1aREpJKF/view' },
        
         { id: 'm6', name: 'مود فري كام', img:'6.jpg', desc:'اذا كنت تبحث عن مود لإنشاء مقاطع فيديو جوية خاصة بك في Minecraft، فيمكنك إلقاء نظرة على هذا الإضافة.', stars: '⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1o1dM2J17moGouATrM8akFNlYhv3prGTq/view?usp=drivesdk' },
         
          { id: 'm7', name: 'مود تغير الصحة', img:'7.jpg', desc:'كل 30 ثانية، ستتغير صحتك بشكل عشوائي، مما يجعل كل لحظة غير متوقعة. هذا يعني أن اللاعبين يجب أن يكونوا على أهبة الاستعداد ومستعدين لأي شيء. هل يمكنك قتل تنين الحافة؟.', stars: '⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1A_-njYZNjzcVD8yZket5FXSsKKen64-b/view?usp=drivesdk' },
          
           { id: 'm8', name: 'المنزل المتنقل', img:'8.jpg', desc:'هذا الإضافة يسمح لك بتعبئة منزلك في عربة وأخذه معك إلى أي مكان! احفظ وقم بتحميل منزلك، وقم بتحسين العربة لتخزين بنايات أكبر، وكن بدويًا يستكشف العالم كله.', stars: '⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1YDdfSIFEK7ONmNx3wKxmVEndNGcqKduR/view?usp=drivesdk' },
            { id: 'm9', name: 'صناديق اكبر', img:'9.jpg', desc:'هل سئمت من نقص المساحة؟ تضيف إضافة ZC More Chest إلى Minecraft PE / Bedrock تحسينات قوية ومريحة للبقاء على قيد الحياة للتخزين.', stars: '⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1Furu9tuMdxfUJF9Y0iY3cOgnskW-2g8b/view?usp=drivesdk' },
            
            { id: 'm10', name: 'مود الزعماء', img:'10.jpg', desc:'هذا إضافة تجلب سجنًا جديدًا وكبيرًا يتم إنشاؤه في جميع أنحاء العالم. تكون السجون مليئة بوحوش خطيرة وصناديق للنهب، ويتم حراسة كل سجن بواسطة زعيم يتجول في السجن..', stars: '⭐⭐⭐⭐', link: 'hhttps://drive.google.com/file/d/1Mtt2m112K2FQu1TMytj-X_Lj2iUCkX2R/view?usp=drivesdk' }
        
    ],
    maps: [
        { id: 'p1', name: 'One Block', img: 'one.jpg', desc: 'البقاء على بلوكة واحدة متجددة.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/10GKytFdZlqleM_TQn84tqFdDYAL_niOE/view' },
        { id: 'p2', name: 'ارتفاع الحمم', img: 'bor.jpg', desc:'اهرب من الحمم البركانية قبل أن تصل إليك.', stars: '⭐⭐⭐', link: 'https://drive.google.com/file/d/1eMLgfJbCd-3sgJGJnW2VCGt7jZNl7M8s/view' },
        { id: 'p3', name: 'ماب التدريب pvp', img: 'pvp.jpg', desc: 'خريطة لتدريب مهارات القتال والباركور.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1F84TkAoXZC_d5J6w-1TKphO4Ei8kQA-S/view' }, 
        
        { id: 'p4', name: 'ماب ريل كرافت ', img: 'Ril.jpg', desc: 'اختبر مهارات بقائك في عالم صعب مليئ بالغرائب', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1SfuvwHNaD4DzWAYZiP2VHIKQRqV_DLYn/view?usp=drivesdk' }, 
        
        { id: 'p5', name: 'ماب باركور', img: 'Par.jpg', desc: 'خريطة تحتوي على تحديات باركور.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1hZAdeFPGbbK5pFmbkmFgRHZmfe4A56ob/view?usp=drivesdk' }, 
        
       { id: 'p6', name: 'ماب باركور حلزوني', img: 'par.jpg', desc: 'خريطة    باركور حلزوني.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1GqRKE6sHPPDS_gO7QFFQZ4NUShLQAORZ/view?usp=drivesdk' }, 
       
       { id: 'p7', name: ' ماب العيش في صحراء', img: 'Sah.jpg', desc: 'اختبر مهارات عيشك في عالم مليئ بالصحراء.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1hAHX2AlUzVHvz1_rLCF10PFUSWAWques/view?usp=drivesdk' }, 
       
       { id: 'p8', name: 'ماب الهروب من سجن ', img: '2.jpg', desc: 'اختبر مهاراتك في ماب الهروب من سجن.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1DA-u6J4HLqTGjHajhHzBHsA788PHC1IU/view?usp=drivesdk' }, 
       
       { id: 'p9', name: 'ماب  رعب', img: '3.jpg', desc: 'ماب رعب مليئ بالمفاجآت المرعبة', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1-nhUwz7atlUw3roYepRgWo__KM9YfcW2/view?usp=drivesdk' }, 
       
       { id: 'p10', name: 'ماب وقت المغامرة', img: '4.jpg', desc: 'ماب خاص بوقت المغامرة استمتع بعالمك', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/15epxq6GpoNPZM4j5-x3jwYwKMtK-E4f2/view?usp=drivesdk' }
       
        
        
        
    ],
    mc: [
    { 
        id: 'v1', 
        name: 'موسوعة الكوماندات الاحترافية (40 أمر)', 
        desc: 
`--- 🛠️ الأوامر الأساسية ---

--- الحصول على بلوكة الكوماند ---
/give @p command_block

--- تحويل اللعبة لوضع الإبداع ---
/gamemode c

--- تحويل اللعبة لوضع البقاء ---
/gamemode s

--- جعل الوقت نهاراً ---
/time set day

--- جعل الوقت ليلاً ---
/time set night

--- إيقاف المطر والبرق ---
/weather clear

--- جعل الجو عاصفاً ---
/weather thunder

--- تحديد مكانك الحالي كنقطة عودة (Spawn) ---
/spawnpoint

--- قتل جميع الوحوش (بدون قتل اللاعبين) ---
/kill @e[type=!player]

--- مسح جميع الأدوات من مخزنك ---
/clear

--- ⚔️ أوامر القتال والقدرات ---

--- الحصول على 100 لفل خبرة (XP) ---
/xp 100L @p

--- إعطاء نفسك قوة ضرب خارقة ---
/effect @p strength 99999 255 true

--- إعطاء نفسك سرعة الفلاش ---
/effect @p speed 99999 10 true

--- إعطاء نفسك قفزة عالية جداً ---
/effect @p jump_boost 99999 5 true

--- رؤية ليلية لا تنتهي ---
/effect @p night_vision 99999 255 true

--- إزالة جميع التأثيرات عنك ---
/effect @p clear

--- تطوير السيف الذي بيدك (تطوير الحدة) ---
/enchant @p sharpness 5

--- استدعاء برق في مكانك ---
/summon lightning_bolt

--- استدعاء التنين في العالم العادي ---
/summon ender_dragon

--- استدعاء وحش الوذر بوس ---
/summon wither

--- 🏗️ أوامر البناء والمابات ---

--- معرفة إحداثيات أقرب قرية ---
/locate structure village

--- معرفة إحداثيات أقرب معبد صحراوي ---
/locate structure desert_pyramid

--- ملء منطقة كبيرة بالبلوكات ---
/fill ~ ~ ~ ~10 ~10 ~10 stone

--- وضع بلوكة معينة في مكان محدد ---
/setblock ~ ~1 ~ diamond_block

--- نسخ بناء من مكان إلى مكان آخر ---
/clone x1 y1 z1 x2 y2 z2 x3 y3 z3

--- منع انتشار النيران في العالم ---
/gamerule doFireTick false

--- منع الوحوش من تدمير البلوكات (مثل الكريبر) ---
/gamerule doMobGriefing false

--- منع الوحوش من الرسبنة الطبيعية ---
/gamerule doMobSpawning false

--- الحفاظ على الأدوات بعد الموت ---
/gamerule keepInventory true

--- إيقاف دورة النهار والليل ---
/gamerule doDaylightCycle false

--- 🚀 أوامر الكوماند بلوك المتقدمة ---

--- استدعاء برق فوق كل سهم يطلق ---
/execute at @e[type=arrow] run summon lightning_bolt

--- تحويل الأرض تحت قدميك إلى ذهب وأنت تمشي ---
/execute at @a run setblock ~ ~-1 ~ gold_block

--- جعل أي وحش يقترب منك يطير للسماء ---
/execute at @a run tp @e[type=!player,r=5] ~ ~10 ~

--- إظهار رسالة كبيرة في نص الشاشة ---
/title @a title {"text":"أهلاً بك في عالمي","color":"gold"}

--- إعطاء اللاعب "تاج" خاص للتميز ---
/tag @p add vip

--- قتل أي لاعب يدخل منطقة محددة ---
/kill @a[x=10,y=60,z=10,r=5]

--- جعل التي ان تي (TNT) لا تنفجر ---
/kill @e[type=tnt]

--- الحصول على "عصا" تدفع الوحوش بعيداً جداً ---
/give @p stick{Enchantments:[{id:"knockback",lvl:100}]}

--- استدعاء كريبر مشحون (كهربائي) ---
/summon creeper ~ ~ ~ minecraft:become_charged

--- إخفاء رسائل الكوماند بلوك من الشات ---
/gamerule commandblockoutput false`,
        stars: '⭐⭐⭐⭐⭐'
    }

    ],
    skins: [
        { id: 's1', name:'حزمة سكنات انمي', img: 'Anim.jpg', desc:'حزمة سكانت تحتوي على انمي', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1QtKZHt4avQcFws2W357jNl23yLsvnAle/view?usp=drivesdk' },
        
         { id: 's2', name:'حزمة سكنات لعبة الحبار', img: 'Hab.jpg', desc:'حزمة سكانت تحتوي على لعبة الحبار', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1kqGLOVHzlZuip1b161srjQKWxUVbysZr/view?usp=drivesdk' }, 
         
 { id: 's3', name:'حزمة سكنات الملكية', img: 'Mal.jpg', desc:'حزمة سكانت الملكية', stars: '⭐⭐⭐⭐⭐', link:'https://drive.google.com/file/d/10_hbZAjetzwo4GjIzcdnacopUF2BcN7C/view?usp=drivesdk'}, 
 
  { id: 's4', name:'حزمة سكنات كينات نيون', img: 'Ni.jpg', desc:'حزمة سكانت نيون', stars: '⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1SKqF4ogeNpI660fhh0HKcSHXgBfho0FF/view' }, 
  
   { id: 's5', name:'حزمة سكنات SKIN PACK', img: 'skin.jpg', desc:'حزمة سكانت SKIN PACK', stars: '⭐⭐⭐', link: 'https://drive.google.com/file/d/1lwqfW7mYCxAoU0bIB2o8_noEIyPHl0yL/view?usp=drivesdk'}, 
   
    { id: 's6', name:'حزمة سكنات سوداء', img: 'Bla.jpg', desc:'حزمة سكانت سوداء ', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1PnWdS2e0wzKSgtGV67inCjuM2VcATs6X/view?usp=drivesdk'}, 
    
     { id: 's7', name:'حزمة سكنات phonk style', img: 'sta.jpg', desc:'حزمة سكانت phonk style', stars: '⭐⭐⭐⭐⭐', link:'https://drive.google.com/file/d/1lwqfW7mYCxAoU0bIB2o8_noEIyPHl0yL/view?usp=drivesdk' }, 
     
      { id: 's8', name:'حزمة سكنات سولو لفلينج', img: 'Solo.jpg', desc:'حزمة سكانت تحتوي على انمي سولو لفلينج', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1nSt9NBQu6d56v2_opdQUAraJ2I9Cglbq/view?usp=drivesdk' }, 
      
       {id: 's9', name:'حزمة سكنات المحاربون', img: 'moh.jpg', desc:'حزمة سكانت تحتوي على اقوى محاربين', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1Bfa2ulPLZB4_Y_19GjIt48KTkrKQPPHf/view?usp=drivesdk'}, 
       
        { id: 's10', name:'حزمة سكنات اولاد وبنات', img: 'Boy.jpg', desc:'حزمة سكانت تحتوي على تولاد و بنات', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1uTs2F7EaDOMvzPhONenaul3NHBd-IQuL/view?usp=drivesdk' }
     
    
 
         
        
    ]
};

function toggleSidebar() {
    playClick();
    const s = document.getElementById("sidebar");
    const o = document.getElementById("sidebar-overlay");
    if (s.classList.contains("active")) {
        s.classList.remove("active");
        o.style.display = "none";
    } else {
        s.classList.add("active");
        o.style.display = "block";
    }
}

function filterSearch() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    renderList(activeCategory, query);
}

function renderList(category, filter = "") {
    const list = document.getElementById(`${category}-list`);
    if (!list) return;

    // إذا كان القسم هو MC، سنعرض الصبورة مباشرة
    if (category === 'mc') {
        const item = data.mc[0]; // نأخذ أول عنصر كوماندات عندك
        list.innerHTML = `
            <div class="command-blackboard">
                <div class="blackboard-header">
                    <span>📜 ${item.name}</span>
                </div>
                <div class="blackboard-body">
                    <pre>${item.desc}</pre>
                </div>
                <div class="blackboard-footer">
                    <button class="copy-all-btn" onclick="copyCommands()">نسخ الأوامر 📋</button>
                </div>
            </div>
        `;
        return;
    }

    // للمودات والخرائط والسكنات، يبقى النظام كما هو (البطاقات)
    const items = data[category].filter(item => item.name.toLowerCase().includes(filter));
    list.innerHTML = items.map(item => `
        <div class="mod-box" onclick="openDetail('${category}', '${item.id}')">
            <div class="mod-img-container"><img src="${item.img}"></div>
            <h3>${item.name}</h3>
            <div class="stars">${item.stars}</div>
            <button class="download-btn" onclick="playClick(); event.stopPropagation(); window.open('${item.link}', '_blank');">تنزيل</button>
        </div>
    `).join('');
}

// دالة لنسخ الأوامر بسهولة

function copyCommands() {
    // 1. تشغيل صوت النقر الفخم (صلاح)
    playClick();

    // 2. الحصول على النص من البيانات
    const text = data.mc[0].desc;
    
    // 3. عملية النسخ للحافظة
    navigator.clipboard.writeText(text).then(() => {
        // 4. إظهار الإشعار الفخم
        const toast = document.getElementById("copy-toast");
        toast.classList.add("show");

        // 5. إخفاء الإشعار بعد ثانيتين (2000 مللي ثانية)
        setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    }).catch(err => {
        console.error('فشل النسخ: ', err);
    });
}


function showTab(cat, el) {
    playClick();
    activeCategory = cat;
    document.querySelectorAll('.tab-content').forEach(c => c.style.display = "none");
    const targetCat = document.getElementById(cat);
    if(targetCat) targetCat.style.display = "block";
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.getElementById("searchInput").value = "";
    renderList(cat);
}

function openDetail(cat, id) {
    playClick();
    const item = data[cat].find(i => i.id === id);
    if(item) {
        document.getElementById("mod-name").innerText = item.name;
        document.getElementById("mod-img").src = item.img;
        document.getElementById("mod-desc").innerText = item.desc;
        currentDirectLink = item.link;
        document.getElementById("mod-detail").style.display = "flex";
        window.history.pushState({ id: "mod_open" }, "Mod Details", "#details");
    }
}

function downloadMod() {
    playClick();
    if (currentDirectLink && currentDirectLink !== "#") { window.open(currentDirectLink, '_blank'); }
}

function closeModDetail() { document.getElementById("mod-detail").style.display = "none"; }
function closeModDetailOutside(e) { if(e.target.id === "mod-detail") closeModDetail(); }

function playClick() {
    const audio = new Audio('salah.mp3');
    audio.play().catch(() => {});
}

window.onload = () => {
    renderList("mods");
    setTimeout(() => {
        const s = document.getElementById("splash");
        if(s) { s.style.opacity = "0"; setTimeout(() => s.style.display = "none", 800); }
    }, 3000);
    preventExit();
};

const greenBtn = document.getElementById("green-btn");
if (greenBtn) {
    greenBtn.onclick = () => {
        playClick();
        window.open("https://www.mediafire.com/file/jzv1tc98mq1becw/crafting_release.apk/file"); 
    };
}

// --- الدالة الموحدة للـ About ---
function toggleAbout(event) {
    if (event) event.stopPropagation();
    playClick();
    const popup = document.getElementById("about-popup");

    if (popup.style.display === "flex") {
        popup.style.display = "none";
        if (window.location.hash === "#about") history.back();
    } else {
        popup.style.display = "flex";
        window.location.hash = "about";
    }
}

function preventExit() {
    for (let i = 0; i < 5; i++) {
        window.history.pushState({ page: "prevent_exit" }, "", "");
    }
}

window.onpopstate = function(event) {
    const aboutPopup = document.getElementById("about-popup");
    const modDetail = document.getElementById("mod-detail");

    if (aboutPopup && aboutPopup.style.display === "flex") {
        aboutPopup.style.display = "none";
        preventExit();
    } else if (modDetail && modDetail.style.display === "flex") {
        closeModDetail();
        preventExit();
    }
};

function checkInternet() {
    const offlineScreen = document.getElementById("no-internet");
    if (!navigator.onLine) offlineScreen.style.display = "flex";
    else offlineScreen.style.display = "none";
}
window.addEventListener('load', checkInternet);
window.addEventListener('online', checkInternet);
window.addEventListener('offline', checkInternet);

// التحكم في الموسيقى
let isMusicPlaying = false;
const backgroundMusic = new Audio('dina.mp3'); 
backgroundMusic.loop = true;

function toggleMusic() {
    playClick();
    const btn = document.getElementById("music-toggle");
    const text = document.getElementById("music-text");

    if (!isMusicPlaying) {
        backgroundMusic.play().catch(() => {});
        btn.classList.remove("off");
        btn.classList.add("on");
        text.innerText = "موسيقى: تعمل";
        isMusicPlaying = true;
    } else {
        backgroundMusic.pause();
        btn.classList.remove("on");
        btn.classList.add("off");
        text.innerText = "موسيقى: متوقفة";
        isMusicPlaying = false;
    }
}

/* =======================================================
   💎 DIAMOND HUB - CORE SCRIPT (REPLACED & FIXED) 💎
   ======================================================= */

// 1. تعريف الأصوات (تأكد من وجود الملف في مجلد المشروع)
const salahSound = new Audio('salah.mp3');

// 2. دالة التحكم في لوحة الأساطير (التحالف) وصوت صلاح
function toggleAllianceBoard() {
    // تشغيل الصوت فور الضغط مع إعادة التوقيت للصفر
    if (salahSound) {
        salahSound.currentTime = 0;
        salahSound.play().catch(err => console.log("خطأ في تشغيل الصوت: تأكد من ملف salah.mp3"));
    }

    const board = document.getElementById('legends-board');
    if (board) {
        board.classList.toggle('open');
    }
}

// 3. دالة البحث والتصفية (تم إصلاح خطأ category undefined)
function filterItems(categoryName) {
    const category = categoryName || 'all'; // تعريف المتغير لتجنب الخطأ الظاهر في الكونسول
    const searchInput = document.getElementById('searchInput');
    const filter = searchInput ? searchInput.value.toLowerCase() : "";
    
    // هنا تضع منطق الفلترة الخاص بمشروعك
    console.log("يتم البحث في قسم: " + category + " عن: " + filter);
    
    // ملاحظة: تم إزالة أي return عشوائي خارج الدوال لإصلاح خطأ Illegal return statement
}

// 4. التحكم في القائمة الجانبية (Sidebar)
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.style.display = sidebar.classList.contains('active') ? 'block' : 'none';
    }
}

// 5. إغلاق اللوحات عند الضغط على الأوفرلاي
window.onclick = function(event) {
    const overlay = document.getElementById('sidebar-overlay');
    if (event.target == overlay) {
        toggleSidebar();
    }
}

// 6. زر الرجوع للأعلى الذكي
const scrollArea = document.querySelector('.scrollable-area');
if (scrollArea) {
    scrollArea.onscroll = function() {
        const topBtn = document.getElementById('backToTop');
        if (topBtn) {
            topBtn.style.display = scrollArea.scrollTop > 300 ? "flex" : "none";
        }
    };
}

function scrollToTop() {
    if (scrollArea) {
        scrollArea.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 7. إخفاء الشاشة الافتتاحية (Splash Screen) بعد التحميل
window.addEventListener('load', () => {
    const splash = document.getElementById('splash');
    if (splash) {
        setTimeout(() => {
            splash.style.opacity = '0';
            setTimeout(() => splash.style.display = 'none', 800);
        }, 2000);
    }
});


// نظام Diamond Hub الذكي للتحميل التلقائي
document.addEventListener('click', function(e) {
    // 1. البحث عن الزر حتى لو ضغطت على أيقونة داخله
    const btn = e.target.closest('.modal-download-btn');
    
    if (btn) {
        e.preventDefault(); // إيقاف أي سلوك افتراضي للمتصفح

        // 2. جلب الرابط من الـ onclick الموجود في الـ HTML
        let clickAttr = btn.getAttribute('onclick') || "";
        let urlMatch = clickAttr.match(/'([^']+)'/) || clickAttr.match(/"([^"]+)"/);
        let targetUrl = urlMatch ? urlMatch[1] : "";

        if (targetUrl) {
            // 3. تحويل تلقائي لرابط درايف ليكون رابط تحميل مباشر
            if (targetUrl.includes('drive.google.com')) {
                let fileId = targetUrl.split('/d/')[1]?.split('/')[0] || targetUrl.split('id=')[1]?.split('&')[0];
                if (fileId) {
                    targetUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
                }
            }

            // 4. السر الكبير: فتح الرابط في نافذة جديدة لإجبار النظام على التحميل الخارجي
            window.open(targetUrl, '_system');
            
            // لإعلامك في الـ Console أن الكود شغال
            console.log("تم إرسال الملف لمدير التحميل: " + targetUrl);
        }
    }
}, true);

