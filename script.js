/* ======================================
   1. إعدادات الموقع
====================================== */

const letterMessage = `
كل سنة وإنتِ طيبة يا جني، ويا رب تكون سنة حلوة عليكي، مليانة فرحة وتحققي فيها كل حاجة نفسك فيها، وتفضلي دايمًا مبسوطة.

بصراحة أنا مش عارف أقول إيه، لأن فيه كلام كتير جوايا ونفسي أقولهولك، بس يمكن النهارده أحسن فرصة إني أعبّر عن جزء منه.

أنا بقالي 3 سنين بحبك، 3 سنين فيهم حاجات كتير اتغيرت، لكن إحساسي ناحيتك متغيرش بالعكس دا كان كل يوم حبي ليكي بيزيد ويمكن إنتِ متعرفيش قد إيه وجودك حتى من بعيد، فارق معايا، وقد إيه إنتِ ليكي مكانة خاصة عندي.

أنا مش عايز حبي ليكي يكون مجرد كلام، أنا نفسي في يوم أكون شخص ناجح وقادر يتحمل المسؤولية، وأجيلك من الباب وأطلبك بالحلال. دي أمنية بتمنى ربنا يحققها، وإنتِ واحدة من الأهداف اللي نفسي أوصلها، ولو فيها خير لينا ربنا يجمعنا على خير.

 وعايزك تعرفي إن هفضل احبك حتي لو مفيش بينا تواصل، وهفضل أحبك من بعيد لحد لما اجي اخبط علي باب بيتك وحتى لو ربنا ما كتبش إنك تكوني من نصيبي بعد الشر طبعا هتفضلي إنسانة ليها مكانة خاصة عندي وعمري ماهقدر انساكي بجد ياجني

أنا مش مستني منك أي حاجة، ولا عايز منك أي حاجة دلوقتي أنا بس حبيت تكوني عارفة اللي جوايا.

يمكن مش عارف الأيام مخبية إيه ولا ربنا كاتب لنا إيه، بس اللي أعرفه إني بتمنالك كل الخير، وبدعيلك تكوني أسعد واحدة وتوصلي لكل أحلامك.

وفي يوم ميلادك، أتمنى من قلبي إن كل أيامك الجاية تكون أحلى، وإن الضحكة متفارقش وشك أبدًا.

وكل سنة وإنتِ طيبة يا جني أو ياجنجونتي.

وياريت متوريش الموقع دا لحد من صحابك.
`;

const spotifyLink =
    "https://open.spotify.com/embed/track/4CoY8ObNGh8Ses7kzGiTfm";

const SUPABASE_URL =
    "https://tyykouygbwwnqjeucwkz.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_to7wgEX5xqoHhl1V-0Fq6Q__6761fNH";

let supabaseClient = null;

if (window.supabase) {
    supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY, {
            auth: {
                persistSession: false,
                autoRefreshToken: false,
                detectSessionInUrl: false
            }
        }
    );
}


/* ======================================
   2. عناصر الصفحات
====================================== */

const screens = {
    quiz: document.getElementById("quizScreen"),
    intro: document.getElementById("introScreen"),
    welcome: document.getElementById("welcomeScreen"),
    party: document.getElementById("partyScreen"),
    care: document.getElementById("careScreen"),
    sky: document.getElementById("skyScreen"),
    lantern: document.getElementById("lanternScreen"),
    envelope: document.getElementById("envelopeScreen"),
    message: document.getElementById("messageScreen"),
    ending: document.getElementById("endingScreen")
};


/* ======================================
   3. ظهور العناصر
====================================== */

function prepareReveal(screen) {
    if (!screen) return;

    const elements = screen.querySelectorAll(".reveal-item");

    elements.forEach((element, index) => {
        const delay = Math.min(index * 0.13, 1.3);
        element.style.setProperty("--delay", `${delay}s`);
    });
}

prepareReveal(screens.intro);
prepareReveal(screens.quiz);


/* ======================================
   4. الانتقال بين الصفحات
====================================== */

let changingScreen = false;

