"use client";

import { useState, useMemo } from "react";

// ── All 25 Lessons ─────────────────────────────────────────────
const LESSONS = [
  {
    id: 1, title: "Lesson 1", subtitle: "Introductions & People", emoji: "👋",
    words: [
      { r: "わたし", k: "", e: "I, me" }, { r: "わたしたち", k: "", e: "we, us" },
      { r: "あなた", k: "", e: "you" }, { r: "あのひと", k: "あの人", e: "that person, he/she" },
      { r: "みなさん", k: "皆さん", e: "everyone" }, { r: "〜さん", k: "", e: "Mr. / Ms. (polite suffix)" },
      { r: "せんせい", k: "先生", e: "teacher" }, { r: "がくせい", k: "学生", e: "student" },
      { r: "かいしゃいん", k: "会社員", e: "company employee" }, { r: "ぎんこういん", k: "銀行員", e: "bank employee" },
      { r: "いしゃ", k: "医者", e: "doctor" }, { r: "けんきゅうしゃ", k: "研究者", e: "researcher" },
      { r: "エンジニア", k: "", e: "engineer" }, { r: "だいがく", k: "大学", e: "university" },
      { r: "びょういん", k: "病院", e: "hospital" }, { r: "だれ", k: "", e: "who" },
      { r: "〜さい", k: "〜歳", e: "~ years old" }, { r: "はい", k: "", e: "yes" },
      { r: "いいえ", k: "", e: "no" }, { r: "はじめまして", k: "初めまして", e: "nice to meet you" },
      { r: "どうぞよろしく", k: "", e: "pleased to meet you" },
      { r: "アメリカ", k: "", e: "America (USA)" }, { r: "イギリス", k: "", e: "England (UK)" },
      { r: "インド", k: "", e: "India" }, { r: "かんこく", k: "韓国", e: "South Korea" },
      { r: "ちゅうごく", k: "中国", e: "China" }, { r: "ドイツ", k: "", e: "Germany" },
      { r: "にほん", k: "日本", e: "Japan" }, { r: "フランス", k: "", e: "France" },
      { r: "ブラジル", k: "", e: "Brazil" },
    ]
  },
  {
    id: 2, title: "Lesson 2", subtitle: "Objects & Things", emoji: "📦",
    words: [
      { r: "これ", k: "", e: "this (near speaker)" }, { r: "それ", k: "", e: "that (near listener)" },
      { r: "あれ", k: "", e: "that over there" }, { r: "ほん", k: "本", e: "book" },
      { r: "じしょ", k: "辞書", e: "dictionary" }, { r: "ざっし", k: "雑誌", e: "magazine" },
      { r: "しんぶん", k: "新聞", e: "newspaper" }, { r: "ノート", k: "", e: "notebook" },
      { r: "めいし", k: "名刺", e: "business card" }, { r: "えんぴつ", k: "鉛筆", e: "pencil" },
      { r: "ボールペン", k: "", e: "ballpoint pen" }, { r: "かぎ", k: "", e: "key" },
      { r: "とけい", k: "時計", e: "watch, clock" }, { r: "かさ", k: "傘", e: "umbrella" },
      { r: "かばん", k: "", e: "bag, briefcase" }, { r: "テレビ", k: "", e: "TV, television" },
      { r: "ラジオ", k: "", e: "radio" }, { r: "カメラ", k: "", e: "camera" },
      { r: "コンピューター", k: "", e: "computer" }, { r: "じどうしゃ", k: "自動車", e: "car, automobile" },
    ]
  },
  {
    id: 3, title: "Lesson 3", subtitle: "Places & Locations", emoji: "📍",
    words: [
      { r: "ここ", k: "", e: "here, this place" }, { r: "そこ", k: "", e: "there, that place" },
      { r: "あそこ", k: "", e: "over there" }, { r: "どこ", k: "", e: "where" },
      { r: "きょうしつ", k: "教室", e: "classroom" }, { r: "しょくどう", k: "食堂", e: "cafeteria" },
      { r: "じむしょ", k: "事務所", e: "office" }, { r: "かいぎしつ", k: "会議室", e: "conference room" },
      { r: "うけつけ", k: "受付", e: "reception, front desk" }, { r: "ロビー", k: "", e: "lobby" },
      { r: "へや", k: "部屋", e: "room" }, { r: "トイレ", k: "お手洗い", e: "toilet, restroom" },
      { r: "エレベーター", k: "", e: "elevator" }, { r: "くに", k: "国", e: "country" },
      { r: "かいしゃ", k: "会社", e: "company" }, { r: "うち", k: "", e: "home, house" },
      { r: "でんわ", k: "電話", e: "telephone" }, { r: "くつ", k: "靴", e: "shoes" },
      { r: "ネクタイ", k: "", e: "necktie" }, { r: "うりば", k: "売り場", e: "sales floor" },
    ]
  },
  {
    id: 4, title: "Lesson 4", subtitle: "Time & Daily Schedule", emoji: "⏰",
    words: [
      { r: "おきます", k: "起きます", e: "wake up, get up" }, { r: "ねます", k: "寝ます", e: "sleep, go to bed" },
      { r: "はたらきます", k: "働きます", e: "work" }, { r: "やすみます", k: "休みます", e: "rest, take a day off" },
      { r: "べんきょうします", k: "勉強します", e: "study" }, { r: "おわります", k: "終わります", e: "end, finish" },
      { r: "いま", k: "今", e: "now" }, { r: "はん", k: "半", e: "half (e.g. 3:30)" },
      { r: "ごぜん", k: "午前", e: "a.m., morning" }, { r: "ごご", k: "午後", e: "p.m., afternoon" },
      { r: "あさ", k: "朝", e: "morning" }, { r: "ひる", k: "昼", e: "noon, midday" },
      { r: "ばん", k: "晩", e: "evening, night" }, { r: "きのう", k: "昨日", e: "yesterday" },
      { r: "きょう", k: "今日", e: "today" }, { r: "あした", k: "明日", e: "tomorrow" },
      { r: "けさ", k: "今朝", e: "this morning" }, { r: "こんばん", k: "今晩", e: "tonight" },
      { r: "やすみ", k: "休み", e: "holiday, day off" }, { r: "から", k: "", e: "from ~" },
      { r: "まで", k: "", e: "until ~, to ~" },
    ]
  },
  {
    id: 5, title: "Lesson 5", subtitle: "Going, Coming & Returning", emoji: "🚆",
    words: [
      { r: "いきます", k: "行きます", e: "go" }, { r: "きます", k: "来ます", e: "come" },
      { r: "かえります", k: "帰ります", e: "return, go home" }, { r: "がっこう", k: "学校", e: "school" },
      { r: "デパート", k: "", e: "department store" }, { r: "スーパー", k: "", e: "supermarket" },
      { r: "えき", k: "駅", e: "station" }, { r: "ひこうき", k: "飛行機", e: "airplane" },
      { r: "でんしゃ", k: "電車", e: "train (electric)" }, { r: "ちかてつ", k: "地下鉄", e: "subway" },
      { r: "しんかんせん", k: "新幹線", e: "Shinkansen, bullet train" }, { r: "バス", k: "", e: "bus" },
      { r: "タクシー", k: "", e: "taxi" }, { r: "じてんしゃ", k: "自転車", e: "bicycle" },
      { r: "あるいて", k: "歩いて", e: "on foot, walking" }, { r: "いつ", k: "", e: "when" },
      { r: "せんしゅう", k: "先週", e: "last week" }, { r: "こんしゅう", k: "今週", e: "this week" },
      { r: "らいしゅう", k: "来週", e: "next week" }, { r: "せんげつ", k: "先月", e: "last month" },
      { r: "こんげつ", k: "今月", e: "this month" }, { r: "らいげつ", k: "来月", e: "next month" },
    ]
  },
  {
    id: 6, title: "Lesson 6", subtitle: "Food, Drink & Activities", emoji: "🍜",
    words: [
      { r: "たべます", k: "食べます", e: "eat" }, { r: "のみます", k: "飲みます", e: "drink" },
      { r: "みます", k: "見ます", e: "see, watch, look" }, { r: "ききます", k: "聞きます", e: "listen, hear" },
      { r: "よみます", k: "読みます", e: "read" }, { r: "かきます", k: "書きます", e: "write" },
      { r: "かいます", k: "買います", e: "buy" }, { r: "します", k: "", e: "do" },
      { r: "ごはん", k: "", e: "rice, meal" }, { r: "あさごはん", k: "朝ごはん", e: "breakfast" },
      { r: "ひるごはん", k: "昼ごはん", e: "lunch" }, { r: "ばんごはん", k: "晩ごはん", e: "dinner" },
      { r: "パン", k: "", e: "bread" }, { r: "にく", k: "肉", e: "meat" },
      { r: "さかな", k: "魚", e: "fish" }, { r: "やさい", k: "野菜", e: "vegetables" },
      { r: "くだもの", k: "果物", e: "fruit" }, { r: "みず", k: "水", e: "water" },
      { r: "おちゃ", k: "お茶", e: "tea (general)" }, { r: "ビール", k: "", e: "beer" },
      { r: "えいが", k: "映画", e: "movie, film" }, { r: "てがみ", k: "手紙", e: "letter" },
      { r: "レストラン", k: "", e: "restaurant" }, { r: "いつも", k: "", e: "always" },
      { r: "ときどき", k: "時々", e: "sometimes" },
    ]
  },
  {
    id: 7, title: "Lesson 7", subtitle: "Giving, Receiving & Tools", emoji: "🎁",
    words: [
      { r: "きります", k: "切ります", e: "cut" }, { r: "おくります", k: "送ります", e: "send" },
      { r: "あげます", k: "", e: "give (to someone else)" }, { r: "もらいます", k: "", e: "receive" },
      { r: "かします", k: "貸します", e: "lend" }, { r: "かります", k: "借ります", e: "borrow" },
      { r: "おしえます", k: "教えます", e: "teach" }, { r: "ならいます", k: "習います", e: "learn, practice" },
      { r: "かけます", k: "", e: "call (on the phone)" }, { r: "て", k: "手", e: "hand" },
      { r: "はし", k: "", e: "chopsticks" }, { r: "スプーン", k: "", e: "spoon" },
      { r: "ナイフ", k: "", e: "knife" }, { r: "フォーク", k: "", e: "fork" },
      { r: "はさみ", k: "", e: "scissors" }, { r: "パソコン", k: "", e: "personal computer" },
      { r: "パンチ", k: "", e: "hole punch" }, { r: "ホッチキス", k: "", e: "stapler" },
      { r: "セロテープ", k: "", e: "scotch tape" }, { r: "けしゴム", k: "消しゴム", e: "eraser" },
      { r: "かみ", k: "紙", e: "paper" }, { r: "はな", k: "花", e: "flower" },
      { r: "シャツ", k: "", e: "shirt" }, { r: "プレゼント", k: "", e: "gift, present" },
      { r: "にもつ", k: "荷物", e: "luggage, package" }, { r: "おかね", k: "お金", e: "money" },
      { r: "きっぷ", k: "切符", e: "ticket" }, { r: "クリスマス", k: "", e: "Christmas" },
    ]
  },
  {
    id: 8, title: "Lesson 8", subtitle: "Adjectives: な & い", emoji: "✨",
    words: [
      { r: "ハンサム[な]", k: "", e: "handsome" }, { r: "きれい[な]", k: "", e: "beautiful, clean" },
      { r: "しずか[な]", k: "静か[な]", e: "quiet" }, { r: "にぎやか[な]", k: "", e: "lively, bustling" },
      { r: "ゆうめい[な]", k: "有名[な]", e: "famous" }, { r: "しんせつ[な]", k: "親切[な]", e: "kind, friendly" },
      { r: "げんき[な]", k: "元気[な]", e: "healthy, energetic" }, { r: "べんり[な]", k: "便利[な]", e: "convenient" },
      { r: "おおきい", k: "大きい", e: "big, large" }, { r: "ちいさい", k: "小さい", e: "small, little" },
      { r: "あたらしい", k: "新しい", e: "new" }, { r: "ふるい", k: "古い", e: "old (for things)" },
      { r: "いい", k: "", e: "good" }, { r: "わるい", k: "悪い", e: "bad" },
      { r: "あつい", k: "暑い", e: "hot (weather)" }, { r: "さむい", k: "寒い", e: "cold (weather)" },
      { r: "むずかしい", k: "難しい", e: "difficult" }, { r: "やさしい", k: "易しい", e: "easy" },
      { r: "たかい", k: "高い", e: "expensive, tall, high" }, { r: "やすい", k: "安い", e: "cheap" },
      { r: "おもしろい", k: "", e: "interesting, fun" }, { r: "おいしい", k: "", e: "delicious, tasty" },
      { r: "いそがしい", k: "忙しい", e: "busy" }, { r: "たのしい", k: "楽しい", e: "fun, enjoyable" },
      { r: "しろい", k: "白い", e: "white" }, { r: "くろい", k: "黒い", e: "black" },
      { r: "あかい", k: "赤い", e: "red" }, { r: "あおい", k: "青い", e: "blue" },
      { r: "さくら", k: "桜", e: "cherry blossom" }, { r: "やま", k: "山", e: "mountain" },
    ]
  },
  {
    id: 9, title: "Lesson 9", subtitle: "Likes, Skills & Hobbies", emoji: "🎵",
    words: [
      { r: "わかります", k: "", e: "understand, know" }, { r: "あります", k: "", e: "have (possession)" },
      { r: "すき[な]", k: "好き[な]", e: "like, fond of" }, { r: "きらい[な]", k: "嫌い[な]", e: "dislike, hate" },
      { r: "じょうず[な]", k: "上手[な]", e: "skillful, good at" }, { r: "へた[な]", k: "下手[な]", e: "unskillful, bad at" },
      { r: "りょうり", k: "料理", e: "cooking, cuisine" }, { r: "スポーツ", k: "", e: "sports" },
      { r: "おんがく", k: "音楽", e: "music" }, { r: "うた", k: "歌", e: "song" },
      { r: "コンサート", k: "", e: "concert" }, { r: "カラオケ", k: "", e: "karaoke" },
      { r: "え", k: "絵", e: "picture, painting" }, { r: "かんじ", k: "漢字", e: "kanji" },
      { r: "ひらがな", k: "", e: "hiragana" }, { r: "かたかな", k: "", e: "katakana" },
      { r: "じかん", k: "時間", e: "time" }, { r: "やくそく", k: "約束", e: "appointment, promise" },
      { r: "よく", k: "", e: "well, often" }, { r: "たくさん", k: "", e: "many, a lot" },
      { r: "すこし", k: "少し", e: "a little, few" }, { r: "どうして", k: "", e: "why" },
    ]
  },
  {
    id: 10, title: "Lesson 10", subtitle: "Existence & Directions", emoji: "🗺️",
    words: [
      { r: "あります", k: "", e: "there is/are (inanimate)" }, { r: "います", k: "", e: "there is/are (animate)" },
      { r: "いす", k: "椅子", e: "chair" }, { r: "つくえ", k: "机", e: "desk" },
      { r: "ベッド", k: "", e: "bed" }, { r: "テーブル", k: "", e: "table" },
      { r: "うえ", k: "上", e: "above, on top of" }, { r: "した", k: "下", e: "below, under" },
      { r: "まえ", k: "前", e: "in front of, before" }, { r: "うしろ", k: "後ろ", e: "behind, back" },
      { r: "みぎ", k: "右", e: "right side" }, { r: "ひだり", k: "左", e: "left side" },
      { r: "なか", k: "中", e: "inside, in" }, { r: "そと", k: "外", e: "outside" },
      { r: "となり", k: "隣", e: "next to, neighboring" }, { r: "ちかく", k: "近く", e: "near, nearby" },
      { r: "あいだ", k: "間", e: "between" }, { r: "こうえん", k: "公園", e: "park" },
      { r: "おてら", k: "お寺", e: "Buddhist temple" }, { r: "じんじゃ", k: "神社", e: "Shinto shrine" },
      { r: "おしろ", k: "お城", e: "castle" },
    ]
  },
  {
    id: 11, title: "Lesson 11", subtitle: "Counters & Post Office", emoji: "📮",
    words: [
      { r: "かかります", k: "", e: "take (time, money)" },
      { r: "ひとつ", k: "1つ", e: "one (general counter)" }, { r: "ふたつ", k: "2つ", e: "two" },
      { r: "みっつ", k: "3つ", e: "three" }, { r: "よっつ", k: "4つ", e: "four" },
      { r: "いつつ", k: "5つ", e: "five" }, { r: "むっつ", k: "6つ", e: "six" },
      { r: "ひとり", k: "1人", e: "one person" }, { r: "ふたり", k: "2人", e: "two people" },
      { r: "りんご", k: "", e: "apple" }, { r: "みかん", k: "", e: "mandarin orange" },
      { r: "サンドイッチ", k: "", e: "sandwich" }, { r: "カレーライス", k: "", e: "curry rice" },
      { r: "アイスクリーム", k: "", e: "ice cream" }, { r: "きって", k: "切手", e: "stamp (postal)" },
      { r: "はがき", k: "", e: "postcard" }, { r: "ふうとう", k: "封筒", e: "envelope" },
      { r: "そくたつ", k: "速達", e: "express mail" }, { r: "かきとめ", k: "書留", e: "registered mail" },
    ]
  },
  {
    id: 12, title: "Lesson 12", subtitle: "More Adjectives & Weather", emoji: "🌤️",
    words: [
      { r: "かんたん[な]", k: "簡単[な]", e: "simple, easy" }, { r: "ちかい", k: "近い", e: "close, near" },
      { r: "とおい", k: "遠い", e: "far, distant" }, { r: "はやい", k: "速い・早い", e: "fast, early" },
      { r: "おそい", k: "遅い", e: "slow, late" }, { r: "あたたかい", k: "暖かい", e: "warm" },
      { r: "すずしい", k: "涼しい", e: "cool (weather)" }, { r: "あまい", k: "甘い", e: "sweet" },
      { r: "からい", k: "辛い", e: "spicy, hot" }, { r: "おもい", k: "重い", e: "heavy" },
      { r: "かるい", k: "軽い", e: "light (weight)" }, { r: "きせつ", k: "季節", e: "season" },
      { r: "はる", k: "春", e: "spring" }, { r: "なつ", k: "夏", e: "summer" },
      { r: "あき", k: "秋", e: "autumn, fall" }, { r: "ふゆ", k: "冬", e: "winter" },
      { r: "てんき", k: "天気", e: "weather" }, { r: "あめ", k: "雨", e: "rain" },
      { r: "ゆき", k: "雪", e: "snow" }, { r: "くもり", k: "曇り", e: "cloudy" },
      { r: "うみ", k: "海", e: "sea, ocean" }, { r: "せかい", k: "世界", e: "world" },
    ]
  },
  {
    id: 13, title: "Lesson 13", subtitle: "Wanting & Activities", emoji: "🏊",
    words: [
      { r: "あそびます", k: "遊びます", e: "play, have fun" }, { r: "およぎます", k: "泳ぎます", e: "swim" },
      { r: "つかれます", k: "疲れます", e: "get tired" }, { r: "けっこんします", k: "結婚します", e: "get married" },
      { r: "かいものします", k: "買い物します", e: "go shopping" }, { r: "さんぽします", k: "散歩します", e: "take a walk" },
      { r: "ほしい", k: "欲しい", e: "want (to have something)" }, { r: "さびしい", k: "寂しい", e: "lonely" },
      { r: "ひろい", k: "広い", e: "wide, spacious" }, { r: "せまい", k: "狭い", e: "narrow, small (space)" },
      { r: "しやくしょ", k: "市役所", e: "city hall" }, { r: "プール", k: "", e: "swimming pool" },
      { r: "かわ", k: "川", e: "river" }, { r: "つり", k: "釣り", e: "fishing" },
      { r: "スキー", k: "", e: "skiing" }, { r: "かいぎ", k: "会議", e: "meeting, conference" },
    ]
  },
  {
    id: 14, title: "Lesson 14", subtitle: "Actions & Instructions", emoji: "📋",
    words: [
      { r: "つけます", k: "", e: "turn on (appliance)" }, { r: "けします", k: "消します", e: "turn off" },
      { r: "あけます", k: "開けます", e: "open" }, { r: "しめます", k: "閉めます", e: "close, shut" },
      { r: "いそぎます", k: "急ぎます", e: "hurry" }, { r: "まちます", k: "待ちます", e: "wait" },
      { r: "もちます", k: "持ちます", e: "hold, carry, have" }, { r: "てつだいます", k: "手伝います", e: "help (with work)" },
      { r: "はなします", k: "話します", e: "speak, talk" }, { r: "みせます", k: "見せます", e: "show" },
      { r: "はじめます", k: "始めます", e: "begin" }, { r: "エアコン", k: "", e: "air conditioner" },
      { r: "パスポート", k: "", e: "passport" }, { r: "なまえ", k: "名前", e: "name" },
      { r: "じゅうしょ", k: "住所", e: "address" }, { r: "ちず", k: "地図", e: "map" },
      { r: "しお", k: "塩", e: "salt" }, { r: "さとう", k: "砂糖", e: "sugar" },
    ]
  },
  {
    id: 15, title: "Lesson 15", subtitle: "Ongoing Actions & States", emoji: "🔄",
    words: [
      { r: "たちます", k: "立ちます", e: "stand up" }, { r: "すわります", k: "座ります", e: "sit down" },
      { r: "つかいます", k: "使います", e: "use" }, { r: "おきます", k: "置きます", e: "put, place" },
      { r: "つくります", k: "作ります", e: "make, manufacture" }, { r: "うります", k: "売ります", e: "sell" },
      { r: "しります", k: "知ります", e: "get to know, find out" }, { r: "すみます", k: "住みます", e: "live, reside" },
      { r: "しっています", k: "知っています", e: "know (a fact/person)" },
      { r: "すんでいます", k: "住んでいます", e: "live (in a place)" },
      { r: "ふく", k: "服", e: "clothes" }, { r: "せんもん", k: "専門", e: "specialty, major field" },
      { r: "はいしゃ", k: "歯医者", e: "dentist" }, { r: "どくしん", k: "独身", e: "single, unmarried" },
    ]
  },
  {
    id: 16, title: "Lesson 16", subtitle: "Transportation & Body Parts", emoji: "🚇",
    words: [
      { r: "のります", k: "乗ります", e: "ride, get on (train)" }, { r: "おります", k: "降ります", e: "get off (train)" },
      { r: "のりかえます", k: "乗り換えます", e: "transfer, change (trains)" },
      { r: "わかい", k: "若い", e: "young" }, { r: "ながい", k: "長い", e: "long" },
      { r: "みじかい", k: "短い", e: "short" }, { r: "あかるい", k: "明るい", e: "bright, light" },
      { r: "くらい", k: "暗い", e: "dark" },
      { r: "からだ", k: "体", e: "body" }, { r: "あたま", k: "頭", e: "head" },
      { r: "かみ", k: "髪", e: "hair" }, { r: "かお", k: "顔", e: "face" },
      { r: "め", k: "目", e: "eye" }, { r: "みみ", k: "耳", e: "ear" },
      { r: "くち", k: "口", e: "mouth" }, { r: "は", k: "歯", e: "tooth, teeth" },
      { r: "おなか", k: "", e: "stomach, belly" }, { r: "あし", k: "足", e: "foot, leg" },
    ]
  },
  {
    id: 17, title: "Lesson 17", subtitle: "Health, Rules & Memory", emoji: "💊",
    words: [
      { r: "おぼえます", k: "覚えます", e: "remember, memorize" }, { r: "わすれます", k: "忘れます", e: "forget" },
      { r: "なくします", k: "", e: "lose (something)" }, { r: "はらいます", k: "払います", e: "pay" },
      { r: "かえします", k: "返します", e: "return, give back" }, { r: "でかけます", k: "出かけます", e: "go out" },
      { r: "ぬぎます", k: "脱ぎます", e: "take off (clothes)" },
      { r: "たいせつ[な]", k: "大切[な]", e: "important, precious" },
      { r: "だいじょうぶ[な]", k: "大丈夫[な]", e: "okay, no problem" },
      { r: "あぶない", k: "危ない", e: "dangerous" },
      { r: "きんえん", k: "禁煙", e: "no smoking" }, { r: "かぜ", k: "", e: "cold (illness)" },
      { r: "ねつ", k: "熱", e: "fever" }, { r: "びょうき", k: "病気", e: "illness, sickness" },
      { r: "くすり", k: "薬", e: "medicine" },
    ]
  },
  {
    id: 18, title: "Lesson 18", subtitle: "Ability & Reservations", emoji: "🎹",
    words: [
      { r: "できます", k: "", e: "can, be able to" }, { r: "あらいます", k: "洗います", e: "wash" },
      { r: "ひきます", k: "弾きます", e: "play (instrument)" }, { r: "うたいます", k: "歌います", e: "sing" },
      { r: "あつめます", k: "集めます", e: "collect, gather" }, { r: "すてます", k: "捨てます", e: "throw away" },
      { r: "うんてんします", k: "運転します", e: "drive" }, { r: "よやくします", k: "予約します", e: "make a reservation" },
      { r: "ピアノ", k: "", e: "piano" }, { r: "げんきん", k: "現金", e: "cash" },
      { r: "しゅみ", k: "趣味", e: "hobby, interest" }, { r: "にっき", k: "日記", e: "diary, journal" },
      { r: "かちょう", k: "課長", e: "section chief" }, { r: "ぶちょう", k: "部長", e: "department head" },
      { r: "しゃちょう", k: "社長", e: "company president" },
    ]
  },
  {
    id: 19, title: "Lesson 19", subtitle: "Directions & Movement", emoji: "🗺️",
    words: [
      { r: "のぼります", k: "登ります", e: "climb, go up" }, { r: "おります", k: "降ります", e: "go down, descend" },
      { r: "わたります", k: "渡ります", e: "cross (a bridge)" }, { r: "まがります", k: "曲がります", e: "turn (a corner)" },
      { r: "はしります", k: "走ります", e: "run" }, { r: "あるきます", k: "歩きます", e: "walk" },
      { r: "とおります", k: "通ります", e: "pass through, go along" },
      { r: "みち", k: "道", e: "road, way" }, { r: "かど", k: "角", e: "corner (of street)" },
      { r: "しんごう", k: "信号", e: "traffic light" }, { r: "はし", k: "橋", e: "bridge" },
      { r: "バスてい", k: "バス停", e: "bus stop" }, { r: "まっすぐ", k: "", e: "straight (direction)" },
      { r: "すぐ", k: "", e: "soon, right away" }, { r: "じゅうたい", k: "渋滞", e: "traffic jam" },
      { r: "とおり", k: "通り", e: "street, avenue" },
    ]
  },
  {
    id: 20, title: "Lesson 20", subtitle: "Needs & Abstract Things", emoji: "💭",
    words: [
      { r: "いります", k: "要ります", e: "need, require" }, { r: "しらべます", k: "調べます", e: "look up, investigate" },
      { r: "なおします", k: "直します", e: "fix, repair, correct" }, { r: "きめます", k: "決めます", e: "decide" },
      { r: "はじまります", k: "始まります", e: "begin (intransitive)" }, { r: "おわります", k: "終わります", e: "end (intransitive)" },
      { r: "つきます", k: "着きます", e: "arrive (at a place)" },
      { r: "こうつう", k: "交通", e: "transportation, traffic" },
      { r: "きかい", k: "機械", e: "machine, device" }, { r: "もの", k: "物", e: "thing, object" },
      { r: "こと", k: "事", e: "thing (abstract), fact" }, { r: "おと", k: "音", e: "sound" },
      { r: "こえ", k: "声", e: "voice" }, { r: "けっか", k: "結果", e: "result" },
    ]
  },
  {
    id: 21, title: "Lesson 21", subtitle: "Opinions & Society", emoji: "💬",
    words: [
      { r: "おもいます", k: "思います", e: "think, feel, believe" }, { r: "いいます", k: "言います", e: "say" },
      { r: "かちます", k: "勝ちます", e: "win" }, { r: "まけます", k: "負けます", e: "lose (a game)" },
      { r: "むだ[な]", k: "", e: "wasteful, useless" }, { r: "ふべん[な]", k: "不便[な]", e: "inconvenient" },
      { r: "おなじ", k: "同じ", e: "same" }, { r: "すごい", k: "", e: "amazing, incredible" },
      { r: "せいじ", k: "政治", e: "politics" }, { r: "ニュース", k: "", e: "news" },
      { r: "しあい", k: "試合", e: "match, game, competition" }, { r: "アルバイト", k: "", e: "part-time job" },
      { r: "いけん", k: "意見", e: "opinion" }, { r: "ユーモア", k: "", e: "humor" },
    ]
  },
  {
    id: 22, title: "Lesson 22", subtitle: "Clothing & Appearance", emoji: "👗",
    words: [
      { r: "きます", k: "着ます", e: "wear (clothing above waist)" }, { r: "はきます", k: "", e: "wear (shoes, pants)" },
      { r: "かぶります", k: "", e: "wear (on head: hat)" }, { r: "かけます", k: "", e: "put on (glasses)" },
      { r: "うまれます", k: "生まれます", e: "be born" },
      { r: "コート", k: "", e: "coat, overcoat" }, { r: "スーツ", k: "", e: "suit" },
      { r: "セーター", k: "", e: "sweater" }, { r: "ぼうし", k: "帽子", e: "hat, cap" },
      { r: "めがね", k: "眼鏡", e: "glasses, spectacles" },
      { r: "おめでとうございます", k: "", e: "Congratulations!" },
    ]
  },
  {
    id: 23, title: "Lesson 23", subtitle: "Change & City Life", emoji: "🌆",
    words: [
      { r: "かわります", k: "変わります", e: "change (intransitive)" }, { r: "みえます", k: "見えます", e: "can see, be visible" },
      { r: "きこえます", k: "聞こえます", e: "can hear, be audible" }, { r: "ひっこします", k: "引っ越します", e: "move (house)" },
      { r: "まち", k: "町", e: "town, city" }, { r: "さいきん", k: "最近", e: "recently, lately" },
      { r: "むかし", k: "昔", e: "old times, long ago" }, { r: "まだ", k: "", e: "still, yet" },
      { r: "もう", k: "", e: "already / not anymore" }, { r: "ぜひ", k: "", e: "by all means, certainly" },
      { r: "ぜんぶ", k: "全部", e: "all, everything" }, { r: "このごろ", k: "", e: "these days, lately" },
      { r: "じつは", k: "実は", e: "actually, to tell the truth" },
    ]
  },
  {
    id: 24, title: "Lesson 24", subtitle: "Giving & Guiding Others", emoji: "🤝",
    words: [
      { r: "くれます", k: "", e: "give (to me/my in-group)" }, { r: "しょうかいします", k: "紹介します", e: "introduce" },
      { r: "あんないします", k: "案内します", e: "guide, show around" }, { r: "せつめいします", k: "説明します", e: "explain" },
      { r: "おじいさん", k: "", e: "grandfather, old man" }, { r: "おばあさん", k: "", e: "grandmother, old woman" },
      { r: "じゅんび", k: "準備", e: "preparation" }, { r: "いみ", k: "意味", e: "meaning" },
      { r: "おかし", k: "お菓子", e: "sweets, candy, snacks" }, { r: "ぜんぶ", k: "全部", e: "all, everything" },
      { r: "じぶんで", k: "自分で", e: "by oneself" },
    ]
  },
  {
    id: 25, title: "Lesson 25", subtitle: "Feelings & Conditionals", emoji: "💖",
    words: [
      { r: "よろこびます", k: "喜びます", e: "be glad, rejoice" }, { r: "おこります", k: "怒ります", e: "get angry" },
      { r: "なきます", k: "泣きます", e: "cry" }, { r: "わらいます", k: "笑います", e: "laugh, smile" },
      { r: "びっくりします", k: "", e: "be surprised" }, { r: "がっかりします", k: "", e: "be disappointed" },
      { r: "あんしんします", k: "安心します", e: "feel relieved" }, { r: "いのります", k: "祈ります", e: "pray" },
      { r: "かんしゃします", k: "感謝します", e: "be grateful, appreciate" },
      { r: "ほんとうに", k: "本当に", e: "really, truly" }, { r: "あとで", k: "", e: "later, afterwards" },
      { r: "でも", k: "", e: "but, however (casual)" }, { r: "いくら", k: "", e: "how much (price)" },
    ]
  },
];

