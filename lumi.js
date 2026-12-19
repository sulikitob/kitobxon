<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
<meta name="viewport" content="width=1200, initial-scale=0.2, maximum-scale=1.0, user-scalable=yes">
    <title>Yosh Kitobxon 2026-2027-yil 20-30 yosh toifasi</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; }

        body { 
            margin: 0; 
            padding: 0; 
            background: #111; 
            font-family: Arial, sans-serif; 
            color: white; 
            position: relative; 
            overflow-x: hidden;
            width: 100%;
        }
        
        /* Yulduzlar uchun orqa fon */
        #stars-layer {
            position: fixed; 
            top: 0; 
            left: 0; 
            width: 100%; 
            height: 100%;
            z-index: -1; 
            pointer-events: none;
        }

        .star {
            position: absolute;
            background: white;
            border-radius: 50%;
            animation: twinkle var(--duration) infinite ease-in-out;
        }

        @keyframes twinkle {
            0%, 100% { opacity: 0.2; transform: scale(0.8); }
            50% { opacity: 1; transform: scale(1.2); }
        }

        /* ===== INTRO: GULLAR BO'RONI (birinchi bosqich) ===== */
        #petal-screen {
            position: fixed;
            inset: 0;
            background: #06030c;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 998;
            animation: fadeOutPetals 0.8s cubic-bezier(0.7, 0, 0.3, 1) forwards 6.5s;
        }

        @keyframes fadeOutPetals {
            to { opacity: 0; visibility: hidden; }
        }

        .vortex-container {
            position: absolute;
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            mix-blend-mode: screen;
        }

        .intro-petal {
            position: absolute;
            background: radial-gradient(circle at 30% 30%, #ffffff, #ffd1dc 45%, #ff8fb1);
            border-radius: 70% 30% 70% 30%;
            opacity: 0;
            transform-origin: center;
            animation: hyperTornado var(--dur) cubic-bezier(0.25, 1, 0.3, 1) forwards var(--del);
        }

        @keyframes hyperTornado {
            0% { transform: rotate(var(--rot)) translateX(var(--rad-start)) rotate(0deg) scale(0); opacity: 0; }
            5% { opacity: 1; }
            65% { transform: rotate(calc(var(--rot) + 2520deg)) translateX(var(--rad-end)) rotate(2520deg) scale(var(--sc)); opacity: 0.95; }
            80%, 100% { transform: rotate(calc(var(--rot) + 2880deg)) translateX(0) rotate(3240deg) scale(0); opacity: 0; }
        }

        /* ===== INTRO SPLASH EKRANI (ikkinchi bosqich - matn) ===== */
        #intro-screen {
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            z-index: 999;
            display: flex;
            align-items: center;
            justify-content: center;
            background: transparent;
            transition: background 1.1s ease;
        }

        #intro-screen.fade-bg {
            background: rgba(17,17,17,0);
            pointer-events: none;
        }

        .intro-text {
            font-family: 'Great Vibes', 'Segoe Script', 'Lucida Handwriting', cursive;
            font-size: 80px;
            text-align: center;
            line-height: 1.4;
            white-space: nowrap;
            background: linear-gradient(110deg, #8a6a12 0%, #ffe89b 22%, #fffceb 42%, #ffcc00 60%, #a8790a 82%, #ffe89b 100%);
            background-size: 260% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            filter: drop-shadow(0 0 10px rgba(255, 204, 0, 0.6));
            animation: goldShimmer 2.6s linear infinite, introPulse 1.6s ease-in-out infinite;
            opacity: 0;
            transform: scale(1);
            animation-fill-mode: forwards;
        }

        .intro-text.intro-show {
            animation: goldShimmer 2.6s linear infinite, introAppear 1s ease forwards;
        }

        .intro-text.intro-travel {
            animation: goldShimmer 2.6s linear infinite, introTravel 1.1s cubic-bezier(.6,-0.1,.3,1) forwards;
        }

        @keyframes introAppear {
            0% { opacity: 0; transform: scale(0.7); }
            100% { opacity: 1; transform: scale(1); }
        }

        @keyframes introTravel {
            0% { opacity: 1; transform: translateY(0) scale(1); }
            100% { opacity: 0; transform: translateY(-42vh) scale(0.28); }
        }

        @keyframes introPulse {
            0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 204, 0, 0.6)); }
            50% { filter: drop-shadow(0 0 20px rgba(255, 204, 0, 0.95)); }
        }

        @keyframes goldShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 260% center; }
        }

        /* ===== ASOSIY KONTENT (intro tugagach sekin ko'rinadi) ===== */
        #main-content {
            opacity: 0;
        }

        #main-content.reveal header {
            animation: fadeIn 0.9s ease forwards;
        }

        @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-8px); }
            100% { opacity: 1; transform: translateY(0); }
        }

        header { 
            background: #1e1e1e; 
            padding: 20px 12px; 
            text-align: center; 
            font-size: 28px; 
            font-weight: bold; 
            color: #00ff99; 
            margin-bottom: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            flex-wrap: wrap;
            opacity: 0;
        }

        .container { 
            width: 100%;
            max-width: 1300px;
            margin: 0 auto;
            padding: 0 20px 20px; 
        }

        /* ===== SARLAVHA IKKI CHETIDAGI OLTIN KALLIGRAFIK YOZUV (statik, taymerdagi kabi) ===== */
        .cally-badge {
            position: relative;
            display: inline-flex;
            align-items: center;
            font-family: 'Great Vibes', 'Segoe Script', 'Lucida Handwriting', cursive;
            font-size: 60px;
            line-height: 1;
            white-space: nowrap;
            background: linear-gradient(110deg, #8a6a12 0%, #ffe89b 22%, #fffceb 42%, #ffcc00 60%, #a8790a 82%, #ffe89b 100%);
            background-size: 260% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            filter: drop-shadow(0 0 8px rgba(255, 204, 0, 0.55));
            animation: goldShimmer 2.6s linear infinite;
            padding: 2px 4px;
        }

        .cally-badge .sparkle-star {
            position: absolute;
            width: 3px;
            height: 3px;
            background: #fff8d6;
            border-radius: 50%;
            box-shadow: 0 0 6px 2px #ffcc00;
            pointer-events: none;
            animation-name: twinkle;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }

        /* ===== ADMINGA MUROJAAT LINKLARI ===== */
        .admin-links {
            display: inline-flex;
            gap: 10px;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
        }

        .admin-links a {
            display: inline-block;
            background: #1e1e1e;
            color: #00ff99;
            border: 2px solid #00ff99;
            padding: 6px 14px;
            border-radius: 30px;
            text-decoration: none;
            font-weight: bold;
            font-size: 14px;
            transition: transform 0.3s, box-shadow 0.3s;
        }

        .admin-links a:hover {
            transform: scale(1.05);
            box-shadow: 0 0 15px rgba(0,255,153,0.4);
        }

        /* Kitoblar Gridi */
        .grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); 
            gap: 40px; 
            width: 100%;
        }

        .book { 
            background: #1e1e1e; 
            border-radius: 20px; 
            transition: transform 0.4s, box-shadow 0.4s, border 0.4s; 
            box-shadow: 0 0 10px rgba(0,0,0,0.5); 
            text-decoration: none; 
            color: white; 
            display: flex;
            flex-direction: column; 
            border: 2px solid transparent; 
            padding: 15px;
            width: 100%;
            opacity: 0;
            transform: translateY(24px);
        }

        .book.book-appear {
            animation: bookFadeIn 0.8s ease forwards;
        }

        @keyframes bookFadeIn {
            0% { opacity: 0; transform: translateY(24px); }
            100% { opacity: 1; transform: translateY(0); }
        }

        .book:hover { 
            transform: scale(1.03); 
            box-shadow: 0 0 20px rgba(0,255,153,0.3); 
            border: 2px solid #00ff99; 
        }

        .book img { 
            width: 100%; 
            height: 280px; 
            object-fit: cover; 
            border-radius: 12px;
            display: block;
        }

        .title-box { 
            background: #222; 
            margin-top: 15px; 
            padding: 15px; 
            border-radius: 10px; 
            text-align: center; 
            min-height: 85px; 
            display: flex;
            align-items: center; 
            justify-content: center;
            border-top: 3px solid #FFD700; 
            width: 100%;
        }

        .book p { 
            font-size: 15px; 
            font-weight: bold; 
            margin: 0; 
            color: white; 
            width: 100%;
            overflow-wrap: break-word;
            word-break: break-word;
        }

        /* ===== TANLOV: AJRALIB TURUVCHI TITLE-BOX ===== */
        .title-box.tanlov-box {
            position: relative;
            background: linear-gradient(145deg, #241a3a, #1a1030);
            border-top: 3px solid transparent;
            border-image: linear-gradient(110deg, #b388ff, #ffe89b, #ffcc00, #b388ff) 1;
            box-shadow: 0 0 18px rgba(179,136,255,0.55), 0 0 30px rgba(255,204,0,0.25);
            animation: tanlovGlow 2.4s ease-in-out infinite;
            overflow: visible;
        }

        @keyframes tanlovGlow {
            0%, 100% { box-shadow: 0 0 14px rgba(179,136,255,0.45), 0 0 22px rgba(255,204,0,0.2); }
            50% { box-shadow: 0 0 22px rgba(179,136,255,0.75), 0 0 36px rgba(255,204,0,0.4); }
        }

        .tanlov-ribbon {
            position: absolute;
            top: -14px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(110deg, #8a6a12 0%, #ffe89b 22%, #fffceb 42%, #ffcc00 60%, #a8790a 82%, #ffe89b 100%);
            background-size: 260% 100%;
            color: #241a3a;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 1px;
            padding: 4px 14px;
            border-radius: 20px;
            box-shadow: 0 0 10px rgba(255,204,0,0.7);
            animation: goldShimmer 2.6s linear infinite;
            text-transform: uppercase;
            white-space: nowrap;
        }

        .tanlov-box p {
            background: linear-gradient(110deg, #b388ff 0%, #ffe89b 30%, #ffcc00 55%, #b388ff 80%, #ffe89b 100%);
            background-size: 260% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: goldShimmer 3.2s linear infinite;
        }

        .book.tanlov-book:hover {
            border: 2px solid #ffcc00;
            box-shadow: 0 0 26px rgba(255,204,0,0.45);
        }

        /* ===== VIP: 25 TALIK TEST KARTASI ===== */
        .book.vip-book {
            position: relative;
            background: linear-gradient(145deg, #2a1f0f, #1b1408);
            box-shadow: 0 0 20px rgba(255,204,0,0.3), 0 0 32px rgba(179,136,255,0.22);
        }

        .book.vip-book.book-appear {
            animation: bookFadeIn 0.8s ease forwards, vipGlow 2.6s ease-in-out infinite;
        }

        @keyframes vipGlow {
            0%, 100% { box-shadow: 0 0 16px rgba(255,204,0,0.28), 0 0 26px rgba(179,136,255,0.18); }
            50% { box-shadow: 0 0 30px rgba(255,204,0,0.55), 0 0 46px rgba(179,136,255,0.38); }
        }

        .book.vip-book:hover {
            border: 2px solid #ffcc00;
            box-shadow: 0 0 42px rgba(255,204,0,0.6), 0 0 60px rgba(179,136,255,0.35);
        }

        .vip-ribbon {
            position: absolute;
            top: -14px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(110deg, #7c4dff 0%, #b388ff 25%, #ffe89b 50%, #ffcc00 75%, #7c4dff 100%);
            background-size: 260% 100%;
            color: #1b1408;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 1px;
            padding: 4px 14px;
            border-radius: 20px;
            box-shadow: 0 0 12px rgba(255,204,0,0.75);
            animation: goldShimmer 2.6s linear infinite;
            text-transform: uppercase;
            white-space: nowrap;
            z-index: 3;
        }

        .title-box.vip-title-box {
            position: relative;
            background: linear-gradient(145deg, #241a3a, #2a1f0f);
            border-top: 3px solid transparent;
            border-image: linear-gradient(110deg, #ffcc00, #b388ff, #ffe89b, #ffcc00) 1;
            overflow: visible;
        }

        .vip-title-box p {
            background: linear-gradient(110deg, #ffcc00 0%, #ffe89b 25%, #b388ff 55%, #ffcc00 85%, #ffe89b 100%);
            background-size: 260% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: goldShimmer 3s linear infinite;
        }

        .vip-sparkle {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            animation-name: twinkle;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }

        .vip-icon-wrap {
            position: relative;
            width: 100%;
            height: 280px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            background:
                radial-gradient(ellipse at center, rgba(255,204,0,0.22) 0%, rgba(179,136,255,0.14) 45%, transparent 75%),
                linear-gradient(145deg, #2a1f0f, #1b1408);
        }

        .vip-icon-wrap .vip-glow-ring {
            position: absolute;
            width: 130px;
            height: 130px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255,204,0,0.4) 0%, rgba(179,136,255,0.25) 55%, transparent 75%);
            filter: blur(6px);
            animation: giftPulse 2.6s ease-in-out infinite;
        }

        .vip-icon-emoji {
            position: relative;
            z-index: 2;
            font-size: 88px;
            line-height: 1;
            display: block;
            filter: drop-shadow(0 0 16px rgba(255,204,0,0.8)) drop-shadow(0 0 26px rgba(179,136,255,0.5));
            animation: giftFloat 3.2s ease-in-out infinite;
        }

        /* ===== SOVG'A BO'LIMI (kitoblar ostida) ===== */
        .gift-section {
            position: relative;
            overflow: hidden;
            margin-top: 60px;
            padding: 50px 20px 46px 20px;
            border-radius: 26px;
            text-align: center;
            background:
                radial-gradient(ellipse at center, rgba(179,136,255,0.16) 0%, rgba(255,204,0,0.06) 45%, transparent 75%),
                linear-gradient(180deg, #17131f 0%, #0d0b12 100%);
            border: 2px solid rgba(179,136,255,0.55);
            box-shadow: 0 0 40px rgba(179,136,255,0.28), inset 0 0 60px rgba(255,204,0,0.04);
        }

        .gift-section::before {
            content: "";
            position: absolute;
            width: 220%;
            height: 220%;
            top: -160%;
            left: -160%;
            background: linear-gradient(45deg, transparent, rgba(179,136,255,0.25), transparent);
            transform: rotate(25deg);
            transition: 0.8s;
            pointer-events: none;
        }
        .gift-section:hover::before { top: 100%; left: 100%; }

        .gift-icon-wrap {
            position: relative;
            display: inline-block;
            width: 150px;
            height: 150px;
            margin-bottom: 18px;
        }

        .gift-icon-wrap .glow-ring {
            position: absolute;
            inset: -22px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(179,136,255,0.35) 0%, rgba(255,204,0,0.18) 55%, transparent 75%);
            filter: blur(6px);
            animation: giftPulse 2.6s ease-in-out infinite;
        }

        @keyframes giftPulse {
            0%, 100% { transform: scale(0.92); opacity: 0.75; }
            50% { transform: scale(1.08); opacity: 1; }
        }

        .gift-emoji {
            position: relative;
            z-index: 2;
            font-size: 92px;
            line-height: 150px;
            display: block;
            filter: drop-shadow(0 0 18px rgba(179,136,255,0.75)) drop-shadow(0 0 30px rgba(255,204,0,0.4));
            animation: giftFloat 3.2s ease-in-out infinite;
        }

        @keyframes giftFloat {
            0%, 100% { transform: translateY(0) rotate(-2deg); }
            50% { transform: translateY(-10px) rotate(2deg); }
        }

        .gift-sparkle {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            animation-name: twinkle;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }

        .gift-section h2 {
            position: relative;
            z-index: 2;
            font-size: 26px;
            letter-spacing: 0.5px;
            margin: 6px 0 10px 0;
            background: linear-gradient(110deg, #b388ff 0%, #ffe89b 30%, #ffcc00 55%, #b388ff 80%, #ffe89b 100%);
            background-size: 260% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: goldShimmer 3.2s linear infinite;
        }

        .gift-section p {
            position: relative;
            z-index: 2;
            color: #d8cdEA;
            font-size: 14.5px;
            max-width: 520px;
            margin: 0 auto;
            line-height: 1.7;
        }

        /* ===== MOBIL EKRANLAR UCHUN TO'LIQ MOSLASHUV ===== */
        @media(max-width:600px) {
            .container {
                padding: 0 12px 20px;
            }

            .grid { 
                grid-template-columns: 1fr;
                gap: 20px;
            }

            .book {
                padding: 10px;
            }

            .book img {
                height: 220px;
            }

            .vip-icon-wrap { height: 220px; }
            .vip-icon-emoji { font-size: 64px; }
            .vip-icon-wrap .vip-glow-ring { width: 100px; height: 100px; }

            header { 
                font-size: 20px; 
                padding: 16px 10px;
                gap: 8px;
            }

            .cally-badge {
                font-size: 18px;
            }

            .admin-links a {
                font-size: 12px;
                padding: 5px 12px;
            }

            .intro-text {
                font-size: 28px;
                white-space: normal;
                padding: 0 20px;
            }

            .gift-section { padding: 36px 16px 34px 16px; }
            .gift-icon-wrap { width: 110px; height: 110px; }
            .gift-emoji { font-size: 66px; line-height: 110px; }
            .gift-section h2 { font-size: 20px; }
        }

        @media(max-width:360px) {
            header { font-size: 17px; }
            .book img { height: 190px; }
            .vip-icon-wrap { height: 190px; }
            .vip-icon-emoji { font-size: 54px; }
        }
    </style>
</head>
<body>

    <div id="stars-layer"></div>

    <!-- ===== INTRO: GULLAR BO'RONI ===== -->
    <div id="petal-screen">
        <div class="vortex-container" id="vortex"></div>
    </div>

    <!-- ===== INTRO SPLASH: MATN ===== -->
    <div id="intro-screen">
        <div class="intro-text" id="intro-text">✦ Yaratgan Robbing nomi bilan o'qi ✦</div>
    </div>

    <div id="main-content">
        <header>
            <span class="cally-badge cally-badge-left" id="cally-left">✦Yaratgan Robbing</span>
            📚 Yosh Kitobxon 2026-2027 (20-30)
            <span class="cally-badge cally-badge-right" id="cally-right">nomi bilan o'qi ✦</span>
            <span class="admin-links">
                <a href="https://t.me/dou_shen_peak" target="_blank">Adminga murojaat qilish  </a>
               
            </span>
        </header>

        <div class="container">
            <div class="grid" id="book-grid">
                <a href="momoqaldiroq ostida sayr.html" target="_blank" class="book">
                    <img src="sayr.jpg" alt="Kitob muqovasi">
                    <div class="title-box"><p>E'rkin A'zam  <br> Momoqaldiroq ostida sayr</p></div>
                </a>
                
                <a href="TIlnomusi_umumiy.HTML" target="_blank" class="book">
                    <img src="til.jpg" alt="Kitob muqovasi">
                    <div class="title-box"><p>Ahmad A'zam <br> Til nomusi </p></div>
                </a>
                
                <a href="donishmand sizif oyna.html" target="_blank" class="book">
                    <img src="donishmadn.jpg" alt="Kitob muqovasi">
                    <div class="title-box"><p>Xurshid Do'stmuhammad <br> Donishmand Sizif</p></div>
                </a>

                  <a href="bu yerda hamma narsa bo'lishi mumkin oyna.html" target="_blank" class="book tanlov-book">
                    <img src="Bu.jpg" alt="Kitob muqovasi">
                    <div class="title-box tanlov-box">
                        <span class="tanlov-ribbon">★ Tanlov</span>
                        <p>Jianni Molinari <br> Bu yerda hamma narsa bo'lishi mumkin </p>
                    </div>
                </a>

                <a href="Kiprikda qolgan tong oyna.html" target="_blank" class="book">
                    <img src="tong.jpg" alt="Kitob muqovasi">
                    <div class="title-box"><p>Said Ahmad <br> Kiprikda qolgan tong</p></div>
                </a>

                <a href="Amir Temur oyna.html" target="_blank" class="book">
                    <img src="temur.webp" alt="Kitob muqovasi">
                    <div class="title-box"><p>Jasorat <br> Amir Temur</p></div>
                </a>
                 
                <a href="ot kishnagan oqshom oyna.html" target="_blank" class="book">
                    <img src="ottt.webp" alt="Kitob muqovasi">
                    <div class="title-box"><p>Tog'ay Murod <br> Ot kishnagan oqshom </p></div>
                </a>
                                <a href="Jorj Oruel umumiy.html" target="_blank" class="book">
                    <img src="1984.webp" alt="Kitob muqovasi">
                    <div class="title-box"><p>Jorj Oruell <br>1984 </p></div>
                </a>

                
                <a href="usta chiqish.html" target="_blank" class="book">
                    <img src="usta va margarita.jpg" alt="Kitob muqovasi">
                    <div class="title-box"><p>Mixail Bulgakov <br>Usta va Margarita </p></div>
                </a>

                <a href="Jalol umumiy.html" target="_blank" class="book">
                    <img src="jalol.webp" alt="Kitob muqovasi">
                    <div class="title-box"><p>Jasorat <br>Jaloladdin Manguberdi </p></div>
                </a>

                <a href="vip.html" target="_blank" class="book vip-book" id="vipCard" onclick="checkPremium(event)">
                    <span class="vip-ribbon">👑 VIP</span>
                    <div class="vip-icon-wrap">
                        <div class="vip-glow-ring"></div>
                        <span class="vip-icon-emoji">🏆</span>
                    </div>
                    <div class="title-box vip-title-box">
                        <p>Yosh Kitobxon <br> 25 talik test — barcha asarlardan</p>
                    </div>
                </a>
            </div>

            <!-- ===== SOVG'A BO'LIMI ===== -->
            <div class="gift-section" id="giftSection">
                <a href="premium.html" style="text-decoration:none;color:inherit;display:inline-block;">
                    <div class="gift-icon-wrap">
                        <div class="glow-ring"></div>
                        <span class="gift-emoji">🎁</span>
                    </div>
                </a>
            </div>
        </div>
    </div>

    <script>
        // ===== Yulduzlar (orqa fon) =====
        const starsLayer = document.getElementById('stars-layer');
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            const size = Math.random() * 2 + 1;
            star.style.width = size + "px";
            star.style.height = size + "px";
            star.style.setProperty('--duration', (Math.random() * 3 + 2) + "s");
            star.style.animationDelay = Math.random() * 5 + "s";
            starsLayer.appendChild(star);
        }

        // ===== Header belgilari atrofidagi porillovchi yulduzchalar =====
        function addSparkles(el, count) {
            for (let i = 0; i < count; i++) {
                const star = document.createElement('span');
                star.className = 'sparkle-star';
                star.style.top = Math.random() * 80 + '%';
                star.style.left = Math.random() * 80 + '%';
                star.style.animationDuration = (0.8 + Math.random() * 1.4) + 's';
                star.style.animationDelay = (Math.random() * 1.5) + 's';
                el.appendChild(star);
            }
        }
        addSparkles(document.getElementById('cally-left'), 3);
        addSparkles(document.getElementById('cally-right'), 3);

        // ===== Sovg'a bo'limi atrofidagi rangli porlovchi yulduzchalar =====
        function addGiftSparkles(el, count) {
            const colors = ['#b388ff', '#ffcc00', '#ffe89b'];
            for (let i = 0; i < count; i++) {
                const star = document.createElement('span');
                star.className = 'gift-sparkle';
                const color = colors[Math.floor(Math.random() * colors.length)];
                const size = (Math.random() * 2.5 + 1.5).toFixed(1);
                star.style.width = size + 'px';
                star.style.height = size + 'px';
                star.style.background = color;
                star.style.boxShadow = '0 0 7px 2px ' + color;
                star.style.top = Math.random() * 100 + '%';
                star.style.left = Math.random() * 100 + '%';
                star.style.animationDuration = (1.2 + Math.random() * 2) + 's';
                star.style.animationDelay = (Math.random() * 3) + 's';
                el.appendChild(star);
            }
        }
        addGiftSparkles(document.getElementById('giftSection'), 40);

        // ===== VIP 25 talik test kartasi atrofidagi porlovchi yulduzchalar =====
        function addVipSparkles(el, count) {
            const colors = ['#ffcc00', '#ffe89b', '#b388ff'];
            for (let i = 0; i < count; i++) {
                const star = document.createElement('span');
                star.className = 'vip-sparkle';
                const color = colors[Math.floor(Math.random() * colors.length)];
                const size = (Math.random() * 2.2 + 1.3).toFixed(1);
                star.style.width = size + 'px';
                star.style.height = size + 'px';
                star.style.background = color;
                star.style.boxShadow = '0 0 6px 2px ' + color;
                star.style.top = Math.random() * 100 + '%';
                star.style.left = Math.random() * 100 + '%';
                star.style.animationDuration = (0.9 + Math.random() * 1.8) + 's';
                star.style.animationDelay = (Math.random() * 2.5) + 's';
                el.appendChild(star);
            }
        }
        addVipSparkles(document.getElementById('vipCard'), 18);

        // ===== VIP kartaga bosilganda: bu demo va faqat premium obunachilar kira oladi =====
        function checkPremium(e) {
            e.preventDefault();
            alert("Yosh Kitobxon tanlovi — barcha asarlardan demo test 🔒 Faqat premium obunachilar kira oladi. Obuna bo'lish uchun anonimkitobxon2026 telegram kanali adminiga murojaat qiling.");
        }

        // ===== INTRO: GULLAR BO'RONI (1500 ta gul) =====
        const vortex = document.getElementById('vortex');
        const totalIntroPetals = 1500;
        for (let i = 0; i < totalIntroPetals; i++) {
            const petal = document.createElement('div');
            petal.className = 'intro-petal';
            const rot = Math.random() * 360;
            const radStart = (50 + Math.random() * 45) + 'vw';
            const radEnd = (100 + Math.random() * 450) + 'px';
            const dur = (2 + Math.random() * 2.5).toFixed(2) + 's';
            const del = (Math.random() * 5).toFixed(2) + 's';
            const size = Math.floor(6 + Math.random() * 10);
            const sc = (0.7 + Math.random() * 0.6).toFixed(1);

            petal.style.setProperty('--rot', rot + 'deg');
            petal.style.setProperty('--rad-start', radStart);
            petal.style.setProperty('--rad-end', radEnd);
            petal.style.setProperty('--dur', dur);
            petal.style.setProperty('--del', del);
            petal.style.setProperty('--sc', sc);
            petal.style.width = size + 'px';
            petal.style.height = size + 'px';
            vortex.appendChild(petal);
        }

        // ===== INTRO ANIMATSIYA KETMA-KETLIGI =====
        const petalScreen = document.getElementById('petal-screen');
        const introScreen = document.getElementById('intro-screen');
        const introText = document.getElementById('intro-text');
        const mainContent = document.getElementById('main-content');
        const bookCards = document.querySelectorAll('.book');

        // 1) Gullar bo'roni tugagach (~6.5s), matn paydo bo'ladi va to'liq ko'rinadi
        setTimeout(function () {
            petalScreen.style.display = 'none';
            introText.classList.add('intro-show');
        }, 6600);

        // 2) Matn to'liq ko'rinib tursin, so'ng sekin kichrayib o'z joyiga (headerga) boradi
        setTimeout(function () {
            introText.classList.remove('intro-show');
            introText.classList.add('intro-travel');
            introScreen.classList.add('fade-bg');
        }, 9600);

        // 3) Intro matni "joyiga borib joylashgach" - asosiy kontent (header) ko'rinadi
        setTimeout(function () {
            introScreen.style.display = 'none';
            mainContent.style.opacity = '1';
            mainContent.classList.add('reveal');
        }, 10700);

        // 4) Qolgan joylar (kitob kartalari) birma-bir sekin ko'rina boshlaydi
        setTimeout(function () {
            bookCards.forEach(function (card, index) {
                card.style.animationDelay = (index * 0.25) + 's';
                card.classList.add('book-appear');
            });
        }, 10900);
    </script>

    <!-- Lumi va Luna: uchib yuruvchi 3D maxluqlar (birga o'ynaydi) -->
    <script src="lumi.js"></script>
    <script src="luna.js"></script>
</body>
</html>