function showScreen(name) {
    if (changingScreen) return;

    const nextScreen = screens[name];

    if (!nextScreen) return;

    const currentScreen = document.querySelector(".screen.active");

    if (currentScreen === nextScreen) return;

    changingScreen = true;

    if (currentScreen) {
        currentScreen.classList.add("leaving");

        setTimeout(() => {
            currentScreen.classList.remove("active", "leaving");
        }, 420);
    }

    prepareReveal(nextScreen);

    nextScreen.classList.remove("active");
    void nextScreen.offsetWidth;

    setTimeout(() => {
        nextScreen.classList.add("active");
        changingScreen = false;
    }, currentScreen ? 180 : 0);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ======================================
   5. بيانات الأسئلة
====================================== */

const attempts = {
    1: 0,
    2: 0,
    3: 0
};

const questionSolved = {
    1: false,
    2: false,
    3: false
};

const lockedQuestions = {
    1: false,
    2: false,
    3: false
};


/* ======================================
   6. شريط التقدم
====================================== */

const questionCounter =
    document.getElementById("questionCounter");

const progressPercent =
    document.getElementById("progressPercent");

const progressFill =
    document.getElementById("progressFill");

function updateProgress(number) {
    const percentages = {
        1: 33.33,
        2: 66.66,
        3: 100
    };

    questionCounter.textContent = `السؤال ${number} من 3`;

    progressPercent.textContent =
        `${Math.round(percentages[number])}%`;

    progressFill.style.width =
        `${percentages[number]}%`;
}


/* ======================================
   7. عرض السؤال
====================================== */

function showQuestion(number) {
    document.querySelectorAll(".question-step").forEach(step => {
        step.classList.remove("active");
    });

    const question =
        document.getElementById(`question${number}`);

    if (!question) return;

    void question.offsetWidth;

    question.classList.add("active");

    updateProgress(number);
}


/* ======================================
   8. تحويل الأرقام
====================================== */

function normalizeNumbers(value) {
    const arabicNumbers = "٠١٢٣٤٥٦٧٨٩";
    const persianNumbers = "۰۱۲۳۴۵۶۷۸۹";

    return value
        .replace(/[٠-٩]/g, digit => arabicNumbers.indexOf(digit))
        .replace(/[۰-۹]/g, digit => persianNumbers.indexOf(digit))
        .replace(/\s/g, "");
}


/* ======================================
   رسالة الإجابة بخلفية بلور
====================================== */

function showQuizModal(title, text, btnLabel, onClose) {
    const modal = document.getElementById("quizModal");
    const btn = document.getElementById("qmBtn");

    document.getElementById("qmTitle").textContent = title;
    document.getElementById("qmText").textContent = text || "";
    btn.textContent = btnLabel || "حاولي تاني";

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");

    const close = () => {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        btn.removeEventListener("click", close);
        modal.removeEventListener("click", backdrop);
        document.removeEventListener("keydown", esc);

        if (typeof onClose === "function") onClose();
    };

    const backdrop = event => {
        if (event.target === modal) close();
    };

    const esc = event => {
        if (event.key === "Escape") close();
    };

    btn.addEventListener("click", close);
    modal.addEventListener("click", backdrop);
    document.addEventListener("keydown", esc);

    setTimeout(() => btn.focus(), 60);
}


/* ======================================
   9. السؤال الأول: تاريخ الميلاد
====================================== */

const birthDay =
    document.getElementById("birthDay");

const birthMonth =
    document.getElementById("birthMonth");

const dateFeedback =
    document.getElementById("dateFeedback");

const dateButton =
    document.getElementById("dateButton");

[birthDay, birthMonth].forEach(input => {
    input.addEventListener("input", () => {
        input.value = normalizeNumbers(input.value)
            .replace(/\D/g, "")
            .slice(0, 2);
    });
});

birthDay.addEventListener("input", () => {
    if (birthDay.value.length === 2) {
        birthMonth.focus();
    }
});

dateButton.addEventListener("click", () => {
    if (lockedQuestions[1]) return;

    const day = normalizeNumbers(birthDay.value).padStart(2, "0");
    const month = normalizeNumbers(birthMonth.value).padStart(2, "0");

    if (!birthDay.value || !birthMonth.value) {
        dateFeedback.textContent = "اكتبي اليوم والشهر الأول ♡";
        dateFeedback.className = "feedback error";
        return;
    }

    attempts[1]++;

    if (day === "01" && month === "12") {
        questionSolved[1] = true;
        lockedQuestions[1] = true;

        dateFeedback.textContent = "إجابة صحيحة! ✦";
        dateFeedback.className = "feedback success";

        dateButton.disabled = true;

        setTimeout(() => {
            showQuestion(2);
        }, 1000);

    } else {
        dateFeedback.textContent = "";
        dateFeedback.className = "feedback";

        if (attempts[1] < 2) {
            showQuizModal("مش دي الإجابة", "جربي مرة كمان ♡", "حاولي تاني", () => {
                birthDay.focus();
            });
        } else {
            lockedQuestions[1] = true;
            dateButton.disabled = true;

            showQuizModal("خلصت المحاولتين!", "", "تمام");
        }
    }
});


/* ======================================
   10. السؤال الثاني والثالث
====================================== */

function handleOptionClick(button) {
    const number = Number(button.dataset.question);
    const answer = button.dataset.answer;

    if (lockedQuestions[number]) return;

    const questionElement =
        document.getElementById(`question${number}`);

    const options =
        questionElement.querySelectorAll(".option");

    const feedback =
        document.getElementById(`feedback${number}`);

    const nextButton =
        document.getElementById(`next${number}`);

    attempts[number]++;

    if (answer === "correct") {
        questionSolved[number] = true;
        lockedQuestions[number] = true;

        // لو الإجابة صح: نبيّن إيه الصح وإيه الغلط
        options.forEach(option => {
            option.disabled = true;

            const mark = option.querySelector(".option-mark");

            if (option.dataset.answer === "correct") {
                option.classList.add("correct");
                mark.textContent = "✓";
            } else {
                option.classList.add("wrong", "reveal");
                mark.textContent = "✕";
            }
        });

        feedback.textContent = "برافو! إجابة صحيحة ♡";
        feedback.className = "feedback success";

        nextButton.disabled = false;

    } else {
        button.classList.add("wrong");
        button.querySelector(".option-mark").textContent = "✕";
        button.disabled = true;

        const remaining = 2 - attempts[number];

        feedback.textContent = "";
        feedback.className = "feedback";

        // الإجابة الصح مبتظهرش خالص لو الإجابة غلط
        if (remaining > 0) {
            showQuizModal("مش دي الإجابة", "جربي مرة كمان ♡", "حاولي تاني", () => {
                if (lockedQuestions[number]) return;

                options.forEach(option => {
                    option.classList.remove("wrong", "correct");
                    option.querySelector(".option-mark").textContent = "";
                    option.disabled = false;
                });
            });

        } else {
            lockedQuestions[number] = true;

            options.forEach(option => {
                option.disabled = true;
            });

            showQuizModal("خلصت المحاولتين!", "", "تمام");
        }
    }
}

document.querySelectorAll(".option").forEach(button => {
    button.addEventListener("click", () => {
        handleOptionClick(button);
    });
});


/* ======================================
   11. الانتقال بين الأسئلة
====================================== */

document.getElementById("next2").addEventListener("click", () => {
    if (questionSolved[2]) {
        showQuestion(3);
    }
});

document.getElementById("next3").addEventListener("click", () => {
    if (questionSolved[3]) {
        showScreen("welcome");
    }
});


/* ======================================
   12. صفحة الترحيب
====================================== */



/* ======================================
   13. إعداد Spotify
====================================== */

const musicPagePlayer =
    document.getElementById("musicPagePlayer");

const miniPlayerFrame =
    document.getElementById("miniPlayerFrame");

if (musicPagePlayer) {
    musicPagePlayer.removeAttribute("loading");
    musicPagePlayer.src = spotifyLink;

    // ننقل المشغل مرة واحدة بس وهو لسه بيحمّل، وبعدها مبنحركوش أبدًا عشان الأغنية متقفلش
    miniPlayerFrame.appendChild(musicPagePlayer);
    musicPagePlayer.style.width = "100%";
    musicPagePlayer.style.display = "block";
    musicPagePlayer.setAttribute("height", "152");
}

/* مشغل الأغنية من ملف song.mp3 (لو الملف موجود بيشتغل بدل Spotify) */
(function localSong() {
    if (!miniPlayerFrame || !window.fetch) return;
    fetch("song.mp3", { method: "HEAD" }).then(function(res) {
        if (!res.ok) return;
        var audio = new Audio("song.mp3");
        audio.loop = true;
        audio.preload = "auto";
        audio.setAttribute("playsinline", "");
        var box = document.createElement("div");
        box.className = "song-player";
        box.innerHTML = '<div class="song-title">♫ الأغنية ♡</div>' +
            '<button type="button" class="song-btn" aria-label="تشغيل / إيقاف">▶</button>' +
            '<input type="range" class="song-seek" min="0" max="100" step="0.1" value="0" aria-label="التقدم">' +
            '<div class="song-time">0:00</div>';
        var btn = box.querySelector(".song-btn"),
            seek = box.querySelector(".song-seek"),
            time = box.querySelector(".song-time"),
            seeking = false;

        function fmt(t) {
            t = Math.floor(t || 0);
            return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
        }
        btn.addEventListener("click", function() {
            if (audio.paused) audio.play().catch(function() {});
            else audio.pause();
        });
        audio.addEventListener("play", function() { btn.textContent = "❚❚"; });
        audio.addEventListener("pause", function() { btn.textContent = "▶"; });
        audio.addEventListener("timeupdate", function() {
            time.textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
            if (!seeking && audio.duration) seek.value = audio.currentTime / audio.duration * 100;
        });
        seek.addEventListener("input", function() { seeking = true; });
        seek.addEventListener("change", function() {
            if (audio.duration) audio.currentTime = seek.value / 100 * audio.duration;
            seeking = false;
        });
        miniPlayerFrame.appendChild(box);
        if (musicPagePlayer) musicPagePlayer.remove();
    }).catch(function() {});
})();

let musicStaged = false;

function placeStage() {
    if (!musicStaged) return;
    const holder = document.getElementById("stageHolder");
    if (holder) {
        const r = holder.getBoundingClientRect();
        const mm = document.getElementById("miniMusic");
        mm.style.left = r.left + "px";
        mm.style.top = r.top + "px";
        mm.style.width = r.width + "px";
        mm.style.right = "auto";
        mm.style.bottom = "auto";
    }
    requestAnimationFrame(placeStage);
}

function stageMusicPlayer() {
    if (musicStaged) return;
    musicStaged = true;
    const mm = document.getElementById("miniMusic");
    mm.classList.add("stage");
    mm.classList.remove("hidden");
    placeStage();
}

function dockMusicPlayer() {
    musicStaged = false;
    const mm = document.getElementById("miniMusic");
    mm.classList.remove("stage");
    mm.classList.add("hidden");
    ["left", "top", "width", "right", "bottom"].forEach(p => { mm.style[p] = ""; });
    document.getElementById("showMiniMusic").classList.add("visible");
}


/* ======================================
   14. نقل مشغل Spotify
====================================== */



/* ======================================
   15. فتح الظرف
====================================== */

const envelopeButton =
    document.getElementById("envelopeButton");

const envelope =
    document.getElementById("envelope");

const tapHint =
    document.getElementById("tapHint");

let envelopeOpened = false;

envelopeButton.addEventListener("click", () => {
    if (envelopeOpened) return;

    envelopeOpened = true;

    envelope.classList.add("open");

    tapHint.textContent = "الرسالة ليكي وحدك ♡";

    setTimeout(() => {
        showScreen("message");
        startMessage();
    }, 1500);
});


/* ======================================
   16. عرض الرسالة
====================================== */

const miniMusic =
    document.getElementById("miniMusic");

function startMessage() {
    const messageBody =
        document.getElementById("messageBody");

    messageBody.textContent =
        letterMessage.trim();

}


/* ======================================
   17. إخفاء وإظهار المشغل
====================================== */

const closeMiniMusic =
    document.getElementById("closeMiniMusic");

const showMiniMusic =
    document.getElementById("showMiniMusic");

closeMiniMusic.addEventListener("click", () => {
    miniMusic.classList.add("hidden");
    showMiniMusic.classList.add("visible");
});

showMiniMusic.addEventListener("click", () => {
    miniMusic.classList.remove("hidden");
    showMiniMusic.classList.remove("visible");
});


/* ======================================
   18. سحب المشغل بالماوس واللمس
====================================== */

(function makePlayerDraggable() {
    const player =
        document.getElementById("miniMusic");

    const header =
        player.querySelector(".mini-music-header");

    let dragging = false;

    let startX = 0;
    let startY = 0;

    let originalLeft = 0;
    let originalTop = 0;

    header.addEventListener("pointerdown", event => {
        if (event.target.closest("button")) return;

        dragging = true;

        const rect = player.getBoundingClientRect();

        startX = event.clientX;
        startY = event.clientY;

        originalLeft = rect.left;
        originalTop = rect.top;

        player.style.left = `${rect.left}px`;
        player.style.top = `${rect.top}px`;

        player.style.right = "auto";
        player.style.bottom = "auto";

        player.classList.add("dragging");

        header.setPointerCapture(event.pointerId);
    });

    header.addEventListener("pointermove", event => {
        if (!dragging) return;

        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        const maxLeft =
            window.innerWidth - player.offsetWidth;

        const maxTop =
            window.innerHeight - player.offsetHeight;

        const newLeft = Math.max(
            0,
            Math.min(maxLeft, originalLeft + dx)
        );

        const newTop = Math.max(
            0,
            Math.min(maxTop, originalTop + dy)
        );

        player.style.left = `${newLeft}px`;
        player.style.top = `${newTop}px`;
    });

    function stopDragging() {
        dragging = false;
        player.classList.remove("dragging");
    }

    header.addEventListener("pointerup", stopDragging);
    header.addEventListener("pointercancel", stopDragging);

    window.addEventListener("resize", () => {
        if (player.classList.contains("hidden")) return;

        const rect = player.getBoundingClientRect();

        const left = Math.max(
            0,
            Math.min(window.innerWidth - player.offsetWidth, rect.left)
        );

        const top = Math.max(
            0,
            Math.min(window.innerHeight - player.offsetHeight, rect.top)
        );

        player.style.left = `${left}px`;
        player.style.top = `${top}px`;
    });
})();


/* ======================================
   19. إرسال رد جني إلى Supabase
====================================== */

const jojoReply =
    document.getElementById("jojoReply");

const sendReply =
    document.getElementById("sendReply");

const replyFeedback =
    document.getElementById("replyFeedback");

sendReply.addEventListener("click", async() => {
    const reply = jojoReply.value.trim();

    if (!reply) {
        replyFeedback.textContent =
            "اكتبي ردك الأول ♡";

        replyFeedback.className =
            "reply-feedback error";

        return;
    }

    if (reply.length > 2000) {
        replyFeedback.textContent =
            "الرد طويل جدًا.";

        replyFeedback.className =
            "reply-feedback error";

        return;
    }

    if (!supabaseClient) {
        replyFeedback.textContent =
            "حصلت مشكلة في الاتصال، جربي تاني.";

        replyFeedback.className =
            "reply-feedback error";

        return;
    }

    sendReply.disabled = true;
    sendReply.textContent = "جاري إرسال ردك...";

    try {
        const { error } = await supabaseClient
            .from("jojo_replies")
            .insert({ reply });

        if (error) {
            throw error;
        }

        replyFeedback.textContent =
            "وصل ردك بنجاح، شكرًا ليكي ♡";

        replyFeedback.className =
            "reply-feedback success";

        jojoReply.value = "";
        jojoReply.disabled = true;

        sendReply.textContent = "تم إرسال الرد ♡";

    } catch (error) {
        console.error("Reply error:", error);

        replyFeedback.textContent =
            "مقدرتش أبعت الرد دلوقتي. حاولي مرة تانية.";

        replyFeedback.className =
            "reply-feedback error";

        sendReply.disabled = false;
        sendReply.textContent = "إرسال الرد ♡";
    }
});


/* ======================================
   20. نهاية الرسالة
====================================== */

document.getElementById("readButton").addEventListener("click", () => {
    showScreen("sky");
});


/* ======================================
   21. البتلات
====================================== */

function createPetals(count) {
    const container =
        document.getElementById("petals");

    const symbols = ["✿", "❀", "♡", "✧"];

    for (let i = 0; i < count; i++) {
        const petal = document.createElement("span");

        petal.className = "petal";

        petal.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.left = `${Math.random() * 100}%`;

        petal.style.fontSize =
            `${12 + Math.random() * 14}px`;

        petal.style.animationDuration =
            `${6 + Math.random() * 8}s`;

        petal.style.animationDelay =
            `${Math.random() * 3}s`;

        container.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 16000);
    }
}