const PHASES = [
  { label: "Foundation", lessons: [1,2,3,4,5], color: "#4a9eff" },
  { label: "Actions", lessons: [6,7,8,9,10,11], color: "#48c774" },
  { label: "Description", lessons: [12,13,14,15,16], color: "#f0a84a" },
  { label: "Advanced", lessons: [17,18,19,20,21], color: "#e8c87a" },
  { label: "Complex", lessons: [22,23,24,25], color: "#ff6b9d" },
];

function phaseOf(id: number) {
  return PHASES.find(p => p.lessons.includes(id));
}

// ── Utils ──────────────────────────────────────────────────────
function shuffle<T>(arr: T[]) { return [...arr].sort(() => Math.random() - 0.5); }
function getOptions(correct: { e: string }, pool: { e: string }[]) {
  const others = shuffle(pool.filter(w => w.e !== correct.e)).slice(0, 3);
  return shuffle([correct, ...others]);
}

// ── Styles ─────────────────────────────────────────────────────
const BASE: React.CSSProperties = {
  minHeight: "100vh",
  background: "linear-gradient(160deg, #0a0818 0%, #1a1540 40%, #0d1a2e 100%)",
  display: "flex", flexDirection: "column", alignItems: "center",
  fontFamily: "'Georgia', serif", padding: "16px",
};
const CARD = (maxW = 560): React.CSSProperties => ({
  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(232,200,122,0.2)",
  borderRadius: "20px", padding: "24px", width: "100%", maxWidth: maxW,
  boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
});
const GOLD = "#e8c87a";
const GBTN: React.CSSProperties = {
  background: "linear-gradient(135deg, #e8c87a, #f0a84a)", border: "none",
  borderRadius: "12px", padding: "11px 26px", color: "#1a1530",
  fontWeight: "bold", fontSize: "14px", cursor: "pointer",
  fontFamily: "Georgia, serif", letterSpacing: "1px",
};
const GHOST: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px", padding: "8px 16px", color: "#9090b8",
  fontSize: "12px", cursor: "pointer", fontFamily: "Georgia, serif",
};

