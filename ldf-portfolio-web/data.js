/* Complete V4 Bilingual Content Model (JP & EN) — Grounded in Final Figma V4 & Research Plan */
window.PORTFOLIO_DATA = {
  ja: {
    meta: {
      langAttr: "ja",
      title: "LIN WEIKAI — コミュニティと共創 ポートフォリオ",
      copiedToast: "メールアドレスをコピーしました：yuki.fmba@gmail.com",
      zoomHint: "クリックで拡大"
    },
    cv: {
      kicker: "PROFILE & RESEARCH DIRECTION",
      summary: "広東省出身。言語や文化の違いが人との関わりに与える影響を出発点に、言語学習プロトタイプ（UI/UX・NFC＋AR）から多文化共創ワークショップへと探究を展開しています。",
      cert: {
        src: "assets/jlpt-n1-cert.jpg",
        title: "日本語能力試験（JLPT）N1 認定結果及び成績に関する証明書",
        caption: "2023年7月実施 · 合格（総合得点 104 / 180）"
      },
      rows: [
        { label: "学歴", value: "北京師範大学 デジタルメディア技術専攻（2022年卒業）" },
        { label: "研究テーマ", value: "異文化間の対話と参加型共創を支える場・ルール・メディアの設計" },
        { label: "三段階の実践", value: "01 広東語学習アプリ UI/UX → 02 NFC＋AR プロトタイプ → 03 多文化共創ワークショップ（試行）" },
        { label: "フィールド記録", value: "香港 M+ での対面対話・描画フォーマットによる経験の可視化" },
        { label: "語学・資格", value: "日本語（{JLPT_N1}） / 英語 / 中国語（普通話・広東語）", certLabel: "JLPT N1", certHint: "合格証明書" },
        { label: "連絡先", value: "yuki.fmba@gmail.com", isEmail: true }
      ]
    },
    home: {
      markers: {
        s1: { num: "01", title: "ATTENTION", sub: "出会う" },
        s2: { num: "02", title: "WHY IT\nMATTERS", sub: "なぜ重要なのか" },
        s3: { num: "03", title: "RESEARCH\nMAP", sub: "研究の全体像" },
        s4: { num: "04", title: "CO-DESIGN\nIN PRACTICE", sub: "研究の実践" },
        s5: { num: "05", title: "FUTURE\nVISION", sub: "これからの展望" }
      },
      hero: {
        kicker: "PARTICIPATORY DESIGN / INTERCULTURAL DIALOGUE",
        title: "COMMUNITY &\nCO-CREATION",
        thesis: "ことばと文化を越えて、\n対話と共創をひらく。",
        desc: "言語学習から、異文化間の対話と共創へ。\n共通の興味を入口に、異なる背景をもつ人が自ら表現し、ともに創造できる場と仕組みを探究しています。",
        ctaMain: "3つの実践をたどる",
        ctaSub: "Explore the three projects",
        handwritten: "People,\n Cultures,\n  Experiences.\nTogether.",
        keywords: ["PEOPLE", "LANGUAGES", "DIALOGUE", "CO-CREATION"]
      },
      why: {
        question: "共に暮らす社会に、\n誰もが参加できる\n対話と共創の入口を。",
        body: [
          "広東で育ち、言語や文化の違いが人との関わりにどう影響するかに関心をもちました。",
          "多文化化が進む日本で、情報や生活の支援に加え、対等に経験を語り、自ら参加できる機会を。共通の興味を入口に、対話と共創を支える条件を探究しています。"
        ],
        stats: [
          { value: "428.1", unit: "万人", label: "在留外国人", period: "2026年6月末" },
          { value: "195", unit: "", label: "国籍・地域（無国籍を除く）", period: "2026年6月末" },
          { value: "+3.8", unit: "%", label: "2025年末からの増加率", period: "2025年末 → 2026年6月末" }
        ],
        sourceText: "出典：出入国在留管理庁／2026年6月末・第1・2図 ↗",
        sourceUrl: "https://www.moj.go.jp/isa/publications/press/13_00070.html",
        fig1Alt: "第1図 在留外国人数の推移（出入国在留管理庁 2026年6月末）",
        fig2Alt: "第2図 国籍・地域別 在留外国人数の構成比（出入国在留管理庁 2026年6月末）"
      },
      map: {
        title: "3つの実践を通して、問いを深める。",
        desc: "異なる言語・文化をもつ人の参加と対話を、デザインはどう支えられるか。\n言語学習 → 実物を介した体験 → 人と人の対話と共創。",
        ctaMain: "最新のプロジェクトへ",
        ctaSub: "Start with Project 03",
        nodes: [
          {
            id: "project-01",
            num: "01",
            title: "Language\nLearning",
            sub: "広東語学習アプリ",
            img: "assets/map-01-app.png",
            imgAlt: "広東語学習アプリ UIプロトタイプ",
            highlight: false
          },
          {
            id: "project-02",
            num: "02",
            title: "Tangible\nInteraction",
            sub: "NFC＋AR\nプロトタイプ",
            img: "assets/map-02-ar.png",
            imgAlt: "NFCとARによる言語学習プロトタイプ",
            highlight: false
          },
          {
            id: "project-03",
            num: "03",
            title: "Dialogue &\nCo-creation",
            sub: "多文化共創\nワークショップ",
            img: "assets/map-03-workshop.png",
            imgAlt: "多文化共創ワークショップの対話と描画記録",
            highlight: true
          }
        ],
        steps: [
          { main: "画面操作の限界から、実物へ", sub: "Screen → physical context" },
          { main: "人と物から、人と人の対話へ", sub: "Interaction → participation" },
          { main: "課題：組を越えた深い交流", sub: "Iterate & evaluate" }
        ],
        mobileSummary: [
          "画面操作の限界から実物へ、そして、人と物の体験から人と人の主体的な参加へ。",
          "いまの課題は、グループを越えた深い交流。次の実践で確かめます。"
        ]
      },
      practice: {
        bigTitle: "FROM DIALOGUE\nTO CO-CREATION.",
        wsTitle: "描き、語り、物語を育てる。",
        wsBody: "共通の興味を入口に、推理ゲームを用いた4時間の試行ワークショップを設計・実施。ルールや手がかり、FigmaとMagmaの共有画布を用意し、描く・語る・応答する体験を支えました。共同作品と参加者の声を振り返り、グループ間の交流を深める問いにつなげています。",
        wsCaption: "WORKSHOP RECORD · Figma と Magma の共有画布による共創プロセス",
        mplusKicker: "FIELD PRACTICE · M+ / HONG KONG",
        mplusTitle: "経験を、絵と言葉にする。",
        mplusBody: [
          "香港の現代美術館M+で、留学経験のある方々と、留学や旅行先での新しい出会いや現地の人との交流について対話しました。",
          "参加者は、交流を通して知ったことを絵と言葉で表現。私は描画・記入用のフォーマットを用意し、自分のタブレットでの描画を補助することで、経験を思い出しながら創作できるよう支えました。"
        ],
        mplusActivities: "対面交流 · 経験の振り返り · 共同制作"
      },
      future: {
        visionOverlay: "More\nInclusive\nFutures.",
        thesis: "多様な背景の人が、\n対等に参加できる日常へ。",
        body: [
          "多文化社会での対等な参加を長期的なテーマに、言語や文化的背景の異なる人が経験を語り、理解し合い、共に地域の暮らしに関わる可能性を探ります。",
          "共通の興味から始め、物語・描画・実物・デジタルメディアを組み合わせた共創を試し、協働のルールや表現のペースを参加者と調整していきたいと考えています。"
        ],
        ctaMain: "共創の実践を見る",
        ctaSub: "Explore co-creation in practice",
        expKicker: "DESIGN EXPLORATIONS",
        explorations: [
          { title: "01 · 多文化共生と相互理解", body: "共通の興味から、物語や絵を共につくる。" },
          { title: "02 · 言語を越えた対等な参加", body: "絵・文字・実物を組み合わせ、自分のペースで考え、表現する方法を試す。" },
          { title: "03 · 地域への参加と関係の継続", body: "共同作品や活動の続け方を、参加者と考える。" }
        ],
        expNote: "参加者とともに試していきたい方向です。"
      }
    },
    projects: {
      "project-01": {
        backLabel: "← All Projects",
        num: "01",
        title: "Language Learning",
        subtitle: "広東語学習アプリ UI/UXプロトタイプ",
        tags: ["UI/UX Prototype", "Mobile Learning", "Stage 01 · Research"],
        summary: "言語学習への初期の問いから出発し、広東語を日常の文脈で学ぶためのモバイルアプリ UI/UX プロトタイプを設計した第一段階の実践。純粋な画面操作の限界に向き合ったことが、次の実体的なインタラクション探索（Project 02）への転換点となりました。",
        banner: [
          { src: "assets/p01-hk-1.jpg", alt: "香港・旺角の街並みと看板" },
          { src: "assets/p01-hk-2.jpg", alt: "香港・ネイザンロードの夜景" },
          { src: "assets/p01-hk-3.jpg", alt: "香港・重慶大厦の街並み", wide: true },
          { src: "assets/p01-hk-4.jpg", alt: "香港のネオン路地" }
        ],
        sec01: {
          title: "Background",
          sub: "背景",
          thesis: "「言語をどう学ぶか」という初期の問いと、\n日常の文脈に根ざした学習入口の模索。",
          body: [
            "広東省で異なる言語や文化が共存する環境に育った経験から、研究の初期段階では「どのようにすれば言語をより効果的に学習できるか」という問いに焦点を当てました。",
            "事前調査では学校外の学習がモバイルアプリに依存しやすい傾向が見られたため、まず広東語を対象としたモバイル学習アプリの UI/UX プロトタイプを設計しました。単なる単語暗記にとどまらず、挨拶や広東語ポップス、茶餐廳の会話など生活文化を入口とした学習体験の組み立てを試みています。"
          ],
          surveyKicker: "PRELIMINARY DATA · RESEARCH PLAN FIG. 2",
          surveyTitle: "18歳以下の若年層における広東語使用状況",
          surveyStats: [
            { value: "56%", main: "外部からの流入人口の割合", sub: "Non-local population" },
            { value: "26%", main: "若い世代の母語使用率", sub: "Younger native speakers" },
            { value: "66%", main: "潜在的な学習意欲", sub: "Learning willingness" },
            { value: "77%", main: "モバイル学習の志向", sub: "Mobile learning preference" }
          ]
        },
        sec02: {
          title: "Process",
          sub: "プロトタイプ構成",
          phones: [
            { src: "assets/p01-ui-1.png", label: "01 / 日常フレーズと入口", sub: "Home & daily greeting UI" },
            { src: "assets/p01-ui-2.png", label: "02 / 発音・粤拼の確認", sub: "Phrase & pronunciation UI" },
            { src: "assets/p01-ui-3.png", label: "03 / 場面別AI対話設計", sub: "AI role-play screen concept" },
            { src: "assets/p01-ui-4.png", label: "04 / 文化ライブラリと記録", sub: "Culture library & progress UI" }
          ]
        },
        sec03: {
          title: "Outcome",
          sub: "到達点と振り返り",
          thesis: "画面操作の限界から、\n実体的なインタラクションへ。",
          body: "純粋なデジタル画面上の操作だけでは現実の交流がもつ温度感やインタラクションの多様性に欠け、学習者の深い共感を引き出しにくいことが明確になりました。また、既存の成熟した学習アプリの構造をなぞるだけでは研究としての独自性も限られます。この振り返りから、物理的な触覚を取り入れた「NFC＋AR」の検証（Project 02）へと移行しました。",
          nextRoute: "project-02",
          nextMain: "次の実践へ：NFC＋AR",
          nextSub: "Next: Project 02 · Tangible Interaction"
        }
      },
      "project-02": {
        backLabel: "← All Projects",
        num: "02",
        title: "Tangible Interaction",
        subtitle: "NFC＋AR言語学習プロトタイプ",
        tags: ["NFC + AR", "Tangible Media", "Stage 02 · Prototyping"],
        summary: "純粋な画面操作の限界を越えるため、物理的な触覚を伴う「NFCカード＋スマートフォンAR」の言語学習プロトタイプを制作した第二段階の実践。そして、「人と物」のインタラクションを越え、人と人が直接関わる参加型デザイン（Project 03）へと展開する転換点となりました。",
        banner: [
          { src: "assets/p02-banner-1.jpg", alt: "日常のカフェでのモバイルAR語学体験" },
          { src: "assets/p02-banner-2.jpg", alt: "街角のベーカリーでのモバイルAR体験" },
          { src: "assets/p02-banner-3.jpg", alt: "机上のカードと観葉植物へのモバイルAR表示" }
        ],
        sec01: {
          title: "Background",
          sub: "背景",
          thesis: "デジタル画面の冷たさを越え、\n実体的な触覚から学びをひらく。",
          body: [
            "第一段階のモバイルアプリ試作では、純粋な画面操作だけでは現実の交流が持つ温度感に欠け、学習者の深い共感を引き出しにくいことが明らかになりました。そこで対象言語を英語や日本語にも広げ、現実空間でのインタラクションが学習に与える影響を探るため、多様なメディアを用いた検証を行いました。",
            "先行研究（Suzuki, 2025）でも、物理的な環境での対面協働がオンライン単独に比べ、参加者の共感や主体性を強く喚起することが指摘されています。こうした知見も踏まえ、物理的な触覚と空間提示を組み合わせられる「NFCカード＋スマートフォンのAR機能」に着目しました。"
          ],
          illustration: "assets/p02-undraw-ar.svg",
          illustrationAlt: "Augmented Reality モバイル空間インタラクションのイラスト"
        },
        sec02: {
          title: "Process",
          sub: "プロトタイプ構成",
          phones: [
            { src: "assets/p02-ui-1.png", label: "01 / ホーム・NFC／AR入口", sub: "Home · NFC Tap & Camera Scan" },
            { src: "assets/p02-ui-2.png", label: "02 / 場面別デッキ管理", sub: "Scenario vocabulary decks" },
            { src: "assets/p02-ui-3.png", label: "03 / 単語ブックマーク復習", sub: "Saved words & review list" },
            { src: "assets/p02-ui-4.png", label: "04 / AR実景オブジェクト認識", sub: "Contextual AR object scan" }
          ]
        },
        sec03: {
          title: "Outcome",
          sub: "到達点と振り返り",
          photo: "assets/p02-outcome-nfc.jpg",
          photoAlt: "NFCカード（opulent）とスマートフォン単語表示プロトタイプの実物写真",
          thesis: "「人と物」の体験から、\n「人と人」の参加型デザインへ。",
          body: [
            "NFCカードに触れると関連シーンや意味がARで現れるプロトタイプを制作し、実体的な触覚を取り入れたインタラクションに対して良好な初期反応を得ました。一方で、NFCとARは体験の質を高めたものの、依然として「人と物」の交流に留まるという限界も浮き彫りになりました。",
            "異文化の文脈で真の共感を生み、学習者の主体性を引き出すには「人と人」の直接的な参加が不可欠であるという気づきから、次の段階では手法の重心を参加型デザイン（Project 03）へと移行しました。"
          ],
          nextRoute: "project-03",
          nextMain: "次の実践へ：多文化共創ワークショップ",
          nextSub: "Next: Project 03 · Dialogue & Co-creation"
        }
      },
      "project-03": {
        backLabel: "← All Projects",
        bannerCredit: "CO-CREATED STORYBOARD ARCHIVE · 4-HOUR PILOT CANVAS",
        num: "03",
        title: "Dialogue & Co-creation",
        subtitle: "多文化共創ワークショップ",
        tags: ["Participatory Design", "Co-creation", "Stage 03 · Main Research"],
        summary: "「人と物」のインタラクションを越え、異なる文化背景をもつ人々が直接出会い、共通の興味を起点に物語を共創する第三段階の核心実践。ストーリーボードとターン制を「足場かけ」として設計し、初対面の異文化集団に自然な対話と相互支援が生まれる条件を検証しました。",
        banner: [
          { src: "assets/p03-sk02.png", alt: "SK02 港町と灰色の空" },
          { src: "assets/p03-sk01.png", alt: "SK01 王冠と青銅の異形" },
          { src: "assets/p03-sk03.png", alt: "SK03 赤いバスと魚人" },
          { src: "assets/p03-sk05.png", alt: "SK05 西部の町と廃墟" }
        ],
        sec01: {
          title: "Background",
          sub: "背景",
          thesis: "目標を強要せず、共通の興味から\n自然な対話と共創の条件をつくる。",
          body: [
            "第二段階までの実践から、異文化間で深い共感を生むには「人と人」の直接的な参加が不可欠であると分かりました。一方で初期テストでは、デザイナーが明確すぎるルールを与えると参加者が受動的になり、「宿題をこなす」状態に陥る課題も明らかになりました。",
            "先行研究では、順番に操作する「ターン制」が思考の緩衝時間を生み表現の緊張を和らげること（Sükuti, 2025）、またデザイナーの役割は目標付与ではなく交流しやすい「好ましい条件をつくる」ことにあると指摘されています（Mori, 2025）。本研究はこの理念を一時的な異文化集団へと応用しました。"
          ],
          brainstorm: {
            src: "assets/p03-brainstorm.jpg",
            pill: "BRAINSTORMING · 事前構想メモ（中国語原本＋訳注）",
            overlays: [
              { title: "PINK NOTES · 共創の着想", en: "Role-play for empathy · Bottom-up agency · Story co-creation via CJM", jp: "他者を演じて理解／ボトムアップの主体性／対話の可視化" },
              { title: "PURPLE NOTES · 4モード構想", en: "Character · I (Daily life) · WE (Connection) · Connect (Rebuilding ties)", jp: "役割設定 → 日常描写 → 接点の創出 → 関係の再構築" }
            ],
            captionJp: "事前ブレスト付箋（中国語メモ要約）：参加型デザインとロールプレイの着想、および Character・I・WE・Connect の4つの関係構想を整理。",
            captionEn: "Early Chinese sticky-note brainstorm translated: empathy via role-play, bottom-up agency, and four draft relationship modes (Character / I / WE / Connect)."
          }
        },
        sec02: {
          title: "Process",
          sub: "共創プロセス",
          cards: [
            {
              src: "assets/p03-process-1-creation.jpg",
              pill: "WORKSHOP CREATION · 制作ボード",
              overlayMode: "right-stack",
              overlays: [
                { title: "THEME · 共通の興味", en: "Cthulhu mystery & deduction (\"We all love Cthulhu\")", jp: "クトゥルフ×推理要素を対話の入口に設定" },
                { title: "ASYMMETRIC TABOO · 非対称禁忌ルール（ver.3）", en: "Simulates cultural shock via asymmetric perception & banned words — encouraging circumlocution and active discussion.", jp: "認知のズレと禁止語により「言い換え」と対話を誘発する共創設計。" }
              ],
              step: "01 / 事前準備・共通の興味と非対称設計",
              enTitle: "Workshop Creation · Unspeakable Fragments (Asymmetric Concept)",
              desc: "「クトゥルフ神話や推理が好き」という共通の興味を出発点に、物語共創ゲーム『不可名状の断章』を構想。禁止語（Banned words）と非対称な認知設定を組み込み、自然な言い換えと議論が生まれる条件を整えました。"
            },
            {
              src: "assets/p03-process-2-rules.png",
              pill: "RULE COMIC · 手描きルール図解（訳注付き）",
              overlayMode: "right-box",
              overlays: [
                {
                  title: "EN / JP RULE TRANSLATION · 右側中国語ルール訳",
                  en: "Deduce the true story from image & word clues:\n• TRUE file: cannot draw/write hints literally\n• FAKE file: no drawing restrictions\n• Keywords must be written in English",
                  jp: "ルール制限内で物語の真相を推理。\n・「真」档案：提示画像と単語の直描き禁止\n・「偽」档案：表現制限なし\n・キーワード表記は英語のみ"
                }
              ],
              step: "02 / ストーリーボード×非対称ルール説明",
              enTitle: "Illustrated Asymmetric Rules · TRUE vs FAKE Files",
              desc: "手描きイラストでルールを直感的に共有。「真」档案の担当者は提示画像や単語をそのまま描けず迂回表現が必要になる一方、「偽」档案は制限なしという非対称性と、英語キーワード限定ルールで表現の工夫を引き出します。"
            },
            {
              src: "assets/p03-process-3-live.jpg",
              pill: "LIVE CO-CREATION · Figma（個人手がかり）× Magma（同時描画）",
              overlayMode: "bottom-bar",
              overlays: [
                {
                  title: "SHARED ENVIRONMENT · 共創環境",
                  en: "Left: personal clue boards (Figma) · Right: live multi-user sketching with English keywords (Magma)",
                  jp: "左：個人用ボード（Figma）／右：4色ペンと英語メモのリアルタイム共創（Magma）"
                }
              ],
              step: "03 / Figma × Magma 共有画布での4時間共創",
              enTitle: "4-Hour Pilot · Real-time Shared Canvas & Turn-taking",
              desc: "第1回試行ワークショップを4時間実施。左のFigmaボードで各自の手がかりを確認しながら、右のMagma共有画布上で4色のペンと英語キーワードを順番に重ね、対話と推理を通じて物語を発展させました。"
            },
            {
              src: "assets/p03-process-4-voice.png",
              pill: "VOICE REVIEW · 音声通話での振り返り（参加者5名）",
              overlayMode: "voice-card",
              findingJp: "課題（Fig. 7 振り返り）：両グループの画面と手がかりが独立し、グループを越えた深い交流が不足。",
              findingEn: "Finding: Both groups' canvases & clues stayed separate, limiting cross-group interaction. Participant proposals (SAN linkage, stroke limits, sub-stories) are queued for next iteration.",
              step: "04 / 参加者との振り返りと次期課題の特定",
              enTitle: "Participant Voice Review & Iteration Findings",
              desc: "ワークショップ直後に参加者5名と音声で振り返りを実施。「4時間でも退屈しなかった」という手応えに加え、両グループの画面と手がかりが独立し深い連動が不足する課題を共有し、次の改善方針を議論しました。"
            }
          ],
          archiveTitle: "共創ストーリーボード記録（全8場面 · SK01–SK08）",
          archiveSub: "Actual participant drawings from the 4-hour pilot — 4 color-coded pens negotiating peaceful vs. uncanny perceptions in English.",
          sketches: [
            { src: "assets/p03-sk01.png", title: "SK01 · 王冠と青銅の異形", sub: "Crown & Bronze" },
            { src: "assets/p03-sk02.png", title: "SK02 · 港町と灰色の空", sub: "Port Town & Sky" },
            { src: "assets/p03-sk03.png", title: "SK03 · 赤いバスと魚人", sub: "Red Bus & Fish-Men" },
            { src: "assets/p03-sk04.png", title: "SK04 · 老人と冷たい風", sub: "Old Man & Cold Wind" },
            { src: "assets/p03-sk05.png", title: "SK05 · 西部の町と廃墟", sub: "Western Town & Ruins" },
            { src: "assets/p03-sk06.png", title: "SK06 · 白い家と石の儀式", sub: "House & Stone Ritual" },
            { src: "assets/p03-sk07.png", title: "SK07 · 商店と青白い店員", sub: "Store & Pale Seller" },
            { src: "assets/p03-sk08.png", title: "SK08 · 夜の街と窓の影", sub: "Night & Windows" }
          ]
        },
        sec03: {
          title: "Outcome",
          sub: "到達点と振り返り",
          thesis: "初回実践の手応えと、\n組を越えた深い交流への課題。",
          body: [
            "第1回多文化ワークショップでは、初対面の集団でありながら気まずい沈黙に陥らず、自発的な助け合いと継続的な対話が生まれました。参加者からも「4時間の活動でも全く退屈を感じなかった」「他の人の表現を見て自然と新しいアイデアが湧いてきた」といった良好なフィードバックが得られました。",
            "一方で測定条件は限定的であり、振り返りでは「両グループの画面と手がかりが独立しており、グループを越えた深いインタラクションが不足している」という具体的な課題も浮き彫りになりました。今後はルール構造の改善と対面でのフィールドワークを通じ、持続可能な共創体験の設計へと検証を深めていきます。"
          ],
          nextRoute: "project-01",
          nextMain: "最初の実践を見る：広東語学習アプリ",
          nextSub: "Back to Stage 01 · Language Learning"
        }
      }
    }
  },

  en: {
    meta: {
      langAttr: "en",
      title: "LIN WEIKAI — Community & Co-creation Portfolio",
      copiedToast: "Copied email address: yuki.fmba@gmail.com",
      zoomHint: "Click to expand"
    },
    cv: {
      kicker: "PROFILE & RESEARCH DIRECTION",
      summary: "Raised in Guangdong, I explore how differences in language and culture shape human connection—evolving from language-learning UI/UX and tangible NFC + AR prototypes to participatory intercultural co-creation workshops.",
      cert: {
        src: "assets/jlpt-n1-cert.jpg",
        title: "Japanese-Language Proficiency Test (JLPT) N1 Certificate of Result and Scores",
        caption: "July 2023 · Passed (Total Score 104 / 180)"
      },
      rows: [
        { label: "Education", value: "Beijing Normal University · Digital Media Technology (Graduated 2022)" },
        { label: "Research Focus", value: "Designing spaces, rules, and media that support intercultural dialogue and participatory co-creation" },
        { label: "Three Practices", value: "01 Cantonese Learning App UI/UX → 02 NFC + AR Prototype → 03 Intercultural Co-creation Workshop (Pilot)" },
        { label: "Field Record", value: "Face-to-face dialogues and tablet-assisted visual storytelling at M+ Museum, Hong Kong" },
        { label: "Languages", value: "Japanese ({JLPT_N1}) / English / Chinese (Mandarin & Cantonese)", certLabel: "JLPT N1", certHint: "Certificate" },
        { label: "Contact", value: "yuki.fmba@gmail.com", isEmail: true }
      ]
    },
    home: {
      markers: {
        s1: { num: "01", title: "ATTENTION", sub: "Meet" },
        s2: { num: "02", title: "WHY IT\nMATTERS", sub: "Context" },
        s3: { num: "03", title: "RESEARCH\nMAP", sub: "Overview" },
        s4: { num: "04", title: "CO-DESIGN\nIN PRACTICE", sub: "Field & Pilot" },
        s5: { num: "05", title: "FUTURE\nVISION", sub: "Looking Ahead" }
      },
      hero: {
        kicker: "PARTICIPATORY DESIGN / INTERCULTURAL DIALOGUE",
        title: "COMMUNITY &\nCO-CREATION",
        thesis: "Beyond language & culture,\nopening dialogue and co-creation.",
        desc: "From language learning to intercultural dialogue and co-creation.\nStarting from shared interests, I explore spaces and formats where people of diverse backgrounds express themselves and create together.",
        ctaMain: "Explore the three projects",
        ctaSub: "Stage 01 – 03 overview",
        handwritten: "People,\n Cultures,\n  Experiences.\nTogether.",
        keywords: ["PEOPLE", "LANGUAGES", "DIALOGUE", "CO-CREATION"]
      },
      why: {
        question: "Opening equal entryways\nto dialogue & co-creation\nin a shared society.",
        body: [
          "Growing up in Guangdong sparked my interest in how differences in language and culture shape human connection.",
          "As Japan becomes increasingly multicultural, support must go beyond daily-life information toward equal opportunities to share experiences and take part. Starting from shared interests, I explore the conditions that sustain dialogue and co-creation."
        ],
        stats: [
          { value: "4.28", unit: "M", label: "Foreign residents in Japan", period: "As of June 2026" },
          { value: "195", unit: "", label: "Nationalities & regions", period: "June 2026 · Excl. stateless" },
          { value: "+3.8", unit: "%", label: "Growth since end of 2025", period: "End of 2025 → June 2026" }
        ],
        sourceText: "Source: Immigration Services Agency of Japan · June 2026 (Fig. 1: Resident trend / Fig. 2: Nationality share) ↗",
        sourceUrl: "https://www.moj.go.jp/isa/publications/press/13_00070.html",
        fig1Alt: "Fig. 1 Foreign resident population trend in Japan (Immigration Services Agency, June 2026)",
        fig2Alt: "Fig. 2 Foreign resident share by nationality and region (Immigration Services Agency, June 2026)"
      },
      map: {
        title: "Deepening the inquiry through three practices.",
        desc: "How can design support participation and dialogue across languages and cultures?\nLanguage learning → Tangible interaction → Person-to-person dialogue & co-creation.",
        ctaMain: "Start with Project 03",
        ctaSub: "Dialogue & Co-creation pilot",
        nodes: [
          {
            id: "project-01",
            num: "01",
            title: "Language\nLearning",
            sub: "Cantonese App",
            img: "assets/map-01-app.png",
            imgAlt: "Cantonese Learning App UI prototype",
            highlight: false
          },
          {
            id: "project-02",
            num: "02",
            title: "Tangible\nInteraction",
            sub: "NFC + AR\nPrototype",
            img: "assets/map-02-ar.png",
            imgAlt: "NFC + AR language learning prototype",
            highlight: false
          },
          {
            id: "project-03",
            num: "03",
            title: "Dialogue &\nCo-creation",
            sub: "Intercultural\nWorkshop",
            img: "assets/map-03-workshop.png",
            imgAlt: "Intercultural co-creation workshop sketch record",
            highlight: true
          }
        ],
        steps: [
          { main: "Beyond screen-only limits", sub: "Screen → physical context" },
          { main: "From objects to people", sub: "Interaction → participation" },
          { main: "Cross-group interaction", sub: "Iterate & evaluate" }
        ],
        mobileSummary: [
          "From screen-only limits to tangible media, and from human–object experiences to active human-to-human participation.",
          "Next challenge: deepening cross-group interaction in future iterations."
        ]
      },
      practice: {
        bigTitle: "FROM DIALOGUE\nTO CO-CREATION.",
        wsTitle: "Sketching, speaking, and growing a shared story.",
        wsBody: "Using shared interests as an entryway, I designed and ran a 4-hour mystery-game pilot workshop. By preparing illustrated rules, clue cards, and shared Figma × Magma canvases, participants sketched, spoke, and responded in turns—turning co-created stories and reflections into questions on deepening cross-group interaction.",
        wsCaption: "WORKSHOP RECORD · Collaborative sketching across Figma & Magma shared canvases",
        mplusKicker: "FIELD PRACTICE · M+ / HONG KONG",
        mplusTitle: "Turning lived encounters into drawings and words.",
        mplusBody: [
          "At M+ Museum in Hong Kong, I spoke with participants who had studied abroad about new encounters and exchanges with locals during study and travel.",
          "Participants expressed what they discovered through drawings and words. I prepared a visual prompt format and assisted with tablet sketching so they could recall and articulate their experiences freely."
        ],
        mplusActivities: "Face-to-face dialogue · Experience reflection · Co-creation"
      },
      future: {
        visionOverlay: "More\nInclusive\nFutures.",
        thesis: "Toward everyday spaces where\ndiverse people participate equally.",
        body: [
          "Guided by equal participation in a multicultural society, I explore how people from different linguistic and cultural backgrounds can share experiences, understand one another, and engage in local community life together.",
          "Starting from shared interests, I aim to combine storytelling, sketching, physical artifacts, and digital media while co-adjusting rules and pacing with participants."
        ],
        ctaMain: "Explore co-creation in practice",
        ctaSub: "Project 03 · Dialogue & Co-creation",
        expKicker: "DESIGN EXPLORATIONS",
        explorations: [
          { title: "01 · Multicultural Understanding", body: "Co-creating stories and drawings from shared interests." },
          { title: "02 · Equal Participation Beyond Language", body: "Combining drawing, text, and physical media so everyone expresses at their own pace." },
          { title: "03 · Community Engagement & Continuity", body: "Exploring with participants how shared artifacts and relationships endure." }
        ],
        expNote: "Directions to explore and refine together with participants."
      }
    },
    projects: {
      "project-01": {
        backLabel: "← All Projects",
        num: "01",
        title: "Language Learning",
        subtitle: "Cantonese Learning App · UI/UX Prototype",
        tags: ["UI/UX Prototype", "Mobile Learning", "Stage 01 · Research"],
        summary: "Stage 01 began with an early inquiry into language learning—designing a mobile UI/UX prototype for learning Cantonese through everyday cultural contexts. Confronting the limits of screen-only interaction became the turning point toward tangible media (Project 02).",
        banner: [
          { src: "assets/p01-hk-1.jpg", alt: "Mong Kok Hong Kong street signs" },
          { src: "assets/p01-hk-2.jpg", alt: "Nathan Road Hong Kong night view" },
          { src: "assets/p01-hk-3.jpg", alt: "Chungking Mansions Hong Kong street", wide: true },
          { src: "assets/p01-hk-4.jpg", alt: "Hong Kong neon signage alley" }
        ],
        sec01: {
          title: "Background",
          sub: "Context",
          thesis: "Starting from \"how to learn a language,\"\nexploring everyday cultural entryways.",
          body: [
            "Growing up in Guangdong amid coexisting languages and cultures, my initial inquiry focused on how languages can be learned more effectively.",
            "Preliminary findings showed out-of-school learning leans heavily on mobile apps, so I prototyped a Cantonese mobile learning UI/UX. Beyond rote flashcards, it frames learning around everyday greetings, Cantopop, and cha chaan teng cafe dialogues."
          ],
          surveyKicker: "PRELIMINARY DATA · RESEARCH PLAN FIG. 2",
          surveyTitle: "Cantonese Usage Among Youth (Under 18)",
          surveyStats: [
            { value: "56%", main: "Non-local share in Guangzhou", sub: "Demographic shift" },
            { value: "26%", main: "Youth native Cantonese speakers", sub: "Generational decline" },
            { value: "66%", main: "Willingness to learn", sub: "Latent motivation" },
            { value: "77%", main: "Preference for mobile apps", sub: "Out-of-school channel" }
          ]
        },
        sec02: {
          title: "Process",
          sub: "UI Architecture",
          phones: [
            { src: "assets/p01-ui-1.png", label: "01 / Daily Greetings & Entry", sub: "Home & daily greeting UI" },
            { src: "assets/p01-ui-2.png", label: "02 / Jyutping & Pronunciation", sub: "Phrase & pronunciation UI" },
            { src: "assets/p01-ui-3.png", label: "03 / Situational AI Dialogue", sub: "AI role-play screen concept" },
            { src: "assets/p01-ui-4.png", label: "04 / Culture Library & Progress", sub: "Culture library & progress UI" }
          ]
        },
        sec03: {
          title: "Outcome",
          sub: "Reflection",
          thesis: "From screen-only limits\nto tangible interaction.",
          body: "Purely screen-based interaction lacked the warmth and richness of real-world encounters, making it difficult to evoke deeper empathy. Replicating mature commercial app patterns also offered limited research originality. This reflection prompted the shift to physical touch and spatial context in Project 02 (NFC + AR).",
          nextRoute: "project-02",
          nextMain: "Next: Project 02 · NFC + AR",
          nextSub: "Tangible Interaction Prototype"
        }
      },
      "project-02": {
        backLabel: "← All Projects",
        num: "02",
        title: "Tangible Interaction",
        subtitle: "NFC + AR Language Learning Prototype",
        tags: ["NFC + AR", "Tangible Media", "Stage 02 · Prototyping"],
        summary: "Stage 02 moved beyond screen-only interaction by prototyping a tactile NFC card + smartphone AR language learning experience. Testing its potential and limits became the pivot from human–object interaction to direct person-to-person participatory design (Project 03).",
        banner: [
          { src: "assets/p02-banner-1.jpg", alt: "Everyday cafe mobile AR language experience" },
          { src: "assets/p02-banner-2.jpg", alt: "Japanese neighborhood street bakery mobile AR experience" },
          { src: "assets/p02-banner-3.jpg", alt: "Desk card and houseplant mobile AR overlay" }
        ],
        sec01: {
          title: "Background",
          sub: "Context",
          thesis: "Moving beyond cold screens\nto tactile, spatial learning.",
          body: [
            "Stage 01 revealed that purely digital tapping lacked the warmth of real encounters and struggled to cultivate empathy. Broadening the scope to English and Japanese, I explored how physical-space media could reshape learning.",
            "Prior literature (Suzuki, 2025) also suggests that physical, face-to-face engagement elicits stronger empathy and agency than online-only formats. Building on this insight, I focused on combining tactile NFC cards with smartphone AR overlays."
          ],
          illustration: "assets/p02-undraw-ar.svg",
          illustrationAlt: "Augmented Reality mobile spatial interaction illustration"
        },
        sec02: {
          title: "Process",
          sub: "Prototype Flow",
          phones: [
            { src: "assets/p02-ui-1.png", label: "01 / Home · NFC & AR Entry", sub: "Home · NFC Tap & Camera Scan" },
            { src: "assets/p02-ui-2.png", label: "02 / Scenario Decks", sub: "Scenario vocabulary decks" },
            { src: "assets/p02-ui-3.png", label: "03 / Saved Words Review", sub: "Saved words & review list" },
            { src: "assets/p02-ui-4.png", label: "04 / Live AR Object Scan", sub: "Contextual AR object scan" }
          ]
        },
        sec03: {
          title: "Outcome",
          sub: "Reflection",
          photo: "assets/p02-outcome-nfc.jpg",
          photoAlt: "Physical ornate NFC vocabulary card (opulent) paired with smartphone prototype",
          thesis: "From human–object experience\nto human-to-human participatory design.",
          body: [
            "Tapping an NFC card revealed contextual scenes and meanings in AR, receiving encouraging initial feedback for its tactile quality. Yet while NFC + AR enriched the experience, it remained confined to human–object interaction.",
            "Recognizing that authentic intercultural empathy and learner agency require direct human-to-human participation, I shifted the methodological core to participatory co-design in Project 03."
          ],
          nextRoute: "project-03",
          nextMain: "Next: Project 03 · Intercultural Workshop",
          nextSub: "Dialogue & Co-creation Pilot"
        }
      },
      "project-03": {
        backLabel: "← All Projects",
        bannerCredit: "CO-CREATED STORYBOARD ARCHIVE · 4-HOUR PILOT CANVAS",
        num: "03",
        title: "Dialogue & Co-creation",
        subtitle: "Intercultural Co-creation Workshop",
        tags: ["Participatory Design", "Co-creation", "Stage 03 · Main Research"],
        summary: "Stage 03 is the core practice: moving beyond human–object interaction so people from diverse cultural backgrounds meet directly and co-create stories around shared interests. Using storyboards and turn-taking as scaffolding, it tests the conditions that spark natural dialogue and mutual support among first-time intercultural groups.",
        banner: [
          { src: "assets/p03-sk02.png", alt: "SK02 Harbor Town & Gray Sky" },
          { src: "assets/p03-sk01.png", alt: "SK01 Bronze Crown & Creature" },
          { src: "assets/p03-sk03.png", alt: "SK03 Red Bus & Deep Ones" },
          { src: "assets/p03-sk05.png", alt: "SK05 Western Town & Ruins" }
        ],
        sec01: {
          title: "Background",
          sub: "Context",
          thesis: "Without forcing rigid goals, creating\nconditions for natural dialogue & co-creation.",
          body: [
            "Stages 01–02 showed that deep intercultural empathy requires direct human-to-human participation. Yet early tests revealed that overly prescriptive rules made participants passive—feeling as if they were merely completing homework.",
            "Prior studies note that turn-taking creates cognitive breathing room that lowers expressive anxiety (Sükuti, 2025), and that the designer's role is not to dictate goals but to cultivate favorable conditions for exchange (Mori, 2025). This research applies those principles to a temporary intercultural group."
          ],
          brainstorm: {
            src: "assets/p03-brainstorm.jpg",
            pill: "BRAINSTORMING · Early Chinese Notes (Translated)",
            overlays: [
              { title: "PINK NOTES · Co-creation Concepts", en: "Role-play for empathy · Bottom-up agency · Story co-creation via CJM", jp: "Empathy via role-play · Visualizing dialogue" },
              { title: "PURPLE NOTES · 4 Relationship Modes", en: "Character · I (Daily life) · WE (Connection) · Connect (Rebuilding ties)", jp: "Role setup → Daily life → Connection → Rebuilding ties" }
            ],
            captionJp: "Summary of early Chinese brainstorming stickies: participatory design, role-play empathy, and 4 draft relationship modes.",
            captionEn: "Early Chinese sticky-note brainstorm translated: empathy via role-play, bottom-up agency, and four draft relationship modes (Character / I / WE / Connect)."
          }
        },
        sec02: {
          title: "Process",
          sub: "Co-creation Process",
          cards: [
            {
              src: "assets/p03-process-1-creation.jpg",
              pill: "WORKSHOP CREATION · Design Board (Translated)",
              overlayMode: "right-stack",
              overlays: [
                { title: "THEME · Shared Interest", en: "Cthulhu mystery & deduction (\"We all love Cthulhu\")", jp: "Shared conversation starter chosen by participants" },
                { title: "ASYMMETRIC TABOO · Rule Design (ver.3)", en: "Simulates cultural shock via asymmetric perception & banned words — encouraging circumlocution and active discussion.", jp: "Triggers paraphrasing and negotiation." }
              ],
              step: "01 / Preparation · Shared Interest & Asymmetric Rules",
              enTitle: "Workshop Creation · Unspeakable Fragments (Asymmetric Concept)",
              desc: "Starting from participants' shared love of Cthulhu mysteries and deduction, I designed the co-creation game \"Unspeakable Fragments.\" Banned words and asymmetric perception rules intentionally prompt paraphrasing, visual clues, and active discussion."
            },
            {
              src: "assets/p03-process-2-rules.png",
              pill: "RULE COMIC · Hand-drawn Illustrated Rules (Translated)",
              overlayMode: "right-box",
              overlays: [
                {
                  title: "RULE TRANSLATION · Chinese Margin Notes",
                  en: "Deduce the true story from image & word clues:\n• TRUE file: cannot draw/write hints literally\n• FAKE file: no drawing restrictions\n• Keywords must be written in English",
                  jp: "Players use creative visual metaphors & English phrasing."
                }
              ],
              step: "02 / Illustrated Storyboard & Asymmetric Rules",
              enTitle: "Illustrated Asymmetric Rules · TRUE vs FAKE Files",
              desc: "Hand-drawn comics make the mechanics intuitive without dense manuals. TRUE-file players cannot draw or write clues literally and must use indirect visual metaphors, while FAKE-file players face no restrictions—and English-only keywords spark creative negotiation."
            },
            {
              src: "assets/p03-process-3-live.jpg",
              pill: "LIVE CO-CREATION · Figma (Clue Boards) × Magma (Live Sketching)",
              overlayMode: "bottom-bar",
              overlays: [
                {
                  title: "SHARED ENVIRONMENT · Live Dual-Tool Setup",
                  en: "Left: personal clue boards (Figma) · Right: live multi-user sketching with English keywords (Magma)",
                  jp: "4 color-coded pens + English notes layered live in turn-taking rounds"
                }
              ],
              step: "03 / 4-Hour Pilot on Figma × Magma Shared Canvas",
              enTitle: "4-Hour Pilot · Real-time Shared Canvas & Turn-taking",
              desc: "The first pilot workshop ran for 4 hours. Checking personal clues on Figma (left), participants took turns layering 4 color-coded pens and English keywords on Magma (right), collaboratively building and debating the mystery."
            },
            {
              src: "assets/p03-process-4-voice.png",
              pill: "VOICE REVIEW · Post-Workshop Voice Debrief (5 Participants)",
              overlayMode: "voice-card",
              findingJp: "Key Finding (Fig. 7): Separate canvases & clues limited deeper cross-group interaction.",
              findingEn: "Participant proposals (SAN linkage, stroke limits, sub-stories) are queued for the next iteration.",
              step: "04 / Participant Debrief & Next-Iteration Findings",
              enTitle: "Participant Voice Review & Iteration Findings",
              desc: "Immediately after the pilot, 5 participants joined a voice review. Alongside strong engagement (\"never felt bored even across 4 hours\"), we identified that separate group canvases limited cross-group interaction and discussed participant proposals for the next iteration."
            }
          ],
          archiveTitle: "Co-created Storyboard Archive (All 8 Scenes · SK01–SK08)",
          archiveSub: "Actual participant drawings from the 4-hour pilot — 4 color-coded pens negotiating peaceful vs. uncanny perceptions in English.",
          sketches: [
            { src: "assets/p03-sk01.png", title: "SK01 · Bronze Crown & Creature", sub: "Crown & Bronze" },
            { src: "assets/p03-sk02.png", title: "SK02 · Harbor Town & Gray Sky", sub: "Port Town & Sky" },
            { src: "assets/p03-sk03.png", title: "SK03 · Red Bus & Deep Ones", sub: "Red Bus & Fish-Men" },
            { src: "assets/p03-sk04.png", title: "SK04 · Old Man & Cold Wind", sub: "Old Man & Cold Wind" },
            { src: "assets/p03-sk05.png", title: "SK05 · Western Town & Ruins", sub: "Western Town & Ruins" },
            { src: "assets/p03-sk06.png", title: "SK06 · White House & Stone Ritual", sub: "House & Stone Ritual" },
            { src: "assets/p03-sk07.png", title: "SK07 · Shop & Pale Seller", sub: "Store & Pale Seller" },
            { src: "assets/p03-sk08.png", title: "SK08 · Night Town & Window Shadows", sub: "Night & Windows" }
          ]
        },
        sec03: {
          title: "Outcome",
          sub: "Reflection",
          thesis: "Encouraging pilot engagement,\nand the next challenge of cross-group depth.",
          body: [
            "In the first intercultural pilot, a group of strangers avoided awkward silence and sustained spontaneous mutual support and dialogue. Participants shared positive feedback—noting they \"never felt bored even across 4 hours\" and \"seeing others' drawings naturally sparked new ideas.\"",
            "However, measurement conditions were limited, and debriefing surfaced a clear gap: because the two groups' canvases and clues stayed independent, cross-group interaction remained shallow. Next iterations will refine the rule structure and move into face-to-face fieldwork to test sustainable co-creation."
          ],
          nextRoute: "project-01",
          nextMain: "Back to Stage 01 · Language Learning",
          nextSub: "Cantonese App UI/UX Prototype"
        }
      }
    }
  }
};