/* ======================================
   22. بتلات الخلفية
====================================== */

setInterval(() => {
    const container =
        document.getElementById("petals");

    const petal = document.createElement("span");

    const symbols = ["✿", "❀", "♡", "✧"];

    petal.className = "petal";

    petal.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    petal.style.left = `${Math.random() * 100}%`;

    petal.style.fontSize =
        `${10 + Math.random() * 9}px`;

    petal.style.animationDuration =
        `${9 + Math.random() * 6}s`;

    container.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 16000);

}, 2200);



/* =====================================================
   الاحتفال الكامل — بيبدأ بعد ما تخلص الأسئلة
===================================================== */
(function() {
    var COLORS = ["#bd8493", "#c7a16c", "#713b50", "#f5c6d0", "#e8b4a0", "#9fb8a5", "#fff2c9", "#e86f8f"];
    var NS = "http://www.w3.org/2000/svg";
    var $ = function(id) { return document.getElementById(id); };
    var rnd = function(a, b) { return a + Math.random() * (b - a); };
    var pick = function() { return COLORS[Math.floor(Math.random() * COLORS.length)]; };
    var partyOn = false;

    /* ---------- Canvas ---------- */
    var cv = document.createElement("canvas");
    cv.id = "confetti";
    cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d");
    var cvB = document.createElement("canvas");
    cvB.id = "confettiBack";
    cvB.setAttribute("aria-hidden", "true");
    document.body.appendChild(cvB);
    var ctxB = cvB.getContext("2d"),
        backMode = false;
    var W = 0,
        H = 0,
        bits = [],
        running = false;

    function fit() {
        W = cv.width = cvB.width = innerWidth;
        H = cv.height = cvB.height = innerHeight;
    }

    function inBack(fn) { backMode = true; try { fn(); } finally { backMode = false; } }
    fit();
    addEventListener("resize", fit);

    function add(p) {
        if (backMode) p.back = true;
        bits.push(p);
        if (!running) {
            running = true;
            requestAnimationFrame(tick);
        }
    }

    function burst(x, y, n) {
        for (var k = 0; k < (n || 80); k++) {
            var a = rnd(0, 6.283),
                sp = rnd(4, 12);
            add({ t: "c", x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 5, w: rnd(6, 13), h: rnd(4, 9), r: rnd(0, 6), vr: rnd(-.18, .18), c: pick(), g: .22, d: .985, life: 0, max: 420 });
        }
    }

    function ribbon(x, y, vx, vy, g) {
        add({ t: "r", x: x, y: y, vx: vx, vy: vy, len: rnd(30, 70), ph: rnd(0, 6), vph: rnd(.08, .16), amp: rnd(5, 11), lw: rnd(3, 5.5), c: pick(), g: g || .07, d: .975, life: 0, max: backMode ? 700 : 300 });
    }

    function streamers(n) { for (var k = 0; k < n; k++) ribbon(rnd(0, W), rnd(-H * .5, -20), rnd(-1, 1), rnd(1, 3), .05); }

    function cannon(side, n) {
        var x = side === "l" ? 0 : W,
            dir = side === "l" ? 1 : -1;
        for (var k = 0; k < (n || 70); k++) {
            var a = -Math.PI / 2 + dir * rnd(.15, .85),
                sp = rnd(10, 22);
            if (k % 3 === 0) ribbon(x, H, Math.cos(a) * sp * .8, Math.sin(a) * sp * .8, .16);
            else add({ t: "c", x: x, y: H, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, w: rnd(6, 12), h: rnd(4, 8), r: rnd(0, 6), vr: rnd(-.2, .2), c: pick(), g: .25, d: .985, life: 0, max: 420 });
        }
    }

    function firework(x, y) {
        var col = pick(),
            n = 46;
        for (var k = 0; k < n; k++) {
            var a = k / n * 6.283,
                sp = rnd(3, 7.5);
            add({ t: "s", x: x, y: y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: k % 4 === 0 ? "#fff2c9" : col, g: .09, d: .965, life: 0, max: 75 });
        }
    }

    function fireworks(count, gap) {
        for (var k = 0; k < count; k++) setTimeout(function() { firework(rnd(.12, .88) * innerWidth, rnd(.12, .5) * innerHeight); }, k * gap);
    }

    function tick() {
        ctx.clearRect(0, 0, W, H);
        ctxB.clearRect(0, 0, W, H);
        bits = bits.filter(function(p) { return p.y < H + 80 && p.life < p.max; });
        for (var k = 0; k < bits.length; k++) {
            var p = bits[k],
                c = p.back ? ctxB : ctx;
            p.life++;
            p.vy += p.g;
            p.vx *= p.d;
            if (p.t === "r") {
                p.vy = Math.min(p.vy, 4.2);
                p.ph += p.vph;
            }
            if (p.t === "s") {
                p.px = p.x;
                p.py = p.y;
            }
            p.x += p.vx;
            p.y += p.vy;
            c.save();
            c.globalAlpha = Math.max(0, 1 - p.life / p.max);
            if (p.t === "c") {
                p.r += p.vr;
                c.translate(p.x, p.y);
                c.rotate(p.r);
                c.fillStyle = p.c;
                c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            } else if (p.t === "r") {
                c.strokeStyle = p.c;
                c.lineWidth = p.lw;
                c.lineCap = "round";
                c.beginPath();
                for (var j = 0; j <= p.len; j += 6) {
                    var px = p.x + Math.sin(p.ph + j * .13) * p.amp,
                        py = p.y - j;
                    if (j === 0) c.moveTo(px, py);
                    else c.lineTo(px, py);
                }
                c.stroke();
            } else {
                c.globalCompositeOperation = "lighter";
                c.strokeStyle = p.c;
                c.lineWidth = 2.2;
                c.lineCap = "round";
                c.beginPath();
                c.moveTo(p.px, p.py);
                c.lineTo(p.x, p.y);
                c.stroke();
            }
            c.restore();
        }
        if (bits.length) requestAnimationFrame(tick);
        else {
            running = false;
            ctx.clearRect(0, 0, W, H);
            ctxB.clearRect(0, 0, W, H);
        }
    }

    function fromEl(el, n) {
        var r = el.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, n);
    }

    function hearts(x, y, n) {
        for (var k = 0; k < n; k++)(function(k) {
            setTimeout(function() {
                var h = document.createElement("span");
                h.className = "flyheart";
                h.textContent = ["♡", "♥", "✿", "✦"][k % 4];
                h.style.cssText = "left:" + (x + rnd(-30, 30)) + "px;top:" + y + "px;font-size:" + rnd(14, 30) + "px;--d:" + rnd(2.5, 4.5) + "s;--x:" + rnd(-120, 120) + "px;--r:" + rnd(-40, 40) + "deg";
                document.body.appendChild(h);
                setTimeout(function() { h.remove(); }, 4600);
            }, k * 90);
        })(k);
    }

    function flash() {
        var f = document.createElement("div");
        f.className = "flashfx";
        document.body.appendChild(f);
        setTimeout(function() { f.remove(); }, 1000);
    }

    function partyBanner() {
        var wrap = document.createElement("div");
        wrap.className = "party-banner";
        wrap.setAttribute("aria-hidden", "true");
        var letters = "HAPPY BIRTHDAY".split("").map(function(c, n) {
            return c === " " ? '<span class="pb-l" style="width:.4em"></span>' : '<span class="pb-l" style="animation-delay:' + (.3 + n * .07) + 's">' + c + "</span>";
        }).join("");
        wrap.innerHTML = '<div class="pb-emoji">🎉🎂🎈</div><div class="pb-ribbon">' + letters + '</div><div class="pb-sub">يا جني ♡</div>';
        document.body.appendChild(wrap);
        setTimeout(function() { wrap.remove(); }, 4800);
    }

    /* ---------- الزينة: بتتشغّل مرة واحدة بعد العد التنازلي ---------- */
    function startParty() {
        if (partyOn) return;
        partyOn = true;
        document.body.classList.add("party-on");
        document.querySelectorAll(".mote").forEach(function(m) { m.remove(); });

        var rays = document.createElement("div");
        rays.className = "rays";
        rays.setAttribute("aria-hidden", "true");
        document.body.prepend(rays);

        var bunting = document.createElement("div");
        bunting.className = "bunting";
        bunting.setAttribute("aria-hidden", "true");
        var flags = "";
        for (var i = 0; i < 16; i++) {
            var fx = 20 + i * 62,
                fy = 10 + Math.sin(i / 15 * Math.PI) * 26;
            flags += '<polygon class="flag" style="animation-delay:' + ((i % 5) * .3) + 's" points="' + (fx - 20) + "," + fy + " " + (fx + 20) + "," + fy + " " + fx + "," + (fy + 36) + '" fill="' + COLORS[i % 5] + '" opacity=".92"/>';
        }
        bunting.innerHTML = '<svg viewBox="0 0 1000 80" preserveAspectRatio="none"><path d="M0,10 Q500,64 1000,10" fill="none" stroke="#713b50" stroke-width="1.5" opacity=".5"/>' + flags + "</svg>";
        document.body.prepend(bunting);

        for (i = 0; i < 18; i++) {
            var b = document.createElement("span");
            b.className = "balloon";
            b.style.cssText = "left:" + (2 + i * 5.4) + "%;--c:" + COLORS[i % 6] + ";--d:" + rnd(14, 24) + "s;--w:" + (-rnd(0, 18)) + "s;--x:" + rnd(-30, 30) + "px";
            document.body.appendChild(b);
        }
        for (i = 0; i < 30; i++) {
            var s = document.createElement("span");
            s.className = "star";
            s.textContent = i % 3 ? "✦" : "✧";
            s.style.cssText = "left:" + rnd(0, 98) + "%;top:" + rnd(8, 95) + "%;font-size:" + rnd(10, 22) + "px;--t:" + rnd(2, 5) + "s;--w:" + (-rnd(0, 5)) + "s";
            document.body.appendChild(s);
        }
        ["🎁", "🎂", "🎈", "🎉", "🧁", "🕯️", "💝", "🎀"].forEach(function(e, n) {
            var p = document.createElement("span");
            p.className = "party-icon";
            p.textContent = e;
            p.style.cssText = "left:" + ((n * 13 + 4) % 92) + "%;top:" + rnd(14, 82) + "%;font-size:" + rnd(22, 36) + "px;--d:" + rnd(6, 11) + "s;--w:" + (-rnd(0, 6)) + "s;--x:" + rnd(-40, 40) + "px;--y:" + rnd(-50, 50) + "px";
            document.body.appendChild(p);
        });

        setInterval(function() {
            if (document.body.classList.contains("sky-on")) return;
            backMode = true;
            streamers(3);
            for (var k = 0; k < 6; k++) add({ t: "c", x: rnd(0, W), y: -10, vx: rnd(-1, 1), vy: rnd(1, 3), w: rnd(6, 11), h: rnd(4, 8), r: rnd(0, 6), vr: rnd(-.15, .15), c: pick(), g: .03, d: .99, life: 0, max: 600 });
            backMode = false;
        }, 1600);
        setInterval(function() { if (!document.body.classList.contains("sky-on")) firework(rnd(.1, .9) * innerWidth, rnd(.1, .45) * innerHeight); }, 5000);
        setInterval(function() { if (!document.body.classList.contains("sky-on")) hearts(rnd(.1, .9) * innerWidth, innerHeight - 10, 4); }, 3000);

        // ميلان 3D + لمعة + فرقعة عند الضغط
        var last = 0;
        addEventListener("pointermove", function(e) {
            if (e.pointerType !== "touch") {
                var card = document.querySelector(".screen.active .content-card");
                if (card) card.style.transform = "perspective(900px) rotateY(" + ((e.clientX / innerWidth - .5) * 7) + "deg) rotateX(" + (-(e.clientY / innerHeight - .5) * 7) + "deg)";
            }
            if (e.timeStamp - last < 70) return;
            last = e.timeStamp;
            var sp = document.createElement("span");
            sp.className = "spark";
            sp.textContent = ["✦", "✧", "♡"][Math.floor(Math.random() * 3)];
            sp.style.cssText = "left:" + e.clientX + "px;top:" + e.clientY + "px;font-size:" + rnd(9, 18) + "px;--dx:" + rnd(-20, 20) + "px;--dy:" + rnd(20, 50) + "px";
            document.body.appendChild(sp);
            setTimeout(function() { sp.remove(); }, 900);
        }, { passive: true });
        document.addEventListener("click", function(e) {
            var t = e.target;
            if (t.closest && t.closest("textarea,input,iframe,#skyScreen")) return;
            burst(e.clientX, e.clientY, 16);
        });
    }

    /* ---------- الكيكة ---------- */
    function cakeSVG() {
        var svg = document.createElementNS(NS, "svg");
        svg.setAttribute("viewBox", "0 0 150 130");
        svg.setAttribute("class", "cake");
        svg.setAttribute("aria-hidden", "true");
        svg.innerHTML = '<ellipse cx="75" cy="122" rx="62" ry="6" fill="#713b50" opacity=".15"/><rect x="18" y="78" width="114" height="42" rx="10" fill="#bd8493"/><path d="M18 92 q9 12 19 0 t19 0 t19 0 t19 0 t19 0 t19 0 v-14 h-114z" fill="#fffaf6"/><rect x="34" y="50" width="82" height="32" rx="9" fill="#c7a16c"/><path d="M34 62 q8 10 16 0 t16 0 t16 0 t16 0 t18 0 v-12 h-82z" fill="#fffaf6"/><g fill="#f5e4e8"><rect x="56" y="30" width="7" height="22" rx="2"/><rect x="71.5" y="30" width="7" height="22" rx="2"/><rect x="87" y="30" width="7" height="22" rx="2"/></g><ellipse class="glow" cx="75" cy="22" rx="30" ry="14" fill="#ffd98a"/><g fill="#ffb84d"><path class="flame" d="M59.5 29 q-5-8 0-15 q5 7 0 15z"/><path class="flame" d="M75 29 q-5-8 0-15 q5 7 0 15z"/><path class="flame" d="M90.5 29 q-5-8 0-15 q5 7 0 15z"/></g><path class="smoke" d="M59.5 28 q-5-8 0-14 q5-6 0-12"/><path class="smoke" d="M75 28 q-5-8 0-14 q5-6 0-12"/><path class="smoke" d="M90.5 28 q-5-8 0-14 q5-6 0-12"/><circle cx="40" cy="106" r="3" fill="#fffaf6"/><circle cx="75" cy="108" r="3" fill="#fffaf6"/><circle cx="110" cy="106" r="3" fill="#fffaf6"/>';
        return svg;
    }

    /* ---------- صفحة التهنئة ---------- */
    var partyScreen = $("partyScreen");
    var blown = false;
    if (partyScreen) {
        var bt = $("balloonTitle");
        if (bt)["HAPPY", "BIRTHDAY"].forEach(function(w, r) {
            var row = document.createElement("div");
            row.className = "bl-row";
            w.split("").forEach(function(ch, i) {
                var b = document.createElement("span");
                b.className = "bl";
                b.textContent = ch;
                b.style.cssText = "--c:" + COLORS[(i + r * 3) % 6] + ";--i:" + (i + r * 5);
                row.appendChild(b);
            });
            bt.appendChild(row);
        });
        var stage = $("cakeStage");
        if (stage) stage.appendChild(cakeSVG());

        var blow = function() {
            if (blown) return;
            blown = true;
            var cake = document.querySelector("#cakeStage .cake");
            if (cake) cake.classList.add("out");
            flash();
            $("blowButton").classList.add("hidden");
            $("partyWish").classList.add("hidden");
            if (cake) fromEl(cake, 140);
            cannon("l", 160);
            cannon("r", 160);
            streamers(70);
            fireworks(10, 350);
            hearts(innerWidth / 2, innerHeight * .8, 30);
            setTimeout(function() { $("partyGreeting").classList.remove("hidden"); }, 900);
            setTimeout(function() { $("partyContinue").classList.remove("hidden"); }, 3800);
        };
        $("blowButton").addEventListener("click", blow);
        if (stage) stage.addEventListener("click", blow);
        $("partyContinue").addEventListener("click", function() { showScreen("envelope"); });
    }

    var careNext = $("careNext");
    if (careNext) careNext.addEventListener("click", runCountdown);

    /* ---------- كمّلي: عد تنازلي + ستارة ---------- */
    var countdownStarted = false;

    function runCountdown() {
        if (countdownStarted) return;
        countdownStarted = true;
        if (typeof dockMusicPlayer === "function") dockMusicPlayer();
        var env = $("partyScreen");
        if (env) env.classList.add("hold");
        showScreen("party");

        var ov = document.createElement("div");
        ov.className = "cd";
        ov.innerHTML = '<div class="cd-half cd-l"></div><div class="cd-half cd-r"></div><div class="cd-dust"></div><div class="cd-num"></div>';
        document.body.appendChild(ov);
        var num = ov.querySelector(".cd-num");
        var steps = ["3", "2", "1", "🎉"],
            gap = 850,
            start = 700;
        steps.forEach(function(s, i) {
            setTimeout(function() {
                num.textContent = s;
                num.classList.remove("pop");
                void num.offsetWidth;
                num.classList.add("pop");
            }, start + i * gap);
        });
        var openAt = start + steps.length * gap;
        setTimeout(function() {
            ov.classList.add("open");
            startParty();
            if (env) env.classList.remove("hold");
            flash();
            cannon("l", 90);
            cannon("r", 90);
            streamers(24);
            fireworks(6, 450);
        }, openAt);
        setTimeout(function() { ov.remove(); }, openAt + 1200);
    }
    var finStart = $("finStart");
    if (finStart) finStart.addEventListener("click", function() {
        if (typeof dockMusicPlayer === "function") dockMusicPlayer();
        showScreen("care");
    });
    onActive("welcomeScreen", function() { if (typeof stageMusicPlayer === "function") stageMusicPlayer(); });

    /* ---------- صفحة البداية + غبار دهبي هادي ---------- */
    for (var q = 0; q < 26; q++) {
        var m = document.createElement("span");
        m.className = "mote";
        m.style.cssText = "left:" + rnd(0, 100) + "%;width:" + rnd(2, 5) + "px;height:" + rnd(2, 5) + "px;--d:" + rnd(9, 18) + "s;--w:" + (-rnd(0, 14)) + "s;--x:" + rnd(-40, 40) + "px";
        document.body.appendChild(m);
    }
    var introStart = $("introStart");
    if (introStart) introStart.addEventListener("click", function() { showScreen("quiz"); });

    /* ---------- Happy Birthday بحروف ملونة في شاشة الظرف ---------- */
    var hb = document.querySelector("#envelopeScreen .main-title");
    if (hb) {
        hb.classList.add("wave");
        hb.innerHTML = hb.textContent.trim().split("").map(function(c, n) {
            return c === " " ? " " : '<span style="color:' + COLORS[n % COLORS.length] + ";animation-delay:" + (n * .09) + 's">' + c + "</span>";
        }).join("");
    }

    /* ---------- الرسالة فقرة فقرة ---------- */
    var body = $("messageBody");
    if (body) {
        var busy = false;
        new MutationObserver(function() {
            if (busy || !body.textContent.trim() || body.querySelector(".msg-p")) return;
            busy = true;
            var parts = body.textContent.trim().split(/\n\s*\n/);
            body.replaceChildren.apply(body, parts.map(function(t, n) {
                var p = document.createElement("span");
                p.className = "msg-p";
                p.textContent = t.trim();
                p.style.animationDelay = (1.2 + n * .9) + "s";
                return p;
            }));
            busy = false;
        }).observe(body, { childList: true, characterData: true, subtree: true });
    }

    /* ---------- ربط الأحداث ---------- */
    function onActive(id, fn) {
        var el = $(id);
        if (!el) return;
        new MutationObserver(function() { if (el.classList.contains("active")) setTimeout(fn, 350); })
            .observe(el, { attributes: true, attributeFilter: ["class"] });
    }
    onActive("messageScreen", function() {
        partyBanner();
        cannon("l", 110);
        cannon("r", 110);
        streamers(36);
        fireworks(6, 600);
        [.2, .5, .8].forEach(function(f, n) { setTimeout(function() { hearts(innerWidth * f, innerHeight * .9, 8); }, n * 700); });
    });
    onActive("endingScreen", function() {
        var n = 0;
        var t = setInterval(function() {
            inBack(function() { streamers(14); });
            cannon(n % 2 ? "l" : "r", 40);
            fireworks(3, 300);
            if (++n > 7) clearInterval(t);
        }, 1800);
    });
    var envBtn = $("envelopeButton");
    if (envBtn) envBtn.addEventListener("click", function() {
        fromEl(envBtn, 90);
        var r = envBtn.getBoundingClientRect();
        hearts(r.left + r.width / 2, r.top + r.height / 2, 22);
        setTimeout(function() {
            cannon("l", 50);
            cannon("r", 50);
        }, 700);
    });

    // ريبل على الأزرار (بعد بدء الاحتفال)
    document.addEventListener("click", function(e) {
        if (!partyOn) return;
        var bt = e.target.closest ? e.target.closest(".primary-button,.reply-submit") : null;
        if (!bt) return;
        var r = bt.getBoundingClientRect(),
            d = Math.max(r.width, r.height) / 2;
        var rp = document.createElement("span");
        rp.className = "ripple";
        rp.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
        bt.appendChild(rp);
        setTimeout(function() { rp.remove(); }, 650);
    });

    /* =====================================================
       سما + فانوس الأمنيات
    ===================================================== */
    function nightCheck() {
        var on = false;
        ["skyScreen", "lanternScreen"].forEach(function(id) { var e = $(id); if (e && e.classList.contains("active")) on = true; });
        document.body.classList.toggle("sky-on", on);
    }






    /* ---------- صفحة السما: قلب بالنجوم ثم "بحبك يا جني" بالنجوم ---------- */
    (function sky() {
        var screen = $("skyScreen"),
            cvs = $("skyCanvas");
        if (!screen || !cvs) return;
        var c = cvs.getContext("2d"),
            w = 0,
            h = 0,
            dpr = Math.min(window.devicePixelRatio || 1, 2);
        var N = 16,
            bg = [],
            unit = [],
            guide = [],
            pts = [],
            links = [],
            flares = [],
            shoots = [];
        var idx = 0,
            done = false,
            doneAt = 0,
            running = false,
            mx = .5,
            my = .5,
            sc = 1,
            cy0 = 0;
        var phase = 1,
            p2At = 0,
            tp = [],
            nb = [],
            litN = 0,
            textDone = false,
            building = false;
        var hint = $("skyHint"),
            dots = $("skyDots");

        var dense = [],
            len = [0];
        for (var a = 0; a <= 400; a++) {
            var t = Math.PI + a / 400 * 2 * Math.PI;
            dense.push({ x: 16 * Math.pow(Math.sin(t), 3), y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) });
            if (a) len.push(len[a - 1] + Math.hypot(dense[a].x - dense[a - 1].x, dense[a].y - dense[a - 1].y));
        }
        for (var n = 0; n < N; n++) {
            var target = len[400] * n / N,
                q = 0;
            while (q < 400 && len[q] < target) q++;
            unit.push(dense[q]);
        }
        if (dots)
            for (n = 0; n < N; n++) dots.appendChild(document.createElement("span"));

        function layout() {
            var r = cvs.getBoundingClientRect();
            if (!r.width || !r.height) return;
            w = r.width;
            h = r.height;
            cvs.width = w * dpr;
            cvs.height = h * dpr;
            c.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!bg.length)
                for (var i = 0; i < 170; i++) bg.push({ x: Math.random(), y: Math.random(), r: rnd(.3, 1.3), p: rnd(0, 6), s: rnd(.6, 2), z: rnd(.2, 1) });
            sc = Math.min(w * .7 / 32, h * .36 / 29);
            var cx = w / 2;
            cy0 = h * .47;
            for (i = 0; i < N; i++) {
                pts[i] = pts[i] || {};
                pts[i].x = cx + unit[i].x * sc;
                pts[i].y = cy0 - (unit[i].y + 2.5) * sc;
            }
            guide = dense.map(function(p) { return { x: cx + p.x * sc, y: cy0 - (p.y + 2.5) * sc }; });
            if (phase >= 2 && !building) buildText();
        }

        function sparkle(x, y, r, rot) {
            c.beginPath();
            c.moveTo(x + Math.cos(rot) * r, y + Math.sin(rot) * r);
            for (var k = 0; k < 4; k++) {
                var a1 = rot + k * Math.PI / 2 + Math.PI / 4,
                    a2 = rot + (k + 1) * Math.PI / 2;
                c.quadraticCurveTo(x + Math.cos(a1) * r * .2, y + Math.sin(a1) * r * .2, x + Math.cos(a2) * r, y + Math.sin(a2) * r);
            }
            c.closePath();
            c.fill();
        }

        function star(x, y, r, rot, fill, glow, blur) {
            c.shadowColor = glow;
            c.shadowBlur = blur;
            c.fillStyle = fill;
            sparkle(x, y, r, rot);
            sparkle(x, y, r * .62, rot + Math.PI / 4);
            c.shadowBlur = 0;
            c.fillStyle = "#fff";
            c.beginPath();
            c.arc(x, y, r * .16, 0, 6.283);
            c.fill();
        }

        // نقط النجوم اللي بتكتب "بحبك يا جني"
        function buildText() {
            building = true;
            var go = function() {
                var off = document.createElement("canvas");
                off.width = Math.round(w);
                off.height = Math.round(h);
                var o = off.getContext("2d");
                o.textAlign = "center";
                o.textBaseline = "middle";
                o.direction = "rtl";
                o.fillStyle = "#000";
                o.font = "800 100px Cairo, sans-serif";
                var m1 = o.measureText("بحبك").width / 100,
                    m2 = o.measureText("يا جني").width / 100;
                var f1 = Math.min(w * .84 / m1, h * .2),
                    f2 = Math.min(w * .7 / m2, f1 * .78);
                o.font = "800 " + f1 + "px Cairo, sans-serif";
                o.fillText("بحبك", w / 2, cy0 - f1 * .5);
                o.font = "800 " + f2 + "px Cairo, sans-serif";
                o.fillText("يا جني", w / 2, cy0 + f2 * .8);
                var step = Math.max(6, Math.round(f1 / 15));
                var img = o.getImageData(0, 0, off.width, off.height).data,
                    old = tp;
                tp = [];
                for (var y = 0; y < off.height; y += step)
                    for (var x = 0; x < off.width; x += step) {
                        if (img[(y * off.width + x) * 4 + 3] > 120) tp.push({ x: x, y: y, lit: 0, ph: rnd(0, 6) });
                    }
                old.forEach(function(p, i) { if (tp[i]) tp[i].lit = p.lit; });
                nb = tp.map(function() { return []; });
                var lim = step * 1.6;
                for (var i = 0; i < tp.length; i++)
                    for (var j = i + 1; j < tp.length; j++) {
                        if (Math.abs(tp[i].x - tp[j].x) <= lim && Math.abs(tp[i].y - tp[j].y) <= lim) { nb[i].push(j); }
                    }
            };
            if (document.fonts && document.fonts.load) document.fonts.load("800 60px Cairo", "بحبك يا جني").then(go, go);
            else go();
        }

        function drawHeart(now, ha) {
            c.globalAlpha = ha;
            if (guide.length) {
                c.setLineDash([2, 9]);
                c.lineWidth = 1.6;
                c.lineCap = "round";
                c.strokeStyle = "rgba(243,217,164," + (done ? .5 : .22) + ")";
                c.beginPath();
                guide.forEach(function(p, j) {
                    if (j) c.lineTo(p.x, p.y);
                    else c.moveTo(p.x, p.y);
                });
                c.stroke();
                c.setLineDash([]);
            }
            if (done) {
                var k = Math.min(1, (now - doneAt) / 1600);
                c.beginPath();
                guide.forEach(function(p, j) {
                    if (j) c.lineTo(p.x, p.y);
                    else c.moveTo(p.x, p.y);
                });
                c.closePath();
                c.fillStyle = "rgba(243,217,164," + (.14 * k + .05 * Math.sin(now * .004) * k) + ")";
                c.shadowColor = "#f3d9a4";
                c.shadowBlur = 50 * k;
                c.fill();
                c.shadowBlur = 0;
            }
            c.lineCap = "round";
            c.lineWidth = 2.6;
            c.strokeStyle = "#f3d9a4";
            c.shadowColor = "#f3d9a4";
            c.shadowBlur = 16;
            links.forEach(function(L) {
                L.p = Math.min(1, L.p + .05);
                c.beginPath();
                c.moveTo(L.a.x, L.a.y);
                c.lineTo(L.a.x + (L.b.x - L.a.x) * L.p, L.a.y + (L.b.y - L.a.y) * L.p);
                c.stroke();
            });
            c.shadowBlur = 0;
            for (var i = 0; i < pts.length; i++) {
                var lit = done || i < idx,
                    p = pts[i],
                    tw = Math.sin(now * .004 + i);
                if (lit) star(p.x, p.y, 15 + (done ? 2 * Math.sin(now * .005 + i) : 0), now * .0004, "#fff3d0", "#f3d9a4", 26);
                else if (i === idx) {
                    var pulse = .5 + .5 * Math.sin(now * .006);
                    star(p.x, p.y, 14 + 3 * pulse, now * .001, "#ffe9b0", "#f3d9a4", 30);
                    c.strokeStyle = "rgba(243,217,164," + (.35 + .5 * pulse) + ")";
                    c.lineWidth = 1.8;
                    c.beginPath();
                    c.arc(p.x, p.y, 24 + 8 * pulse, 0, 6.283);
                    c.stroke();
                    if (idx === 0) {
                        c.fillStyle = "#f3d9a4";
                        c.font = "700 13px Cairo, sans-serif";
                        c.textAlign = "center";
                        c.fillText("ابدأي من هنا", p.x, p.y + 52);
                    }
                } else star(p.x, p.y, 10 + tw, now * .0006, "#d9cffa", "#9d8fd0", 14);
            }
            c.globalAlpha = 1;
        }

        function drawText(now) {
            var k = Math.min(1, (now - p2At - 700) / 900),
                i, j, p;
            if (k <= 0) return;
            // خطوط بين النجوم المنوّرة
            c.globalAlpha = k;
            c.lineWidth = 1.1;
            c.strokeStyle = "rgba(243,217,164,.5)";
            c.beginPath();
            for (i = 0; i < tp.length; i++) {
                p = tp[i];
                if (!p.lit || now < p.lit) continue;
                for (j = 0; j < nb[i].length; j++) {
                    var o2 = tp[nb[i][j]];
                    if (o2.lit && now >= o2.lit) {
                        c.moveTo(p.x, p.y);
                        c.lineTo(o2.x, o2.y);
                    }
                }
            }
            c.stroke();
            for (i = 0; i < tp.length; i++) {
                p = tp[i];
                if (p.lit && now >= p.lit) {
                    var age = Math.min(1, (now - p.lit) / 500);
                    c.globalAlpha = k;
                    c.shadowColor = "#f3d9a4";
                    c.shadowBlur = 12;
                    c.fillStyle = "#fff3d0";
                    c.beginPath();
                    c.arc(p.x, p.y, 2.3 + 1.5 * age, 0, 6.283);
                    c.fill();
                    c.shadowBlur = 0;
                    if (i % 7 === 0) {
                        c.fillStyle = "#fff3d0";
                        sparkle(p.x, p.y, 7 + 2 * Math.sin(now * .005 + i), now * .0005);
                    }
                } else {
                    c.globalAlpha = k * (.4 + .3 * Math.sin(now * .004 + p.ph));
                    c.fillStyle = "#d9cffa";
                    c.beginPath();
                    c.arc(p.x, p.y, 1.8, 0, 6.283);
                    c.fill();
                }
            }
            c.globalAlpha = 1;
            c.shadowBlur = 0;
        }

        function frame(now) {
            if (!screen.classList.contains("active")) { running = false; return; }
            c.clearRect(0, 0, w, h);
            var i;
            for (i = 0; i < bg.length; i++) {
                var b = bg[i];
                c.globalAlpha = .25 + .6 * Math.abs(Math.sin(now * .001 * b.s + b.p));
                c.fillStyle = "#fff";
                c.beginPath();
                c.arc(b.x * w + (mx - .5) * b.z * 22, b.y * h + (my - .5) * b.z * 22, b.r, 0, 6.283);
                c.fill();
            }
            c.globalAlpha = 1;
            if (Math.random() < (textDone ? .1 : .008)) shoots.push({ x: rnd(.3, 1.1) * w, y: rnd(0, .45) * h, vx: -rnd(7, 11), vy: rnd(3, 5), life: 0 });
            shoots = shoots.filter(function(s) { return s.life < 55; });
            shoots.forEach(function(s) {
                s.life++;
                s.x += s.vx;
                s.y += s.vy;
                c.strokeStyle = "rgba(255,244,214," + (1 - s.life / 55) + ")";
                c.lineWidth = 2;
                c.lineCap = "round";
                c.beginPath();
                c.moveTo(s.x, s.y);
                c.lineTo(s.x - s.vx * 6, s.y - s.vy * 6);
                c.stroke();
            });
            var ha = phase >= 2 ? Math.max(0, 1 - (now - p2At) / 1000) : 1;
            if (ha > 0) drawHeart(now, ha);
            if (phase >= 2) drawText(now);
            flares = flares.filter(function(f) { return f.r < 80; });
            flares.forEach(function(f) {
                f.r += 2.4;
                c.strokeStyle = "rgba(255,240,200," + (1 - f.r / 80) + ")";
                c.lineWidth = 2;
                c.beginPath();
                c.arc(f.x, f.y, f.r, 0, 6.283);
                c.stroke();
            });
            requestAnimationFrame(frame);
        }

        function setDots(k) { if (dots)[].forEach.call(dots.children, function(d, j) { d.classList.toggle("on", j < k); }); }

        function finishHeart() {
            done = true;
            doneAt = performance.now();
            fireworks(4, 400);
            burst(innerWidth / 2, innerHeight * .4, 60);
            if (hint) hint.textContent = "القلب اتكمل ✨ دلوقتي نوّري النجوم بصباعك... وشوفي هتكتب إيه";
            setTimeout(function() {
                setDots(0);
                phase = 2;
                p2At = performance.now();
                buildText();
            }, 2600);
        }

        function finishText() {
            textDone = true;
            var now = performance.now();
            tp.forEach(function(p) { if (!p.lit) p.lit = now + (w - p.x) / w * 1100; });
            setDots(N);
            if (hint) hint.classList.add("hidden");
            fireworks(8, 420);
            burst(innerWidth / 2, innerHeight * .4, 110);
            hearts(innerWidth / 2, innerHeight * .8, 26);
            $("skyMsg").classList.remove("hidden");
            setTimeout(function() { $("skyContinue").classList.remove("hidden"); }, 3500);
        }

        function light(x, y) {
            var now = performance.now(),
                added = 0;
            for (var i = 0; i < tp.length; i++) {
                var p = tp[i];
                if (!p.lit && Math.hypot(p.x - x, p.y - y) < 42) {
                    p.lit = now;
                    litN++;
                    added++;
                }
            }
            if (added) {
                if (Math.random() < .5) flares.push({ x: x, y: y, r: 40 });
                setDots(Math.floor(litN / tp.length / .88 * N));
                if (litN / tp.length >= .88) finishText();
            }
        }

        function onPointer(e) {
            var r = cvs.getBoundingClientRect(),
                x = e.clientX - r.left,
                y = e.clientY - r.top;
            if (phase === 1) {
                if (e.type !== "pointerdown" || done) return;
                var hit = -1,
                    best = 50;
                pts.forEach(function(p, i) {
                    var d = Math.hypot(p.x - x, p.y - y);
                    if (d < best) {
                        best = d;
                        hit = i;
                    }
                });
                if (hit === idx) {
                    if (idx > 0) links.push({ a: pts[idx - 1], b: pts[idx], p: 0 });
                    flares.push({ x: pts[idx].x, y: pts[idx].y, r: 0 });
                    idx++;
                    setDots(idx);
                    if (idx === N) {
                        links.push({ a: pts[N - 1], b: pts[0], p: 0 });
                        setTimeout(finishHeart, 900);
                    }
                } else if (hit > idx && hint) {
                    hint.textContent = "دوسي على النجمة المنوّرة اللي بتنبض ✨";
                }
            } else if (phase === 2 && !textDone && tp.length) light(x, y);
        }
        cvs.addEventListener("pointerdown", onPointer);
        cvs.addEventListener("pointermove", onPointer);
        screen.addEventListener("pointermove", function(e) {
            mx = e.clientX / innerWidth;
            my = e.clientY / innerHeight;
        }, { passive: true });
        addEventListener("resize", function() { if (screen.classList.contains("active")) layout(); });

        var cont = $("skyContinue");
        if (cont) cont.addEventListener("click", function() { showScreen("lantern"); });

        new MutationObserver(function() {
            nightCheck();
            if (screen.classList.contains("active")) {
                bits = [];
                layout();
                setTimeout(layout, 900);
                if (!running) {
                    running = true;
                    requestAnimationFrame(frame);
                }
            }
        }).observe(screen, { attributes: true, attributeFilter: ["class"] });
    })();

    /* ---------- صفحة فانوس الأمنيات (سينمائية بالكانفس) ---------- */
    (function lantern() {
        var screen = $("lanternScreen"),
            cvs = $("lanCanvas"),
            stageEl = $("lanStage");
        if (!screen || !cvs || !stageEl) return;
        var c = cvs.getContext("2d"),
            w = 0,
            h = 0,
            hz = 0,
            dpr = Math.min(window.devicePixelRatio || 1, 2);
        var L = [],
            S = [],
            F = [],
            shoots = [],
            running = false,
            released = false,
            last = 0;

        function layout() {
            var r = cvs.getBoundingClientRect();
            if (!r.width || !r.height) return;
            w = r.width;
            h = r.height;
            hz = h * .68;
            cvs.width = w * dpr;
            cvs.height = h * dpr;
            c.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!S.length) {
                var i;
                for (i = 0; i < 150; i++) S.push({ x: rnd(0, 1), y: rnd(0, .62), r: rnd(.4, 1.4), p: rnd(0, 6), s: rnd(.6, 2) });
                for (i = 0; i < 26; i++) F.push({ x: rnd(0, 1), y: rnd(.55, .98), p: rnd(0, 6), s: rnd(.3, 1) });
                var n = w < 600 ? 70 : 110;
                for (i = 0; i < n; i++) L.push(mk(true));
            }
        }

        function mk(initial, nx) {
            var d = Math.pow(Math.random(), 1.4) * .85 + .15;
            return { d: d, x: nx === undefined ? rnd(0, w) : nx, y: initial ? rnd(-h * .1, hz) : hz + rnd(0, 24), s: 9 + d * 46, vy: 7 + d * 22, ph: rnd(0, 6), a: initial ? 1 : 0 };
        }

        function drawLantern(o, t) {
            var s = o.s,
                x = o.x + Math.sin(t * .5 + o.ph) * s * .18,
                y = o.y,
                a = Math.min(1, o.a) * (.35 + o.d * .65);
            c.globalCompositeOperation = "lighter";
            var gr = c.createRadialGradient(x, y, 0, x, y, s * 2.6);
            gr.addColorStop(0, "rgba(255,176,80," + (.5 * a) + ")");
            gr.addColorStop(.4, "rgba(255,140,50," + (.17 * a) + ")");
            gr.addColorStop(1, "rgba(255,120,40,0)");
            c.fillStyle = gr;
            c.beginPath();
            c.arc(x, y, s * 2.6, 0, 6.283);
            c.fill();
            c.globalCompositeOperation = "source-over";
            if (o.d < .36) {
                c.fillStyle = "rgba(255,200,120," + (.55 * a) + ")";
                c.beginPath();
                c.arc(x, y, s * .45, 0, 6.283);
                c.fill();
                return;
            }
            var tw = s * .74,
                bw = s * .6,
                hh = s * 1.2;
            c.globalAlpha = a;
            c.beginPath();
            c.moveTo(x - bw / 2, y + hh / 2);
            c.lineTo(x - tw / 2, y - hh * .35);
            c.quadraticCurveTo(x - tw / 2, y - hh / 2, x, y - hh / 2);
            c.quadraticCurveTo(x + tw / 2, y - hh / 2, x + tw / 2, y - hh * .35);
            c.lineTo(x + bw / 2, y + hh / 2);
            c.closePath();
            var lg = c.createLinearGradient(0, y - hh / 2, 0, y + hh / 2);
            lg.addColorStop(0, "#ffd98a");
            lg.addColorStop(.5, "#ffae45");
            lg.addColorStop(1, "#e8782a");
            c.fillStyle = lg;
            c.fill();
            var ig = c.createRadialGradient(x, y + hh * .22, 0, x, y + hh * .22, s * .7);
            ig.addColorStop(0, "rgba(255,250,214,.95)");
            ig.addColorStop(1, "rgba(255,250,214,0)");
            c.fillStyle = ig;
            c.fill();
            c.strokeStyle = "rgba(120,50,0,.28)";
            c.lineWidth = Math.max(.6, s * .02);
            c.beginPath();
            c.moveTo(x - tw * .17, y - hh * .48);
            c.lineTo(x - bw * .17, y + hh / 2);
            c.moveTo(x + tw * .17, y - hh * .48);
            c.lineTo(x + bw * .17, y + hh / 2);
            c.stroke();
            c.fillStyle = "#7a3a14";
            c.fillRect(x - tw * .26, y - hh / 2 - s * .05, tw * .52, s * .08);
            c.fillStyle = "rgba(255,255,230," + (.8 + .2 * Math.sin(t * 9 + o.ph)) + ")";
            c.beginPath();
            c.ellipse(x, y + hh * .3, s * .07, s * .14, 0, 0, 6.283);
            c.fill();
            c.globalAlpha = 1;
        }

        function frame(now) {
            if (!screen.classList.contains("active")) { running = false; return; }
            var dt = Math.min(.05, (now - last) / 1000 || .016);
            last = now;
            var t = now / 1000,
                i;
            c.clearRect(0, 0, w, h);
            for (i = 0; i < S.length; i++) {
                var st = S[i];
                c.globalAlpha = .25 + .7 * Math.abs(Math.sin(t * st.s + st.p));
                c.fillStyle = "#fff";
                c.beginPath();
                c.arc(st.x * w, st.y * h, st.r, 0, 6.283);
                c.fill();
            }
            c.globalAlpha = 1;
            if (Math.random() < .004) shoots.push({ x: rnd(.3, 1) * w, y: rnd(0, .3) * h, vx: -rnd(6, 9), vy: rnd(2.5, 4), life: 0 });
            shoots = shoots.filter(function(s) { return s.life < 50; });
            shoots.forEach(function(s) {
                s.life++;
                s.x += s.vx;
                s.y += s.vy;
                c.strokeStyle = "rgba(255,244,214," + (1 - s.life / 50) + ")";
                c.lineWidth = 1.8;
                c.lineCap = "round";
                c.beginPath();
                c.moveTo(s.x, s.y);
                c.lineTo(s.x - s.vx * 6, s.y - s.vy * 6);
                c.stroke();
            });
            L.sort(function(a, b) { return a.d - b.d; });
            for (i = 0; i < L.length; i++) {
                var o = L[i];
                o.y -= o.vy * dt;
                o.a = Math.min(1, (hz - o.y) / 70);
                if (o.y < -o.s * 2) {
                    var nn = mk(false);
                    L[i] = nn;
                    continue;
                }
                drawLantern(o, t);
            }
            // انعكاس على المية
            c.globalCompositeOperation = "lighter";
            for (i = 0; i < L.length; i++) {
                var q = L[i];
                if (q.y > hz || q.d < .3) continue;
                var ry = hz + (hz - q.y) * .5;
                if (ry > h) continue;
                var rx = q.x + Math.sin(t * 2 + q.ph) * 3,
                    rr = q.s * .9,
                    al = Math.min(1, q.a) * .3 * q.d;
                c.save();
                c.translate(rx, ry);
                c.scale(1, 2.3);
                var rg = c.createRadialGradient(0, 0, 0, 0, 0, rr);
                rg.addColorStop(0, "rgba(255,170,80," + al + ")");
                rg.addColorStop(1, "rgba(255,150,60,0)");
                c.fillStyle = rg;
                c.beginPath();
                c.arc(0, 0, rr, 0, 6.283);
                c.fill();
                c.restore();
            }
            // يراعات
            for (i = 0; i < F.length; i++) {
                var f = F[i],
                    fx = f.x * w + Math.sin(t * f.s + f.p) * 24,
                    fy = f.y * h + Math.cos(t * f.s * .8 + f.p) * 14;
                c.fillStyle = "rgba(255,225,150," + (.35 + .45 * Math.sin(t * 2 + f.p)) + ")";
                c.beginPath();
                c.arc(fx, fy, 1.8, 0, 6.283);
                c.fill();
            }
            c.globalCompositeOperation = "source-over";
            requestAnimationFrame(frame);
        }

        var go = $("wishGo"),
            txt = $("wishText");
        if (go) go.addEventListener("click", function() {
            if (released) return;
            var v = (txt.value || "").trim();
            if (!v) {
                txt.focus();
                txt.classList.remove("shake");
                void txt.offsetWidth;
                txt.classList.add("shake");
                return;
            }
            released = true;
            try {
                if (typeof supabaseClient !== "undefined" && supabaseClient) {
                    Promise.resolve(supabaseClient.from("jojo_replies").insert({ reply: "🏮 أمنية جني: " + v })).then(function(r) { if (r && r.error) console.error("Wish error:", r.error); }, function(e) { console.error("Wish error:", e); });
                }
            } catch (e) { console.error(e); }

            $("lanUi").classList.add("gone");
            $("lanCouple").classList.add("lift");
            var st = stageEl.getBoundingClientRect(),
                an = $("lanAnchor").getBoundingClientRect();
            var x0 = an.left - st.left + an.width / 2,
                y0 = an.top - st.top + an.height / 2;
            var W = Math.min(240, st.width * .62),
                H = W * 1.22;
            var m = document.createElement("div");
            m.className = "lantern mine";
            m.style.width = W + "px";
            m.style.height = H + "px";
            m.innerHTML = '<span class="wish"></span><i class="fl"></i>';
            m.querySelector(".wish").textContent = v;
            stageEl.appendChild(m);
            var P = function(x, y, s) { return "translate(" + (x - W / 2) + "px," + (y - H / 2) + "px) scale(" + s + ")"; };
            var sx = st.width * .62,
                sy = st.height * .12;
            setTimeout(function() { $("heldLantern").classList.add("gone"); }, 350);
            var anim = m.animate([
                { transform: P(x0, y0, .14), opacity: 0, offset: 0 },
                { transform: P(x0, y0 - 8, .16), opacity: 1, offset: .04, easing: "ease-in-out" },
                { transform: P(st.width / 2, st.height * .36, 1), opacity: 1, offset: .22, easing: "ease-in-out" },
                { transform: P(st.width / 2 + 6, st.height * .33, 1.03), opacity: 1, offset: .46, easing: "ease-in" },
                { transform: P(sx, sy, .1), opacity: 1, offset: 1 }
            ], { duration: 16000, fill: "forwards" });

            // أثر نجوم وراه وهو طالع
            var trail = setInterval(function() {
                var r = m.getBoundingClientRect();
                if (!r.width) return;
                var s = document.createElement("span");
                s.className = "spark";
                s.textContent = Math.random() < .5 ? "✦" : "•";
                s.style.cssText = "left:" + (r.left + r.width * rnd(.3, .7)) + "px;top:" + (r.top + r.height * rnd(.6, 1)) + "px;font-size:" + rnd(10, 18) + "px;--dx:" + rnd(-24, 24) + "px;--dy:" + rnd(24, 70) + "px;color:#ffd98a";
                document.body.appendChild(s);
                setTimeout(function(x) { x.remove(); }, 950, s);
            }, 140);

            // آخر الرحلة: الفانوس يبقى نجمة في السما
            anim.onfinish = function() {
                clearInterval(trail);
                m.remove();
                var star = document.createElement("div");
                star.className = "lan-star";
                star.style.left = sx + "px";
                star.style.top = sy + "px";
                stageEl.appendChild(star);
                setTimeout(function() { star.classList.add("on"); }, 30);
                fireworks(2, 400);
            };

            setTimeout(function() {
                for (var k = 0; k < 26; k++) {
                    var o = mk(false, x0 + rnd(-w * .45, w * .45));
                    o.y = hz + rnd(0, 30);
                    L.push(o);
                }
            }, 1200);
            setTimeout(function() { hearts(innerWidth / 2, innerHeight * .8, 14); }, 2200);
            setTimeout(function() { $("lanAfter").classList.remove("hidden"); }, 5500);
        });

        var cont = $("lanContinue");
        if (cont) cont.addEventListener("click", function() {
            showScreen("ending");
            createPetals(24);
        });
        addEventListener("resize", function() { if (screen.classList.contains("active")) layout(); });

        new MutationObserver(function() {
            nightCheck();
            if (screen.classList.contains("active")) {
                bits = [];
                layout();
                setTimeout(layout, 600);
                if (!running) {
                    running = true;
                    last = performance.now();
                    requestAnimationFrame(frame);
                }
            }
        }).observe(screen, { attributes: true, attributeFilter: ["class"] });
    })();
})();