function Header({ top, sub }: { top: string; sub: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "18px", paddingTop: "6px" }}>
      <div style={{ fontSize: "22px", letterSpacing: "6px", color: GOLD, fontWeight: "bold" }}>{top}</div>
      <div style={{ color: "#7070a0", fontSize: "11px", letterSpacing: "3px", marginTop: "3px" }}>{sub}</div>
    </div>
  );
}

// ── Screen: Lesson Map ─────────────────────────────────────────
function LessonMap({ onSelect, scores }: {
  onSelect: (lesson: typeof LESSONS[number]) => void;
  scores: Record<number, number>;
}) {
  const totalWords = LESSONS.reduce((s, l) => s + l.words.length, 0);
  const learnedWords = Object.entries(scores).reduce((sum, [id, sc]) => {
    const l = LESSONS.find(x => x.id === +id);
    return sum + (sc || 0);
  }, 0);

  return (
    <div style={BASE}>
      <Header top="みんなの日本語" sub="JLPT N5 — ALL 25 LESSONS" />
      <div style={CARD(600)}>
        <div style={{
          display: "flex", justifyContent: "space-around", marginBottom: "20px",
          padding: "14px", background: "rgba(232,200,122,0.06)", borderRadius: "12px",
          border: "1px solid rgba(232,200,122,0.15)",
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: GOLD, fontSize: "22px", fontWeight: "bold" }}>25</div>
            <div style={{ color: "#7070a0", fontSize: "10px" }}>LESSONS</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: GOLD, fontSize: "22px", fontWeight: "bold" }}>{totalWords}</div>
            <div style={{ color: "#7070a0", fontSize: "10px" }}>WORDS</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#48c774", fontSize: "22px", fontWeight: "bold" }}>{learnedWords}</div>
            <div style={{ color: "#7070a0", fontSize: "10px" }}>LEARNED</div>
          </div>
        </div>

        {PHASES.map(phase => (
          <div key={phase.label} style={{ marginBottom: "16px" }}>
            <div style={{ color: phase.color, fontSize: "10px", letterSpacing: "2px", marginBottom: "8px", fontWeight: "bold" }}>
              {phase.label.toUpperCase()}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px" }}>
              {phase.lessons.map(id => {
                const lesson = LESSONS.find(l => l.id === id)!;
                const sc = scores[id];
                const pct = sc ? Math.round((sc / lesson.words.length) * 100) : 0;
                return (
                  <button key={id} onClick={() => onSelect(lesson)} style={{
                    background: pct === 100 ? `rgba(${hexToRgb(phase.color)}, 0.15)` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${pct > 0 ? phase.color + "60" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: "14px", padding: "12px 6px", cursor: "pointer", textAlign: "center",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = `rgba(${hexToRgb(phase.color)}, 0.1)`}
                    onMouseLeave={e => e.currentTarget.style.background = pct === 100 ? `rgba(${hexToRgb(phase.color)}, 0.15)` : "rgba(255,255,255,0.04)"}
                  >
                    <div style={{ fontSize: "18px", marginBottom: "3px" }}>{pct === 100 ? "⭐" : lesson.emoji}</div>
                    <div style={{ color: phase.color, fontSize: "12px", fontWeight: "bold" }}>{id}</div>
                    <div style={{ color: "#505070", fontSize: "9px" }}>{lesson.words.length}w</div>
                    {pct > 0 && <div style={{ color: pct === 100 ? "#48c774" : GOLD, fontSize: "9px" }}>{pct}%</div>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

// ── Screen: Lesson Detail ──────────────────────────────────────
function LessonDetail({ lesson, onStudy, onQuiz, onBack, score }: {
  lesson: typeof LESSONS[number];
  onStudy: () => void;
  onQuiz: () => void;
  onBack: () => void;
  score?: number;
}) {
  const phase = phaseOf(lesson.id);
  const pct = score ? Math.round((score / lesson.words.length) * 100) : 0;

  return (
    <div style={BASE}>
      <Header top={lesson.title} sub={lesson.subtitle.toUpperCase()} />
      <div style={CARD()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <button onClick={onBack} style={GHOST}>← Lessons</button>
          <span style={{ color: phase?.color, fontSize: "11px", letterSpacing: "2px" }}>{phase?.label}</span>
        </div>

        <div style={{
          textAlign: "center", padding: "24px", marginBottom: "20px",
          background: "rgba(255,255,255,0.03)", borderRadius: "16px",
          border: `1px solid ${phase?.color}30`,
        }}>
          <div style={{ fontSize: "48px", marginBottom: "8px" }}>{lesson.emoji}</div>
          <div style={{ color: "#fff", fontSize: "18px", marginBottom: "4px" }}>{lesson.subtitle}</div>
          <div style={{ color: "#7070a0", fontSize: "13px" }}>{lesson.words.length} words</div>
          {pct > 0 && (
            <div style={{ marginTop: "12px" }}>
              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "10px", height: "6px", margin: "0 auto", maxWidth: "200px" }}>
                <div style={{
                  background: `linear-gradient(90deg, ${phase?.color}, ${GOLD})`,
                  height: "100%", borderRadius: "10px", width: `${pct}%`, transition: "width 0.5s",
                }} />
              </div>
              <div style={{ color: phase?.color, fontSize: "12px", marginTop: "6px" }}>Best: {score}/{lesson.words.length} ({pct}%)</div>
            </div>
          )}
        </div>

        <div style={{ marginBottom: "20px", maxHeight: "200px", overflowY: "auto" }}>
          <div style={{ color: "#505070", fontSize: "10px", letterSpacing: "2px", marginBottom: "10px" }}>VOCABULARY PREVIEW</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {lesson.words.map((w, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px", padding: "5px 10px", fontSize: "13px", color: "#c0b8e0",
              }}>
                {w.r}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={onStudy} style={{ ...GBTN, flex: 1, background: "rgba(255,255,255,0.08)", color: "#c8b8f0", border: "1px solid rgba(255,255,255,0.15)" }}>
            📖 Study
          </button>
          <button onClick={onQuiz} style={{ ...GBTN, flex: 1 }}>🧠 Quiz</button>
        </div>
      </div>
    </div>
  );
}

// ── Screen: Study ──────────────────────────────────────────────
function StudyMode({ lesson, onQuiz, onBack }: {
  lesson: typeof LESSONS[number];
  onQuiz: () => void;
  onBack: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const phase = phaseOf(lesson.id);
  const w = lesson.words[idx];

  return (
    <div style={BASE}>
      <Header top={lesson.title} sub="STUDY MODE" />
      <div style={CARD()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
          <button onClick={onBack} style={GHOST}>← Back</button>
          <span style={{ color: "#7070a0", fontSize: "12px" }}>{idx + 1} / {lesson.words.length}</span>
          <button onClick={onQuiz} style={{ ...GHOST, color: GOLD, borderColor: `${GOLD}50` }}>Quiz →</button>
        </div>

        <div style={{ display: "flex", gap: "5px", justifyContent: "center", marginBottom: "20px", flexWrap: "wrap" }}>
          {lesson.words.map((_, i) => (
            <div key={i} onClick={() => { setIdx(i); setFlipped(false); }} style={{
              width: i === idx ? "20px" : "7px", height: "7px", borderRadius: "4px",
              background: i === idx ? phase?.color : i < idx ? `${phase?.color}50` : "rgba(255,255,255,0.1)",
              cursor: "pointer", transition: "all 0.3s",
            }} />
          ))}
        </div>

        <div onClick={() => setFlipped(f => !f)} style={{
          background: flipped ? "rgba(232,200,122,0.06)" : "rgba(255,255,255,0.03)",
          border: `1px solid ${flipped ? `${GOLD}40` : "rgba(255,255,255,0.08)"}`,
          borderRadius: "20px", padding: "36px 20px", textAlign: "center",
          cursor: "pointer", minHeight: "180px",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          transition: "all 0.3s", marginBottom: "20px", userSelect: "none",
        }}>
          {!flipped ? (
            <>
              <div style={{ fontSize: "50px", color: "#fff", marginBottom: "10px" }}>{w.r}</div>
              {w.k && <div style={{ fontSize: "20px", color: GOLD }}>{w.k}</div>}
              <div style={{ color: "#3a3060", fontSize: "11px", marginTop: "16px", letterSpacing: "2px" }}>TAP TO REVEAL</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: "26px", color: GOLD, fontWeight: "bold", marginBottom: "8px" }}>{w.e}</div>
              <div style={{ fontSize: "18px", color: "#9090c0", marginTop: "4px" }}>{w.r}</div>
              {w.k && <div style={{ fontSize: "14px", color: "#6060a0", marginTop: "3px" }}>{w.k}</div>}
            </>
          )}
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={() => { setIdx(i => Math.max(0, i - 1)); setFlipped(false); }}
            disabled={idx === 0} style={{ ...GHOST, flex: 1, opacity: idx === 0 ? 0.3 : 1 }}>← Prev</button>
          {idx < lesson.words.length - 1
            ? <button onClick={() => { setIdx(i => i + 1); setFlipped(false); }} style={{ ...GBTN, flex: 1 }}>Next →</button>
            : <button onClick={onQuiz} style={{ ...GBTN, flex: 1 }}>🧠 Quiz!</button>}
        </div>
      </div>
    </div>
  );
}

// ── Screen: Quiz ───────────────────────────────────────────────
function QuizMode({ lesson, allWords, onDone, onBack }: {
  lesson: typeof LESSONS[number] | null;
  allWords: { r: string; k: string; e: string }[];
  onDone: (score: number) => void;
  onBack: () => void;
}) {
  const pool = lesson ? lesson.words : allWords;
  const bigPool = allWords.length >= 4 ? allWords : pool;
  const phase = lesson ? phaseOf(lesson.id) : null;

  const [qWords] = useState(() => shuffle(pool));
  const [opts] = useState(() => qWords.map(w => getOptions(w, bigPool)));
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<{ w: typeof LESSONS[number]["words"][number]; chosen: string; ok: boolean }[]>([]);
  const [done, setDone] = useState(false);

  const w = qWords[cur];
  const progress = ((cur + (sel ? 1 : 0)) / qWords.length) * 100;
  const phaseColor = phase?.color || GOLD;

  function pick(opt: { e: string }) {
    if (sel) return;
    setSel(opt.e);
    if (opt.e === w.e) setScore(s => s + 1);
    setResults(r => [...r, { w, chosen: opt.e, ok: opt.e === w.e }]);
  }

  function next() {
    if (cur + 1 >= qWords.length) setDone(true);
    else { setCur(c => c + 1); setSel(null); }
  }

  if (done) {
    const pct = Math.round((score / qWords.length) * 100);
    return (
      <div style={BASE}>
        <Header top={lesson ? lesson.title : "All Lessons"} sub="RESULTS" />
        <div style={{ ...CARD(), textAlign: "center" }}>
          <div style={{ fontSize: "50px", marginBottom: "6px" }}>
            {pct === 100 ? "🏆" : pct >= 70 ? "⭐" : "📚"}
          </div>
          <div style={{ fontSize: "40px", color: phaseColor, fontWeight: "bold" }}>{score} / {qWords.length}</div>
          <div style={{ color: "#7070a0", fontSize: "13px", marginBottom: "6px" }}>
            {pct === 100 ? "完璧！ Perfect!" : pct >= 70 ? "よくできました！ Great!" : "がんばって！ Keep going!"}
          </div>

          <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "10px", height: "8px", margin: "12px auto 20px", maxWidth: "240px" }}>
            <div style={{ background: `linear-gradient(90deg, ${phaseColor}, ${GOLD})`, height: "100%", borderRadius: "10px", width: `${pct}%` }} />
          </div>

          <div style={{ textAlign: "left", maxHeight: "220px", overflowY: "auto", marginBottom: "20px" }}>
            {results.map((r, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "7px 12px", marginBottom: "5px", borderRadius: "10px",
                background: r.ok ? "rgba(72,199,116,0.08)" : "rgba(241,70,104,0.08)",
                border: `1px solid ${r.ok ? "rgba(72,199,116,0.2)" : "rgba(241,70,104,0.2)"}`,
              }}>
                <div>
                  <span style={{ color: "#ddd", fontSize: "15px" }}>{r.w.r}</span>
                  {r.w.k && <span style={{ color: "#505070", fontSize: "11px", marginLeft: "7px" }}>{r.w.k}</span>}
                </div>
                <span style={{ color: r.ok ? "#48c774" : "#f14668", fontSize: "12px" }}>
                  {r.ok ? "✓" : `✗ ${r.w.e}`}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={onBack} style={{ ...GHOST, flex: 1 }}>← Back</button>
            <button onClick={() => onDone(score)} style={{ ...GBTN, flex: 1 }}>Save ✓</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={BASE}>
      <Header top={lesson ? lesson.title : "All Lessons"} sub="QUIZ" />
      <div style={CARD()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <button onClick={onBack} style={GHOST}>← Back</button>
          <span style={{ color: phaseColor, fontSize: "12px" }}>{cur + 1}/{qWords.length} · Score: {score}</span>
        </div>
        <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: "10px", height: "4px", marginBottom: "22px" }}>
          <div style={{ background: `linear-gradient(90deg, ${phaseColor}, ${GOLD})`, height: "100%", borderRadius: "10px", width: `${progress}%`, transition: "width 0.4s" }} />
        </div>

        <div style={{
          textAlign: "center", marginBottom: "22px", padding: "26px 16px",
          background: "rgba(255,255,255,0.03)", borderRadius: "16px",
          border: `1px solid ${phaseColor}18`,
        }}>
          <div style={{ fontSize: "46px", color: "#fff", marginBottom: "6px" }}>{w.r}</div>
          {w.k && <div style={{ fontSize: "18px", color: GOLD }}>{w.k}</div>}
          <div style={{ color: "#3a3060", fontSize: "10px", marginTop: "10px", letterSpacing: "2px" }}>ENGLISH MEANING?</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {opts[cur].map((opt, i) => {
            const isCorrect = opt.e === w.e;
            const isChosen = opt.e === sel;
            let bg = "rgba(255,255,255,0.05)", border = "1px solid rgba(255,255,255,0.08)", color = "#c0b8e0";
            if (sel) {
              if (isCorrect) { bg = "rgba(72,199,116,0.18)"; border = "1px solid #48c774"; color = "#48c774"; }
              else if (isChosen) { bg = "rgba(241,70,104,0.18)"; border = "1px solid #f14668"; color = "#f14668"; }
            }
            return (
              <button key={i} onClick={() => pick(opt)} style={{
                background: bg, border, borderRadius: "12px", padding: "13px 10px",
                color, fontSize: "13px", cursor: sel ? "default" : "pointer",
                transition: "all 0.2s", fontFamily: "Georgia, serif",
              }}>{opt.e}</button>
            );
          })}
        </div>

        {sel && (
          <div style={{ marginTop: "16px", textAlign: "center" }}>
            <div style={{ fontSize: "13px", color: sel === w.e ? "#48c774" : "#f14668", marginBottom: "12px", fontStyle: "italic" }}>
              {sel === w.e ? "✓ Correct!" : `✗ ${w.e}`}
            </div>
            <button onClick={next} style={{ ...GBTN, padding: "12px 36px" }}>
              {cur + 1 < qWords.length ? "Next →" : "Results"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── App Root ───────────────────────────────────────────────────
export default function Home() {
  const [screen, setScreen] = useState("map");
  const [curLesson, setCurLesson] = useState<typeof LESSONS[number] | null>(null);
  const [scores, setScores] = useState<Record<number, number>>({});

  const allWords = useMemo(() => LESSONS.flatMap(l => l.words), []);

  function goLesson(lesson: typeof LESSONS[number]) { setCurLesson(lesson); setScreen("detail"); }
  function goStudy() { setScreen("study"); }
  function goQuiz() { setScreen("quiz"); }

  function handleDone(score: number) {
    if (curLesson) {
      setScores(s => {
        const prev = s[curLesson.id] || 0;
        return { ...s, [curLesson.id]: Math.max(prev, score) };
      });
    }
    setScreen("detail");
  }

  if (screen === "map") return <LessonMap onSelect={goLesson} scores={scores} />;
  if (screen === "detail") return (
    <LessonDetail
      lesson={curLesson!} score={curLesson ? scores[curLesson.id] : undefined}
      onStudy={goStudy} onQuiz={goQuiz}
      onBack={() => setScreen("map")}
    />
  );
  if (screen === "study") return (
    <StudyMode lesson={curLesson!} onQuiz={goQuiz} onBack={() => setScreen("detail")} />
  );
  if (screen === "quiz") return (
    <QuizMode lesson={curLesson} allWords={allWords} onDone={handleDone} onBack={() => setScreen("detail")} />
  );
}
