/* Forumsbeitrag — конструктор v5.0 (27.12.2026). Собрано FB_v50_patch.js из v4.2 — руками не править. */

const DATA_VERSION = "5.0";

const STATUS = {
 "ok": {
  "label": "УТВЕРЖДЕНО",
  "ru": "утверждено тобой"
 },
 "korr": {
  "label": "КОРРЕКТОРУ",
  "ru": "новое в v4 — утверждено тобой, язык показать корректору"
 },
 "orig": {
  "label": "ТВОЁ",
  "ru": "из твоего исходного шаблона"
 },
 "neu": {
  "label": "ДОП",
  "ru": "дополнительный вариант (учить не обязательно)"
 },
 "wahl": {
  "label": "ВЫБОР",
  "ru": "по ситуации / решить с корректором"
 }
};
const BLOECKE = [
 {
  "id": "1",
  "de": "Anrede",
  "ru": "Приветствие",
  "st": "orig",
  "frames": [
   {
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   }
  ],
  "groups": [],
  "falle": "Форум внутри фирмы — ко всем на «ihr»: дальше в тексте ihr / euch / eure, не Sie."
 },
 {
  "id": "2",
  "de": "Einstieg",
  "ru": "Вход — о чём спорят + как я к этому отношусь",
  "st": "ok",
  "kopf": "Схема корректора: über | что меняют | in Sachen | тема одним словом | gestritten — и хвост учителя «… und ich bin ehrlich gesagt ziemlich sauer darüber». Задание НЕ перепечатываешь: одно слово изменения + одно слово темы. Из 84 реальных тем экзамена die Pflicht или die Änderung подходят к 75. Все слова — вкладки «über …» и «in Sachen …».",
  "frames": [
   {
    "de": "Im Team wird über [die Pflicht / die Änderung] in Sachen [тема] gestritten, und ich bin ehrlich gesagt ziemlich sauer darüber.",
    "ru": "В команде спорят об [обязанности / изменении] в вопросе [темы], и я, честно говоря, довольно зол из-за этого.",
    "wann": "схема корректора + хвост учителя",
    "st": "ok"
   }
  ],
  "groups": [
   {
    "titel": "Что меняют — после «über» (все остальные — вкладка «über …»)",
    "items": [
     {
      "de": "die Pflicht",
      "ru": "обязанность",
      "wann": "обязаловка: собрания, курсы, сад, взносы, дресс-код · реальных тем: 37 из 84",
      "st": "ok"
     },
     {
      "de": "die Änderung",
      "ru": "изменение",
      "wann": "ДЖОКЕР — мера меняет порядок, отменяет, запрещает · реальных тем: 38 из 84",
      "key": "aend_joker",
      "joker": true,
      "st": "neu"
     }
    ]
   },
   {
    "titel": "Тема — после «in Sachen», ОДНО слово без артикля · самые частые на экзамене (все — вкладка «in Sachen …»)",
    "items": [
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "курсы, семинары, тренинги (= Fortbildung) · реальных тем: 11"
     },
     {
      "de": "Überstunden",
      "ru": "сверхурочных",
      "wann": "сверхурочные: без оплаты, отгулами, запрет · реальных тем: 4"
     },
     {
      "de": "Arbeitszeit",
      "ru": "рабочего времени",
      "wann": "суббота, 10 часов, дольше, Kurzarbeit · реальных тем: 3"
     },
     {
      "de": "Urlaub",
      "ru": "отпуска",
      "wann": "отпуск: запрет, планирование, остаток · реальных тем: 5"
     },
     {
      "de": "Handynutzung",
      "ru": "пользования телефоном",
      "wann": "личный телефон: только в перерывах, запрет · реальных тем: 2"
     }
    ]
   },
   {
    "titel": "Хвост учителя — слово по теме (основное — sauer)",
    "items": [
     {
      "de": "… und ich bin ehrlich gesagt ziemlich sauer darüber.",
      "ru": "… и я, честно говоря, довольно зол из-за этого.",
      "wann": "ОСНОВНОЕ: правила, запреты, обязаловка, платить самим",
      "st": "ok"
     },
     {
      "de": "… und ich bin ehrlich gesagt ziemlich skeptisch.",
      "ru": "… и я, честно говоря, настроен довольно скептически.",
      "wann": "на всякий случай: благородная цель · БЕЗ darüber («skeptisch darüber» не говорят)",
      "st": "neu"
     },
     {
      "de": "… und ich bin ehrlich gesagt ziemlich überrascht darüber.",
      "ru": "… и я, честно говоря, довольно удивлён этим.",
      "wann": "на всякий случай: фирма дарит, неожиданная мера",
      "st": "neu"
     }
    ]
   }
  ],
  "falle": "После über — Akkusativ: die Pflicht / die Erhöhung … (все женского рода, артикль die не меняется). После in Sachen — слово БЕЗ артикля: in Sachen Anwesenheit. Во второй части обязательно «ich»: … gestritten, und ich bin … (в первой части подлежащего нет — «спорят вообще»). «skeptisch» — без darüber. Не «das Thema „…“» и не копия задания."
 },
 {
  "id": "2б",
  "de": "Erklärung",
  "ru": "Объясняю конкретно — что именно нас заставляют делать",
  "st": "korr",
  "kopf": "Идея корректора: из «die Änderung in Sachen Handynutzung» не видно, что изменилось. Берёшь суть из задания, 6–10 слов: Alle Mitarbeiter → wir, ihre → unsere, глагол как в задании (sollen / dürfen / müssen) — в самый конец. Пиши всегда; если не хватает времени и тема понятна (Weiterbildung, Samstagsarbeit) — можно пропустить. Готовые предложения к 85 темам — вкладка «Mich ärgert …».",
  "frames": [
   {
    "de": "Mich ärgert, dass wir [суть из задания] [sollen / dürfen / müssen].",
    "ru": "Меня злит, что мы [должны / можем / обязаны] [суть].",
    "wann": "сразу после «sauer darüber.»",
    "st": "korr"
   }
  ],
  "groups": [
   {
    "titel": "Три примера — по глаголу из задания",
    "items": [
     {
      "de": "Mich ärgert, dass wir jetzt auch am Samstag arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы теперь должны работать и в субботу.",
      "wann": "в задании «sollen» — самый частый случай",
      "st": "korr"
     },
     {
      "de": "Mich ärgert, dass wir unsere Handys nicht mehr benutzen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя пользоваться телефонами.",
      "wann": "в задании «dürfen nicht mehr» / «nur noch»",
      "st": "korr"
     },
     {
      "de": "Mich ärgert, dass unsere Kantine geschlossen ⟦wird⟧.",
      "ru": "Меня злит, что нашу столовую закрывают.",
      "wann": "что-то закрывают / отменяют: wird в конец",
      "st": "korr"
     }
    ]
   },
   {
    "titel": "ЗАПАСНОЙ вариант — спросить корректора",
    "items": [
     {
      "de": "Mich ärgert Folgendes: Wir ⟦sollen⟧ jetzt auch am Samstag arbeiten.",
      "ru": "Меня злит следующее: мы теперь должны работать и в субботу.",
      "wann": "после двоеточия — обычный порядок слов, глагол вторым",
      "st": "korr"
     }
    ]
   }
  ],
  "falle": "После dass глагол в самый конец: ❌ dass wir sollen arbeiten (по-русски «что мы должны работать» — глагол в середине). dass с двумя s — «что»; das — артикль. ihre = их, unsere = наши («свой» тянет оставить ihre). mich (меня злит), но в блоке 6 — mir."
 },
 {
  "id": "3",
  "de": "Position",
  "ru": "Моя позиция — я против · одно предложение с доводом 1",
  "st": "ok",
  "frames": [
   {
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:",
    "wann": "вариант корректора 03.12 · сразу за ним — «Erstens: …» (блок 4). Два двоеточия подряд — так у корректора",
    "st": "ok"
   }
  ],
  "groups": [],
  "falle": "«Mich stört konkret:» — konkret без окончания (наречие). После двоеточия сразу «Erstens: Die Umsetzung …» (блок 4) — получается одно предложение на два блока. Убрано везде: «Ich unterstütze … auf keinen Fall …» и «Dafür gibt es mehrere Gründe. Erstens: Ein wesentlicher Nachteil ist, dass …». Темы «A или B» на экзамене не берёшь (кроме аутсорса)."
 },
 {
  "id": "4",
  "de": "Grund 1",
  "ru": "Довод 1 — 3 каркаса (затраты / нагрузка / несправедливость)",
  "st": "ok",
  "frames": [
   {
    "de": "Каркас 1 · Erstens: Die Umsetzung erfordert [A] und [B].",
    "ru": "Во-первых, реализация требует [A] и [B].",
    "wann": "основной: деньги, организация, перестройка, обучение, терпение, контроль, время",
    "st": "ok"
   },
   {
    "de": "Каркас 2 · Erstens: Die Umsetzung bedeutet für die Mitarbeiter eine zusätzliche [___] Belastung.",
    "ru": "Во-первых, реализация означает для сотрудников дополнительную [___] нагрузку.",
    "wann": "фирма экономит на нас / давит: finanzielle, zeitliche, psychische, organisatorische (или без вставки)",
    "st": "ok"
   },
   {
    "de": "Каркас 3 · Erstens: Diese Regelung benachteiligt viele Kollegen und ist ungerecht.",
    "ru": "Во-первых, это правило ущемляет многих коллег и является несправедливым.",
    "wann": "несправедливость и двойные стандарты (отпуск только родителям, доплаты велосипедистам, правила не для начальства)",
    "st": "korr"
   }
  ],
  "groups": [
   {
    "titel": "★ Твой исходник — фирма тратит и организует",
    "items": [
     {
      "de": "Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand",
      "ru": "реализация требует больших денег и больших организационных затрат",
      "wann": "ФИРМА ТРАТИТ · подарки, ремонт, курсы, праздники и поездки, аутсорс",
      "key": "kosten",
      "joker": true,
      "st": "orig"
     }
    ]
   },
   {
    "titel": "ПОРЯДОК РАБОТЫ — меняешь [A], [B] остаётся",
    "items": [
     {
      "de": "Die Umsetzung erfordert ⟦eine komplette Umstellung unserer Arbeitsweise⟧ und einen hohen organisatorischen Aufwand",
      "ru": "реализация требует полной перестройки нашего способа работы и больших организационных затрат",
      "wann": "опен-спейс, удалёнка, онлайн, Desksharing, график",
      "key": "umstellung",
      "st": "ok"
     },
     {
      "de": "Die Umsetzung erfordert ⟦zusätzliche Schulungen⟧ und einen hohen organisatorischen Aufwand",
      "ru": "реализация требует дополнительного обучения и больших организационных затрат",
      "wann": "техника, программы, чат, цифровизация, ИИ",
      "key": "schulung",
      "st": "ok"
     },
     {
      "de": "Die Umsetzung erfordert ⟦viel Geduld von allen Kollegen⟧ und einen hohen organisatorischen Aufwand",
      "ru": "реализация требует много терпения от всех коллег и больших организационных затрат",
      "wann": "шум, «ты», музыка, собаки, стажёры",
      "key": "geduld",
      "st": "ok"
     },
     {
      "de": "Die Umsetzung erfordert ⟦große Veränderungen im Arbeitsalltag⟧ und einen hohen organisatorischen Aufwand",
      "ru": "реализация требует больших перемен в повседневной работе и больших организационных затрат",
      "wann": "график, правила, принтеры, без бумаги",
      "key": "veraend",
      "st": "neu"
     }
    ]
   },
   {
    "titel": "ДЕНЬГИ и «фирма просто платит» — вместо [B] хвост",
    "items": [
     {
      "de": "Die Umsetzung erfordert große finanzielle Mittel, ⟦die die Mitarbeiter selbst aufbringen müssten⟧",
      "ru": "реализация требует больших денег, которые сотрудникам пришлось бы собирать самим",
      "wann": "ДЕНЬГИ · платят сотрудники: взносы, плата, доля расходов",
      "key": "geld",
      "st": "neu"
     },
     {
      "de": "Die Umsetzung erfordert große finanzielle Mittel, ⟦die an anderer Stelle sinnvoller eingesetzt werden könnten⟧",
      "ru": "реализация требует больших денег, которые разумнее было бы вложить в другое",
      "wann": "ФИРМА ПРОСТО ПЛАТИТ · доплаты, билеты, еда",
      "key": "anders",
      "st": "neu"
     }
    ]
   },
   {
    "titel": "СВОБОДА — запреты, урезания, контроль",
    "items": [
     {
      "de": "Die Umsetzung erfordert ⟦strenge Kontrollen⟧ und einen hohen organisatorischen Aufwand",
      "ru": "реализация требует строгого контроля и больших организационных затрат",
      "wann": "перекуры, телефоны, перерывы, больничный, безопасность",
      "key": "kontrolle",
      "st": "neu"
     }
    ]
   },
   {
    "titel": "ВРЕМЯ — обязаловка, суббота, после работы",
    "items": [
     {
      "de": "Die Umsetzung erfordert ⟦von den Mitarbeitern viel Freizeit⟧ und ⟦von ihren Familien viel Verständnis⟧",
      "ru": "реализация требует от сотрудников много свободного времени, а от их семей — много понимания",
      "wann": "суббота, вечера, «всегда на связи», сад фирмы · или исходник ★",
      "key": "zeit",
      "st": "neu"
     }
    ]
   },
   {
    "titel": "КАРКАС 2 — вставка [___]: finanzielle / zeitliche / psychische / organisatorische (или без вставки)",
    "items": [
     {
      "de": "Die Umsetzung bedeutet für die Mitarbeiter eine zusätzliche Belastung",
      "ru": "реализация означает для сотрудников дополнительную нагрузку",
      "wann": "БЕЗ вставки — джокер подблока: любая нагрузка (работа, время, деньги)",
      "key": "bel_joker",
      "st": "ok"
     },
     {
      "de": "Die Umsetzung bedeutet für die Mitarbeiter eine zusätzliche ⟦finanzielle⟧ Belastung",
      "ru": "реализация означает для сотрудников дополнительную финансовую нагрузку",
      "wann": "платим сами, теряем деньги: Kurzarbeit, напитки, проезд, сверхурочные",
      "key": "belastung",
      "st": "ok"
     },
     {
      "de": "Die Umsetzung bedeutet für die Mitarbeiter eine zusätzliche ⟦zeitliche⟧ Belastung",
      "ru": "реализация означает для сотрудников дополнительную нагрузку по времени",
      "wann": "больше задач без найма, отгулы, Kita закрыта",
      "key": "bel_zeit",
      "st": "ok"
     },
     {
      "de": "Die Umsetzung bedeutet für die Mitarbeiter eine zusätzliche ⟦psychische⟧ Belastung",
      "ru": "реализация означает для сотрудников дополнительную психологическую нагрузку",
      "wann": "контроль, камера, давление",
      "key": "bel_psych",
      "st": "ok"
     },
     {
      "de": "Die Umsetzung bedeutet für die Mitarbeiter eine zusätzliche ⟦organisatorische⟧ Belastung",
      "ru": "реализация означает для сотрудников дополнительную организационную нагрузку",
      "wann": "переезд, Desksharing, столовая закрыта",
      "key": "bel_org",
      "st": "ok"
     }
    ]
   },
   {
    "titel": "КАРКАС 3 — несправедливость и двойные стандарты",
    "items": [
     {
      "de": "Diese Regelung benachteiligt viele Kollegen und ist ungerecht",
      "ru": "это правило ущемляет многих коллег и является несправедливым",
      "wann": "двойные стандарты: отпуск летом только родителям, доплата велосипедистам, телефоны можно только шефам",
      "key": "ungerecht",
      "st": "korr"
     },
     {
      "de": "Diese Maßnahme benachteiligt viele Kollegen, weil nicht alle die gleichen Voraussetzungen haben",
      "ru": "эта мера ущемляет многих коллег, потому что не у всех одинаковые условия",
      "wann": "расширенный вариант для подарков и льгот не для всех",
      "key": "benachteiligt",
      "st": "korr"
     }
    ]
   },
   {
    "titel": "Запасная — «полезная» мера (с ней пример 5б, не 5а)",
    "items": [
     {
      "de": "Die Maßnahme hat sich in vielen Unternehmen unserer Branche nicht bewährt",
      "ru": "эта мера не оправдала себя во многих компаниях нашей отрасли",
      "wann": "экономия, «полезная» мера: отопление, еда, фрукты",
      "key": "bewaehrt",
      "st": "ok"
     }
    ]
   }
  ],
  "falle": "Теперь это главное предложение, не dass: erfordert стоит ВТОРЫМ — Die Umsetzung erfordert … Старая привычка «Die Umsetzung große finanzielle Mittel … erfordert» = ошибка. После «erfordert» — Akkusativ: einen (м.р.) · eine (ж.р.) · мн.ч. без артикля. После «Erstens:» — полное предложение → Die с большой. Каркас 2: после eine (Akk ж.р.) прилагательное на -e: eine zusätzliche finanzielle Belastung. sich bewähren — возвратный, Perfekt с haben: hat sich … bewährt. Отброшено тобой: «eine lange Eingewöhnungszeit», «viel Zeit»; убрано: «… integrieren lässt»."
 },
 {
  "id": "5",
  "de": "Beispiel",
  "ru": "Пример к доводу 1 — чистый 5а или 5б (без хвостов weil)",
  "st": "ok",
  "kopf": "Выбираешь ОДИН вариант. 5а — основной, чистый и без хвостов «weil». 5б — если «фирмы протестировали» звучит странно (праздник, сбор денег, контроль, «полезная» мера или в Блоке 4 было «nicht bewährt»).",
  "frames": [
   {
    "de": "5а · Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер.",
    "wann": "ОСНОВНОЙ (чистый, без хвостов weil) — подходит к большинству правил и мер",
    "st": "ok"
   }
  ],
  "groups": [
   {
    "titel": "5б · Альтернативы — если 5а не ложится по смыслу",
    "items": [
     {
      "de": "In der Firma eines Kumpels gab es letztes Jahr eine ganz ähnliche Regel / Maßnahme / Aktion / Feier: […].",
      "ru": "В фирме одного приятеля в прошлом году было очень похожее правило / мера / акция / праздник: […].",
      "wann": "5б-1 · ЗАПАСНОЙ · Regel — запреты, контроль · Maßnahme — подарки, экономия · Aktion — сад, деревья, поездка · Feier — праздники, сборы · после двоеточия коротко пишешь сам из слов задания, что пошло не так",
      "key": "p_kumpel",
      "st": "korr"
     },
     {
      "de": "Beispielsweise kenne ich aus meiner früheren Firma eine ähnliche Situation: Dort sollte jeder Geld für eine Feier geben, und am Ende fühlten sich viele Kollegen unter Druck gesetzt und waren unzufrieden.",
      "ru": "Например, я знаю похожую ситуацию по своей прежней фирме: там каждый должен был сдавать деньги на праздник, и в итоге многие коллеги чувствовали давление и были недовольны.",
      "wann": "5б-2 (сборы и праздники) — день рождения шефа, подарки, корпоратив за свой счёт",
      "key": "p_feier",
      "st": "ok"
     },
     {
      "de": "Beispielsweise kenne ich aus meiner früheren Firma eine ähnliche Situation: Dort wurde eine ähnliche Regelung eingeführt, und am Ende waren viele Kollegen unzufrieden und fühlten sich bevormundet.",
      "ru": "Например, я знаю похожую ситуацию по своей прежней фирме: там ввели похожее правило, и в итоге многие коллеги были недовольны и чувствовали, что за них всё решают (как за детей).",
      "wann": "5б-3 (контроль / «полезная» мера) — еда, 19 °C, телефоны, дресс-код; можно заменить «bevormundet» на «unter Druck gesetzt»",
      "key": "p_bevorm",
      "st": "ok"
     }
    ]
   }
  ],
  "falle": "После Beispielsweise глагол сразу на 2-м месте: Beispielsweise haben … / Beispielsweise kenne ich … В 5а компаний несколько → haben (не hat). widerspiegeln — отделяемая приставка: spiegelt … wider. В 5б-1 «eines Kumpels» — Genitiv (м.р.). В 5б-1 «gab es» — «es» обязательно (по-русски «было правило» без «оно»): ❌ gab eine Regel. Все 4 слова женского рода → «eine ganz ähnliche» не меняется."
 },
 {
  "id": "6",
  "de": "Grund 2",
  "ru": "Довод 2 — рамка + одна вставка из четырёх",
  "st": "korr",
  "kopf": "Своё предложение здесь больше НЕ сочиняешь (без «Folgendes», без «Wir müssten …»): суть меры уже сказана в блоке 2б. Главное правило: не повторяй блок 4. Если там уже есть Freizeit или Kontrollen — бери ★ der zusätzliche Stress, он подходит всегда.",
  "frames": [
   {
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist [вставка]. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это [вставка]. Это могло бы привести к недовольству в команде.",
    "wann": "одна рамка на все темы",
    "st": "korr"
   }
  ],
  "groups": [
   {
    "titel": "[вставка] — 4 варианта",
    "items": [
     {
      "de": "der zusätzliche Stress",
      "ru": "дополнительный стресс",
      "wann": "ДЖОКЕР — к любой теме, ничего не повторяет",
      "joker": true,
      "key": "stress",
      "st": "korr"
     },
     {
      "de": "der Verlust unserer Freizeit",
      "ru": "потеря нашего свободного времени",
      "wann": "ВРЕМЯ — суббота, вечера, на связи · если в блоке 4 нет Freizeit",
      "key": "freizeit",
      "st": "korr"
     },
     {
      "de": "der hohe Preis",
      "ru": "высокая цена",
      "wann": "ДЕНЬГИ — платим сами, подарки за наш счёт",
      "key": "preis",
      "st": "korr"
     },
     {
      "de": "die strenge Kontrolle",
      "ru": "строгий контроль",
      "wann": "СВОБОДА — запреты, контроль · если в блоке 4 нет Kontrollen",
      "key": "kontrolle6",
      "st": "korr"
     }
    ]
   }
  ],
  "falle": "После «ist» сразу вставка: без двоеточия, с артиклем в Nominativ (der / die). «mir», не «mich»: мне доставляет головную боль. Глагол всегда bereitet."
 },
 {
  "id": "8",
  "de": "Gegenargument",
  "ru": "Плюсов нет — главный · запас: плюс через «Natürlich»",
  "st": "korr",
  "kopf": "Главный вариант (корректор, 18.12): плюсов не ищешь — два готовых предложения ко всем темам, выбирать ничего не надо. Запасной — старый плюс «Natürlich … moderner Arbeitgeber» для подарков фирмы, где плюс очевиден; тогда и блок 9 — запасной («Trotz dieses Vorteils …»).",
  "frames": [
   {
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса.",
    "wann": "ГЛАВНЫЙ — ко всем темам",
    "st": "korr"
   },
   {
    "de": "Ich will mir nichts aus den Fingern saugen.",
    "ru": "Не хочу высасывать что-то из пальца.",
    "wann": "сразу следом",
    "st": "korr"
   }
  ],
  "groups": [
   {
    "titel": "ЗАПАСНОЙ — плюс есть (подарки фирмы); тогда блок 9 = «Trotz dieses Vorteils …»",
    "items": [
     {
      "de": "Natürlich gibt es auch positive Aspekte: Ein möglicher Vorteil besteht darin, dass sich das Unternehmen als moderner und verantwortungsvoller Arbeitgeber positionieren kann.",
      "ru": "Конечно, есть и положительные стороны: возможное преимущество состоит в том, что компания может позиционировать себя как современный и ответственный работодатель.",
      "wann": "подарки фирмы за наш счёт (фитнес, проездной, ноутбук) — где плюс очевиден",
      "key": "arbeitgeber",
      "st": "korr"
     }
    ]
   }
  ],
  "falle": "sich (Dat) etwas vorstellen — «представить себе»: mir (≠ sich vorstellen — «представиться»: mich). Одно отрицание: keinen (рус. «не … никакого» — два): ❌ Ich kann mir nicht keinen Vorteil vorstellen. beim besten Willen — «при всём желании» (der Wille → beim besten Willen). aus den Fingern — мн. ч. + Dativ (рус. «из пальца» — ед. ч.), и mir обязательно."
 },
 {
  "id": "9",
  "de": "Rückkehr",
  "ru": "Возврат к позиции («минусы настолько очевидны …»)",
  "st": "korr",
  "frames": [
   {
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять.",
    "wann": "ГЛАВНЫЙ · первое предложение (в скобках) — если позволяет место на бланке",
    "key": "bridge",
    "st": "korr"
   }
  ],
  "groups": [
   {
    "titel": "ЗАПАСНОЙ — только после плюса «Natürlich …» (блок 8, запас)",
    "items": [
     {
      "de": "Trotz dieses Vorteils überwiegen die Nachteile so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
      "ru": "Несмотря на этот плюс, минусы перевешивают настолько явно, что меру в таком виде не следует внедрять.",
      "wann": "если в блоке 8 был плюс",
      "key": "trotz",
      "st": "ok"
     }
    ]
   },
   {
    "titel": "Праздники со сбором денег — вместо «Die Nachteile sind …»",
    "items": [
     {
      "de": "Eine Feier sollte Freude machen und keine Pflicht sein. Ein freiwilliger Beitrag in beliebiger Höhe wäre eine faire Lösung.",
      "ru": "Праздник должен приносить радость, а не быть обязанностью. Добровольный взнос любого размера был бы справедливым решением.",
      "wann": "день рождения шефа, корпоратив, подарок",
      "key": "b_feier",
      "st": "neu"
     }
    ]
   }
  ],
  "falle": "Die Nachteile sind so deutlich — «sind» обязательно (рус. «минусы настолько очевидны» — без «есть»). so …, dass — «настолько …, что» (не weshalb). После dass глагол в самый конец: umgesetzt werden sollte. Запас: trotz + Genitiv (dieses Vorteils), глагол сразу вторым: überwiegen."
 },
 {
  "id": "10",
  "de": "Vorschlag",
  "ru": "Предложение",
  "st": "orig",
  "frames": [
   {
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   }
  ],
  "groups": [],
  "falle": "vorschlagen — разделяемый: schlage … vor."
 },
 {
  "id": "11",
  "de": "Schluss",
  "ru": "Финал",
  "st": "orig",
  "letzter": true,
  "frames": [
   {
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]",
    "wann": "вариант корректора — показывает неформальный стиль",
    "st": "ok"
   },
   {
    "de": "Viele Grüße\n[Vorname]",
    "ru": "С приветом\n[Имя]",
    "wann": "тоже можно — на выбор"
   }
  ],
  "groups": [],
  "falle": "Spaß — с ß (от руки можно Spass)."
 }
];
const PAKETE = [
 {
  "id": "G1",
  "ru": "Деньги",
  "de": "Geld & Kosten",
  "woerter": [
   {
    "de": "die finanzielle Belastung",
    "ru": "финансовая нагрузка"
   },
   {
    "de": "die Kosten tragen",
    "ru": "нести расходы"
   },
   {
    "de": "das Budget",
    "ru": "бюджет"
   },
   {
    "de": "die Einsparung / Kosten sparen",
    "ru": "экономия / экономить"
   },
   {
    "de": "sich etwas leisten können",
    "ru": "мочь себе что-то позволить"
   },
   {
    "de": "kostspielig",
    "ru": "дорогостоящий"
   },
   {
    "de": "das Einkommen",
    "ru": "доход"
   },
   {
    "de": "auf eigene Kosten",
    "ru": "за свой счёт"
   }
  ],
  "synonyme": [
   {
    "aus": "bezahlen",
    "zu": "die Kosten tragen / übernehmen",
    "ru": "платить → нести расходы"
   },
   {
    "aus": "die Gebühr",
    "zu": "das Entgelt",
    "ru": "плата → вознаграждение, плата (официально)"
   },
   {
    "aus": "der Lohn / das Gehalt",
    "zu": "die Vergütung",
    "ru": "зарплата → вознаграждение за труд"
   },
   {
    "aus": "kostenlos",
    "zu": "unentgeltlich",
    "ru": "бесплатно → безвозмездно"
   }
  ]
 },
 {
  "id": "G2",
  "ru": "Время",
  "de": "Arbeitszeit & Freizeit",
  "woerter": [
   {
    "de": "das Privatleben",
    "ru": "личная жизнь"
   },
   {
    "de": "das Gleichgewicht zwischen Beruf und Privatleben",
    "ru": "баланс работы и личной жизни"
   },
   {
    "de": "die Erholung / sich erholen",
    "ru": "отдых / отдыхать"
   },
   {
    "de": "die Arbeitsbelastung",
    "ru": "рабочая нагрузка"
   },
   {
    "de": "erschöpft",
    "ru": "измотанный"
   },
   {
    "de": "flexibel einteilen",
    "ru": "гибко распределять"
   },
   {
    "de": "die Familie",
    "ru": "семья"
   },
   {
    "de": "der Feierabend",
    "ru": "конец рабочего дня"
   }
  ],
  "synonyme": [
   {
    "aus": "Überstunden",
    "zu": "die Mehrarbeit",
    "ru": "сверхурочные → переработка"
   },
   {
    "aus": "außerhalb der Arbeitszeit",
    "zu": "in der Freizeit",
    "ru": "вне рабочего времени → в свободное время"
   },
   {
    "aus": "am Samstag arbeiten",
    "zu": "die Wochenendarbeit",
    "ru": "работать в субботу → работа в выходные"
   },
   {
    "aus": "die Pause",
    "zu": "die Erholungsphase",
    "ru": "перерыв → время на восстановление"
   }
  ]
 },
 {
  "id": "G3",
  "ru": "Здоровье",
  "de": "Gesundheit & Wohlbefinden",
  "woerter": [
   {
    "de": "das Wohlbefinden",
    "ru": "самочувствие"
   },
   {
    "de": "die Gesundheit fördern",
    "ru": "укреплять здоровье"
   },
   {
    "de": "der Stress / stressig",
    "ru": "стресс / напряжённый"
   },
   {
    "de": "die Konzentration",
    "ru": "концентрация"
   },
   {
    "de": "die Leistungsfähigkeit",
    "ru": "работоспособность"
   },
   {
    "de": "die Bewegung",
    "ru": "движение, физическая активность"
   },
   {
    "de": "sich ausgewogen ernähren",
    "ru": "сбалансированно питаться"
   },
   {
    "de": "belastend",
    "ru": "тягостный, вредный"
   }
  ],
  "synonyme": [
   {
    "aus": "gesund",
    "zu": "gesundheitsfördernd",
    "ru": "здоровый → полезный для здоровья"
   },
   {
    "aus": "Sport",
    "zu": "körperliche Aktivität",
    "ru": "спорт → физическая активность"
   },
   {
    "aus": "krank sein",
    "zu": "krankheitsbedingt ausfallen",
    "ru": "болеть → выбывать по болезни"
   },
   {
    "aus": "Obst",
    "zu": "frische Lebensmittel",
    "ru": "фрукты → свежие продукты"
   }
  ]
 },
 {
  "id": "G4",
  "ru": "Экология",
  "de": "Umwelt & Nachhaltigkeit",
  "woerter": [
   {
    "de": "die Umwelt schonen",
    "ru": "беречь окружающую среду"
   },
   {
    "de": "nachhaltig",
    "ru": "экологичный, устойчивый"
   },
   {
    "de": "der Energieverbrauch",
    "ru": "потребление энергии"
   },
   {
    "de": "Ressourcen sparen",
    "ru": "экономить ресурсы"
   },
   {
    "de": "umweltfreundlich",
    "ru": "экологичный"
   },
   {
    "de": "das Umweltbewusstsein",
    "ru": "экологическое сознание"
   },
   {
    "de": "Abfall vermeiden",
    "ru": "избегать отходов"
   },
   {
    "de": "öffentliche Verkehrsmittel",
    "ru": "общественный транспорт"
   }
  ],
  "synonyme": [
   {
    "aus": "Müll",
    "zu": "der Abfall",
    "ru": "мусор → отходы"
   },
   {
    "aus": "Energie sparen",
    "zu": "den Energieverbrauch senken",
    "ru": "экономить энергию → снижать энергопотребление"
   },
   {
    "aus": "weniger heizen",
    "zu": "die Heiztemperatur senken",
    "ru": "меньше топить → снизить температуру отопления"
   },
   {
    "aus": "das Fahrrad",
    "zu": "ein umweltfreundliches Verkehrsmittel",
    "ru": "велосипед → экологичный транспорт"
   }
  ]
 },
 {
  "id": "G5",
  "ru": "Коллектив",
  "de": "Team & Betriebsklima",
  "woerter": [
   {
    "de": "der Zusammenhalt",
    "ru": "сплочённость"
   },
   {
    "de": "das Betriebsklima",
    "ru": "атмосфера на работе"
   },
   {
    "de": "die Zusammenarbeit",
    "ru": "сотрудничество"
   },
   {
    "de": "die Wertschätzung",
    "ru": "уважение, признание"
   },
   {
    "de": "die Motivation",
    "ru": "мотивация"
   },
   {
    "de": "sich wohlfühlen",
    "ru": "чувствовать себя комфортно"
   },
   {
    "de": "der Konflikt",
    "ru": "конфликт"
   },
   {
    "de": "das Miteinander",
    "ru": "общение, совместная жизнь"
   }
  ],
  "synonyme": [
   {
    "aus": "das Team",
    "zu": "die Belegschaft / das Kollegium",
    "ru": "команда → коллектив"
   },
   {
    "aus": "zusammen essen",
    "zu": "die gemeinsame Mahlzeit",
    "ru": "есть вместе → совместная трапеза"
   },
   {
    "aus": "die Party",
    "zu": "die Feier",
    "ru": "вечеринка → праздник"
   },
   {
    "aus": "duzen",
    "zu": "der informelle Umgang",
    "ru": "на «ты» → неформальное общение"
   }
  ]
 },
 {
  "id": "G6",
  "ru": "Рабочее место, техника",
  "de": "Arbeitsplatz & Technik",
  "woerter": [
   {
    "de": "die Ausstattung",
    "ru": "оснащение"
   },
   {
    "de": "die Arbeitsabläufe (Pl.)",
    "ru": "рабочие процессы"
   },
   {
    "de": "die Effizienz",
    "ru": "эффективность"
   },
   {
    "de": "die Ablenkung",
    "ru": "отвлечение"
   },
   {
    "de": "der Lärmpegel",
    "ru": "уровень шума"
   },
   {
    "de": "die Privatsphäre",
    "ru": "личное пространство"
   },
   {
    "de": "die Digitalisierung",
    "ru": "цифровизация"
   },
   {
    "de": "die Erreichbarkeit",
    "ru": "доступность, быть на связи"
   }
  ],
  "synonyme": [
   {
    "aus": "das Großraumbüro",
    "zu": "die offene Bürofläche",
    "ru": "опен-спейс → открытое офисное пространство"
   },
   {
    "aus": "das Handy",
    "zu": "das Mobiltelefon",
    "ru": "телефон → мобильный телефон"
   },
   {
    "aus": "das Homeoffice",
    "zu": "das mobile Arbeiten",
    "ru": "удалёнка → мобильная работа"
   },
   {
    "aus": "das Meeting online",
    "zu": "die virtuelle Besprechung",
    "ru": "онлайн-встреча → виртуальное совещание"
   }
  ]
 },
 {
  "id": "G7",
  "ru": "Персонал, обучение",
  "de": "Personal & Weiterbildung",
  "woerter": [
   {
    "de": "die Weiterbildung",
    "ru": "повышение квалификации"
   },
   {
    "de": "die Kompetenzen erweitern",
    "ru": "расширять компетенции"
   },
   {
    "de": "die Qualifikation",
    "ru": "квалификация"
   },
   {
    "de": "die Einarbeitung",
    "ru": "введение в должность"
   },
   {
    "de": "die Fachkraft",
    "ru": "специалист"
   },
   {
    "de": "der Fachkräftemangel",
    "ru": "нехватка специалистов"
   },
   {
    "de": "beruflich weiterkommen",
    "ru": "продвигаться по работе"
   },
   {
    "de": "die Betreuung",
    "ru": "опека, сопровождение"
   }
  ],
  "synonyme": [
   {
    "aus": "der Kurs",
    "zu": "die Schulung / die Fortbildung",
    "ru": "курс → обучение, повышение квалификации"
   },
   {
    "aus": "der Praktikant",
    "zu": "die Nachwuchskraft",
    "ru": "стажёр → молодой специалист"
   },
   {
    "aus": "lernen",
    "zu": "sich weiterbilden",
    "ru": "учиться → повышать квалификацию"
   },
   {
    "aus": "der Workshop",
    "zu": "das Seminar",
    "ru": "воркшоп → семинар"
   }
  ]
 },
 {
  "id": "G8",
  "ru": "Правила, безопасность",
  "de": "Regeln & Sicherheit",
  "woerter": [
   {
    "de": "die Vorschriften einhalten",
    "ru": "соблюдать предписания"
   },
   {
    "de": "die Kontrolle",
    "ru": "контроль"
   },
   {
    "de": "das Vertrauen",
    "ru": "доверие"
   },
   {
    "de": "die Eigenverantwortung",
    "ru": "собственная ответственность"
   },
   {
    "de": "die Sicherheit am Arbeitsplatz",
    "ru": "безопасность на рабочем месте"
   },
   {
    "de": "verbindlich",
    "ru": "обязательный (к исполнению)"
   },
   {
    "de": "die Konsequenzen (Pl.)",
    "ru": "последствия"
   },
   {
    "de": "die Angst vor Fehlern",
    "ru": "страх ошибок"
   }
  ],
  "synonyme": [
   {
    "aus": "verbieten",
    "zu": "untersagen",
    "ru": "запрещать → не допускать (официально)"
   },
   {
    "aus": "die Regel",
    "zu": "die Vorgabe",
    "ru": "правило → требование"
   },
   {
    "aus": "bestrafen",
    "zu": "sanktionieren",
    "ru": "наказывать → применять санкции"
   },
   {
    "aus": "die Strafe",
    "zu": "die Sanktion",
    "ru": "наказание → санкция"
   }
  ]
 },
 {
  "id": "G9",
  "ru": "Еда и перерывы",
  "de": "Essen & Pausen",
  "woerter": [
   {
    "de": "die Ernährung",
    "ru": "питание"
   },
   {
    "de": "die Verpflegung",
    "ru": "питание (на работе), довольствие"
   },
   {
    "de": "die Mahlzeit",
    "ru": "приём пищи"
   },
   {
    "de": "das Angebot",
    "ru": "предложение, ассортимент"
   },
   {
    "de": "die Auswahl",
    "ru": "выбор"
   },
   {
    "de": "die Essgewohnheiten (Pl.)",
    "ru": "пищевые привычки"
   },
   {
    "de": "der Pausenraum",
    "ru": "комната отдыха"
   },
   {
    "de": "sich versorgen",
    "ru": "обеспечивать себя (едой)"
   }
  ],
  "synonyme": [
   {
    "aus": "das Essen",
    "zu": "die Verpflegung",
    "ru": "еда → питание"
   },
   {
    "aus": "die Kantine",
    "zu": "das Betriebsrestaurant",
    "ru": "столовая → ресторан предприятия"
   },
   {
    "aus": "vegetarisch",
    "zu": "fleischlos",
    "ru": "вегетарианский → без мяса"
   },
   {
    "aus": "Süßigkeiten",
    "zu": "süße Snacks",
    "ru": "сладости → сладкие перекусы"
   }
  ]
 }
];
const CHECKLISTE = [
 {
  "de": "Beide Themen lesen",
  "ru": "Прочитать ОБЕ темы. Незнакомые слова — подчеркнуть."
 },
 {
  "de": "Thema wählen",
  "ru": "Брать тему, которую понял на 100 %. Если одна тема — безопасность/гигиена, дешёвый подарок для всех, проблема без меры или выбор «A или B» (кроме аутсорса), — бери другую."
 },
 {
  "de": "Schalter-Wörter suchen",
  "ru": "Обвести переключатели: nur noch · nicht mehr · statt · außer · pro / je · ab · erst · ausschließlich · entweder … oder."
 },
 {
  "de": "Block 2 + Block 4 + Block 5",
  "ru": "Вход (2): die Pflicht или die Änderung + слово после «in Sachen». Довод 1 (4): Каркас 1 (erfordert), Каркас 2 (Belastung) или Каркас 3 (benachteiligt / ungerecht). Пример (5): чистый 5а без weil или 5б."
 },
 {
  "de": "Block 2б — Mich ärgert, dass …",
  "ru": "Суть задания, 6–10 слов: Alle Mitarbeiter → wir, ihre → unsere, sollen / dürfen / müssen — в самый конец."
 },
 {
  "de": "Block 6 — eine Vorlage",
  "ru": "«Und was mir noch Kopfzerbrechen bereitet, ist [der zusätzliche Stress ★ / der Verlust unserer Freizeit / der hohe Preis / die strenge Kontrolle]. Das könnte zu Unzufriedenheit im Team führen.» Не повторяй слово из блока 4."
 },
 {
  "de": "Block 8–9 (keine Vorteile)",
  "ru": "8: «Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.» 9: «(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass …». Подарки фирмы — можно запас: «Natürlich … moderner Arbeitgeber» + «Trotz dieses Vorteils …»."
 },
 {
  "de": "Vor der Abgabe",
  "ru": "Проверка: везде «ihr / euch / eure» (не Sie)? В Блоке 2б — dass (ss), глагол в конце, «unser-» вместо «ihr-»? В Блоке 6 — «mir … bereitet, ist» без двоеточия? В Блоке 8 — «mir … vorstellen», «aus den Fingern»? В Блоке 9 — «Die Nachteile sind so deutlich, dass …»? Возврат (9), предложение (10), финал и подпись (11) на месте?"
 }
];
const SEKTOREN = [
 {
  "s": "ФИРМА ТРАТИТ / МОДЕРНИЗАЦИЯ",
  "wer": "курсы, ремонт, праздники, поездки, аутсорс, опен-спейс, чат, онлайн",
  "d1": "Каркас 1 ★ (erfordert große finanzielle Mittel / Umstellung / Schulungen)",
  "d2": "★ der zusätzliche Stress",
  "bsp": "5а (праздник/сбор → 5б-2) · 8–9: плюсов нет"
 },
 {
  "s": "ДЕНЬГИ (ПЛАТИМ САМИ)",
  "wer": "взносы, платная парковка, одежда за свой счёт, доля расходов",
  "d1": "Каркас 1 (… die die Mitarbeiter selbst aufbringen müssten) или Каркас 2 (finanzielle Belastung)",
  "d2": "der hohe Preis",
  "bsp": "5а (сборы → 5б-2) · 8–9: плюсов нет"
 },
 {
  "s": "ВРЕМЯ (СУББОТА, ВЕЧЕРА)",
  "wer": "работа по субботам, курсы после работы, 24/7 на связи, уход за садом",
  "d1": "Каркас 1 (viel Freizeit + Verständnis) или Каркас 2 (zeitliche Belastung)",
  "d2": "с Каркасом 1 (Freizeit) → der zusätzliche Stress; с Каркасом 2 → der Verlust unserer Freizeit",
  "bsp": "5а (запасной — 5б-1) · 8–9: плюсов нет"
 },
 {
  "s": "СВОБОДА (ЗАПРЕТЫ, КОНТРОЛЬ)",
  "wer": "телефоны, перекуры, больничный с 1-го дня, дресс-код, камеры, отпуск",
  "d1": "Каркас 1 (strenge Kontrollen) или Каркас 2 (psychische Belastung)",
  "d2": "с Каркасом 1 (Kontrollen) → der zusätzliche Stress; с Каркасом 2 → die strenge Kontrolle",
  "bsp": "5а или 5б-3 (bevormundet) · 8–9: плюсов нет"
 },
 {
  "s": "ФИРМА ЭКОНОМИТ / УРЕЗАЕТ",
  "wer": "закрытие кантины/Kita, 19 °C, нет напитков, Kurzarbeit, отмена Gleitzeit",
  "d1": "Каркас 2 (zusätzliche finanzielle / zeitliche / organisatorische Belastung)",
  "d2": "der zusätzliche Stress или der hohe Preis",
  "bsp": "5а (запасной — 5б-1) · 8–9: плюсов нет"
 },
 {
  "s": "ПОДАРКИ ФИРМЫ",
  "wer": "детсад, спортзал, бассейн, бонусы, фрукты",
  "d1": "Каркас 1 ★ (große finanzielle Mittel und einen hohen organisatorischen Aufwand)",
  "d2": "der hohe Preis (платим мы) или der zusätzliche Stress",
  "bsp": "5а · 8–9: плюсов нет (запас — плюс «moderner Arbeitgeber»)"
 },
 {
  "s": "ДВОЙНЫЕ СТАНДАРТЫ",
  "wer": "отпуск летом только родителям, доплата только велосипедистам, телефоны можно только шефам",
  "d1": "Каркас 3 (Diese Regelung benachteiligt viele Kollegen und ist ungerecht.)",
  "d2": "der zusätzliche Stress",
  "bsp": "5а (запасной — 5б-1) · 8–9: плюсов нет"
 },
 {
  "s": "КРАСНАЯ ЗОНА",
  "wer": "безопасность, гигиена, дешёвый подарок, проблема без меры, «A или B»",
  "d1": "—",
  "d2": "—",
  "bsp": "бери вторую тему из пары"
 }
];
const TABS = [
 {
  "id": "ueber",
  "tab": "über …",
  "titel": "Что ставить после «Im Team wird über [ … ]»",
  "hint": "В блоке 2 учишь только die Pflicht и ★ die Änderung — к ним подходят 75 из 84 реальных тем экзамена. Здесь — всё остальное, для узнавания. После über — Akkusativ: женский род die не меняется; das Verbot — средний род: über das Verbot.",
  "groups": [
   {
    "titel": "Основные — уже в блоке 2",
    "items": [
     {
      "de": "die Pflicht",
      "ru": "обязанность",
      "wann": "обязаловка: собрания, курсы, сад, взносы, дресс-код · реальных тем: 37 из 84",
      "st": "ok"
     },
     {
      "de": "die Änderung",
      "ru": "изменение",
      "wann": "ДЖОКЕР — мера меняет порядок, отменяет, запрещает · реальных тем: 38 из 84",
      "key": "aend_joker",
      "joker": true,
      "st": "neu"
     }
    ]
   },
   {
    "titel": "Реже — тоже утверждены (корректор)",
    "items": [
     {
      "de": "die Erhöhung",
      "ru": "повышение ↑",
      "wann": "цены, плата, число стажёров, штрафы · реальных тем: 3 из 84",
      "st": "ok"
     },
     {
      "de": "die Senkung",
      "ru": "снижение ↓",
      "wann": "температура, бюджет, выплаты · реальных тем: 3 из 84",
      "st": "ok"
     },
     {
      "de": "die Verlängerung",
      "ru": "продление > (время)",
      "wann": "рабочее время, суббота, рабочая неделя · реальных тем: 2 из 84",
      "st": "ok"
     },
     {
      "de": "die Verkürzung",
      "ru": "сокращение < (время)",
      "wann": "обед, перерывы, перекуры · реальных тем: 1 из 84",
      "st": "ok"
     }
    ]
   },
   {
    "titel": "? Кандидаты — корректор видел в подборке 03.12, решения нет (метка ВЫБОР)",
    "items": [
     {
      "de": "das Verbot",
      "ru": "запрет",
      "wann": "телефоны, личные устройства, короткая одежда · ! средний род: über das Verbot",
      "st": "wahl"
     },
     {
      "de": "die Abschaffung",
      "ru": "отмена",
      "wann": "Gleitzeit, Homeoffice, премии",
      "st": "wahl"
     },
     {
      "de": "die Einführung",
      "ru": "введение",
      "wann": "новая плата, новое правило, «сотрудник года»",
      "st": "wahl"
     },
     {
      "de": "die Umstellung",
      "ru": "переход (на другое)",
      "wann": "онлайн, без бумаги, опен-спейс",
      "st": "wahl"
     },
     {
      "de": "die Einschränkung",
      "ru": "ограничение",
      "wann": "Homeoffice 1 день, бумага, парковка",
      "st": "wahl"
     },
     {
      "de": "die Schließung",
      "ru": "закрытие",
      "wann": "столовая, детсад по пятницам",
      "st": "wahl"
     },
     {
      "de": "die Streichung",
      "ru": "отмена (льготы)",
      "wann": "напитки, парковка, премия",
      "st": "wahl"
     },
     {
      "de": "die Kürzung",
      "ru": "урезание",
      "wann": "зарплата, отпуск, бюджет",
      "st": "wahl"
     },
     {
      "de": "die Verschärfung",
      "ru": "ужесточение",
      "wann": "контроль, штрафы, правила",
      "st": "wahl"
     },
     {
      "de": "die Neuregelung",
      "ru": "новое правило",
      "wann": "отпуск, перерывы, график",
      "st": "wahl"
     }
    ]
   }
  ]
 },
 {
  "id": "sach",
  "tab": "in Sachen …",
  "titel": "Что ставить после «in Sachen [ … ]» — слово темы",
  "hint": "ОДНО слово БЕЗ артикля: in Sachen Weiterbildung. 99 реальных тем экзамена (Alle Information, 55 номеров) по секторам + 31 тема образцов. В пометке — тема задания и слово после über.",
  "groups": [
   {
    "titel": "ВРЕМЯ — 26 тем",
    "items": [
     {
      "de": "Arbeitsbelastung",
      "ru": "рабочей нагрузки",
      "wann": "Zusätzliche Aufgaben (keine Neueinstellungen) — доп. задачи — новых не нанимают · über die Erhöhung · фирма экономит → «bedeutet … zeitliche Belastung»"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Workshop zum Zeitmanagement — обязательный семинар по тайм-менеджменту · über die Pflicht"
     },
     {
      "de": "Urlaubsplanung",
      "ru": "планирования отпуска",
      "wann": "Urlaub im Sommer nur für Eltern — летний отпуск только родителям школьников · über die Änderung · несправедливо к коллегам без детей"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Weiterbildung am Wochenende — повышение квалификации в выходные · über die Pflicht"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Weiterbildung nach Feierabend + 50 Euro — обучение после работы + 50 € · über die Pflicht"
     },
     {
      "de": "Weihnachtsfeier",
      "ru": "рождественского праздника",
      "wann": "Wochenendreise statt Weihnachtsfeier — поездка на выходные вместо праздника · über die Änderung"
     },
     {
      "de": "Sprachkurse",
      "ru": "языковых курсов",
      "wann": "Spanischkurs Pflicht (Firma zahlt) — обязательный курс испанского · über die Pflicht"
     },
     {
      "de": "Resturlaub",
      "ru": "остатка отпуска",
      "wann": "Resturlaub bis Jahresende, sonst verfällt er — остаток отпуска до конца года, иначе сгорает · über die Pflicht"
     },
     {
      "de": "Fortbildung",
      "ru": "обучения",
      "wann": "Samstags Fortbildung + 1 Urlaubstag — обучение по субботам + 1 день отпуска · über die Pflicht"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Kommunikationstraining am Wochenende — тренинг общения в выходные · über die Pflicht"
     },
     {
      "de": "Erreichbarkeit",
      "ru": "доступности",
      "wann": "Firmenhandy: 24 Stunden erreichbar — служебный телефон: на связи 24 часа · über die Pflicht"
     },
     {
      "de": "Wochenendarbeit",
      "ru": "работы в выходные",
      "wann": "Arbeit am Wochenende und an Feiertagen — работа в выходные и праздники (+4 дня отпуска) · über die Pflicht"
     },
     {
      "de": "Elternzeit",
      "ru": "декретного отпуска",
      "wann": "Elternzeit: Teamsitzungen oder Weiterbildungen — в декрете — собрания или обучение · über die Pflicht"
     },
     {
      "de": "Samstagsarbeit",
      "ru": "работы по субботам",
      "wann": "An Samstagen arbeiten (120 % Zuschlag) — работа по субботам (доплата 120 %) · über die Pflicht"
     },
     {
      "de": "Arbeitszeit",
      "ru": "рабочего времени",
      "wann": "4-Tage-Woche, 10 Stunden pro Tag — 4 дня в неделю по 10 часов · über die Verlängerung"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Konfliktmanagement-Seminare Pflicht — обязательные семинары по конфликтам · über die Pflicht"
     },
     {
      "de": "Azubi-Betreuung",
      "ru": "опеки над учениками",
      "wann": "Azubi-Betreuung — опекать учеников, план задач · über die Pflicht"
     },
     {
      "de": "Fortbildung",
      "ru": "обучения",
      "wann": "Mehr Fortbildungen gegen Punkte — больше обучения за баллы на купоны · über die Pflicht"
     },
     {
      "de": "Kinderbetreuung",
      "ru": "присмотра за детьми",
      "wann": "Kita am Freitag geschlossen — детсад фирмы по пятницам закрыт · über die Änderung · фирма экономит → «bedeutet … zeitliche Belastung» · ? die Schließung"
     },
     {
      "de": "Umweltschutz",
      "ru": "защиты природы",
      "wann": "Bäume pflanzen am Wochenende — сажать деревья в выходные · über die Pflicht"
     },
     {
      "de": "Betriebsausflug",
      "ru": "корпоративной поездки",
      "wann": "Betriebsausflug am Samstag (Pflicht) — корпоративная поездка в субботу · über die Pflicht"
     },
     {
      "de": "Urlaub",
      "ru": "отпуска",
      "wann": "Urlaubssperre wegen Großauftrag (500 Euro) — запрет отпуска из-за большого заказа (бонус 500 €) · über die Änderung"
     },
     {
      "de": "Urlaub",
      "ru": "отпуска",
      "wann": "Zwei Urlaubstage für Weihnachten–Neujahr — отдать 2 дня отпуска на период праздников · über die Pflicht"
     },
     {
      "de": "Gartenarbeit",
      "ru": "работы в саду",
      "wann": "Innenhof gestalten und am Wochenende pflegen — обустроить двор и ухаживать в выходные · über die Pflicht"
     },
     {
      "de": "Fortbildung",
      "ru": "обучения",
      "wann": "Ein Urlaubstag für Fortbildungen — брать день отпуска на обучение · über die Pflicht"
     },
     {
      "de": "Teambuilding",
      "ru": "тимбилдинга",
      "wann": "Teambuilding-Event am Wochenende — тимбилдинг в выходные в другом городе · über die Pflicht"
     }
    ]
   },
   {
    "titel": "ДЕНЬГИ — 25 тем",
    "items": [
     {
      "de": "Jobticket",
      "ru": "проездного",
      "wann": "Jobticket statt Gehalt / gegen Gebühr — проездной за счёт зарплаты · über die Änderung"
     },
     {
      "de": "Überstunden",
      "ru": "сверхурочных",
      "wann": "Überstunden ohne Bezahlung — сверхурочные без оплаты · über die Pflicht"
     },
     {
      "de": "Parkkosten",
      "ru": "расходов на парковку",
      "wann": "Parken kostet 50 Euro (dafür Jobticket) — парковка платная, за то — проездной · über die Erhöhung"
     },
     {
      "de": "Parkplätze",
      "ru": "парковочных мест",
      "wann": "Parken nur noch für Kunden — парковка только для клиентов · über die Änderung · ? die Streichung"
     },
     {
      "de": "Fitnessstudio",
      "ru": "фитнес-зала",
      "wann": "Fitnessstudio: 15 Euro vom Gehalt — фитнес на работе: 15 € в месяц из зарплаты · über die Änderung"
     },
     {
      "de": "Gehalt",
      "ru": "зарплаты",
      "wann": "Fitnessstudio statt 35 Euro Gehalt — фитнес за счёт 35 € зарплаты · über die Senkung"
     },
     {
      "de": "Kantinenessen",
      "ru": "еды в столовой",
      "wann": "Nur vegetarisches Menü, dafür teurer — в столовой только вегетарианское, дороже · über die Änderung"
     },
     {
      "de": "Kantine",
      "ru": "столовой",
      "wann": "Kantine geschlossen, Essensmarken — столовую закрывают, талоны на еду · über die Änderung · фирма экономит → «bedeutet … Belastung» · ? die Schließung"
     },
     {
      "de": "Bonuszahlungen",
      "ru": "премий",
      "wann": "Urlaubstage statt Bonuszahlungen — дни отпуска вместо премий · über die Änderung · нейтральный обмен — лучше вторую тему"
     },
     {
      "de": "Dienstkleidung",
      "ru": "рабочей одежды",
      "wann": "Dienstkleidung in Firmenfarben selbst kaufen — одежда в цветах фирмы за свой счёт · über die Pflicht"
     },
     {
      "de": "Überstunden",
      "ru": "сверхурочных",
      "wann": "Überstunden in Freizeit, Geld für Büromöbel — сверхурочные — отгулами, деньги на мебель · über die Änderung"
     },
     {
      "de": "Laptopversicherung",
      "ru": "страховки ноутбука",
      "wann": "Firmenlaptop: Versicherung selbst bezahlen — ноутбук фирмы: страховку платить самим · über die Pflicht"
     },
     {
      "de": "Parkkosten",
      "ru": "расходов на парковку",
      "wann": "Parken im Firmengebäude: 20 Euro im Monat — парковка в здании: 20 € в месяц · über die Erhöhung"
     },
     {
      "de": "Obst",
      "ru": "фруктов",
      "wann": "Obst: 5 Euro im Monat — фрукты: 5 € в месяц · über die Änderung · ? die Einführung (платы)"
     },
     {
      "de": "Fortbildung",
      "ru": "обучения",
      "wann": "Fortbildung 5-mal im Jahr selbst bezahlen — обучение 5 раз в год за свой счёт · über die Änderung"
     },
     {
      "de": "Geburtstagsgeschenke",
      "ru": "подарков ко дням рождения",
      "wann": "5 Euro im Monat für Geburtstagsgeschenke — 5 € в месяц на подарки ко дням рождения · über die Pflicht"
     },
     {
      "de": "Fahrtkosten",
      "ru": "расходов на дорогу",
      "wann": "Fahrradzuschuss, Autofahrer bekommen nichts — доплата велосипедистам, водителям — ничего · über die Änderung · несправедливо"
     },
     {
      "de": "Parkplätze",
      "ru": "парковочных мест",
      "wann": "Pausenhof statt Parkplatz — двор для перерывов вместо парковки · über die Änderung · ? die Streichung"
     },
     {
      "de": "Einsatzorte",
      "ru": "мест работы",
      "wann": "Verschiedene Einsatzorte ohne Fahrkosten — работа на разных объектах, проезд не оплачивают · über die Änderung · фирма экономит → «bedeutet … finanzielle Belastung»"
     },
     {
      "de": "Homeoffice",
      "ru": "удалённой работы",
      "wann": "Homeoffice mit privatem Laptop — удалёнка на личном ноутбуке · über die Pflicht · фирма экономит → «bedeutet … finanzielle Belastung»"
     },
     {
      "de": "Überstunden",
      "ru": "сверхурочных",
      "wann": "Überstunden nur in Freizeit, keine Auszahlung — сверхурочные только отгулами, без выплаты · über die Änderung"
     },
     {
      "de": "Arbeitszeit",
      "ru": "рабочего времени",
      "wann": "Kurzarbeit (50 % weniger Arbeitszeit) — сокращённая работа: на 50 % меньше часов · über die Verkürzung · фирма экономит → «bedeutet … finanzielle Belastung»"
     },
     {
      "de": "Verpflegung",
      "ru": "питания",
      "wann": "Betriebsausflug mit eigenem Essen — корпоративная поездка со своей едой · über die Pflicht"
     },
     {
      "de": "Getränke",
      "ru": "напитков",
      "wann": "Getränke nicht mehr bereitgestellt — напитки больше не дают · über die Änderung · фирма экономит → «bedeutet … finanzielle Belastung» · ? die Streichung"
     },
     {
      "de": "Fahrtkosten",
      "ru": "расходов на дорогу",
      "wann": "Fahrgemeinschaften mit Benzinzuschuss — совместные поездки с доплатой на бензин · über die Änderung · несправедливо к водителям-одиночкам"
     }
    ]
   },
   {
    "titel": "СВОБОДА — 16 тем",
    "items": [
     {
      "de": "Krankmeldung",
      "ru": "больничного",
      "wann": "Ärztliche Krankmeldung ab dem 1. Tag — больничный с первого дня · über die Pflicht"
     },
     {
      "de": "Handynutzung",
      "ru": "пользования телефоном",
      "wann": "Privattelefonate nur in den Pausen — личные звонки только в перерывах · über die Änderung · ? das Verbot"
     },
     {
      "de": "Überstunden",
      "ru": "сверхурочных",
      "wann": "Keine Überstunden mehr (automatische Abmeldung) — сверхурочные запрещены, система сама выключает · über die Änderung · ? die Abschaffung"
     },
     {
      "de": "Handynutzung",
      "ru": "пользования телефоном",
      "wann": "Private Handynutzung verboten — личный телефон на работе запрещён · über die Änderung · ? das Verbot"
     },
     {
      "de": "Heiztemperatur",
      "ru": "температуры отопления",
      "wann": "Heizen erst ab Oktober, max. 19 °C — отопление с октября, не выше 19 °C · über die Senkung"
     },
     {
      "de": "Privatgeräte",
      "ru": "личных устройств",
      "wann": "Private Geräte verboten — личные устройства запрещены · über die Änderung · ? das Verbot"
     },
     {
      "de": "Urlaubsplanung",
      "ru": "планирования отпуска",
      "wann": "Urlaubsplanung schon im Oktober — планировать отпуск уже в октябре · über die Pflicht"
     },
     {
      "de": "Homeoffice",
      "ru": "удалённой работы",
      "wann": "Homeoffice nur noch 1 Tag — удалёнка только 1 день в неделю · über die Änderung · ? die Einschränkung"
     },
     {
      "de": "Arbeitszeit",
      "ru": "рабочего времени",
      "wann": "Raucher arbeiten 15 Minuten länger — курящие работают на 15 минут дольше · über die Verlängerung"
     },
     {
      "de": "Betriebsferien",
      "ru": "общих каникул",
      "wann": "Urlaub während der Betriebsferien — отпуск во время общих каникул в августе · über die Pflicht"
     },
     {
      "de": "Kleidung",
      "ru": "одежды",
      "wann": "Dresscode: formelle Kleidung — дресс-код: деловая одежда · über die Pflicht"
     },
     {
      "de": "Sprache",
      "ru": "языка",
      "wann": "Nur noch Englisch sprechen — говорить только по-английски · über die Pflicht"
     },
     {
      "de": "Kleidung",
      "ru": "одежды",
      "wann": "Kurze Kleidung verboten — короткая одежда запрещена · über die Änderung · ? das Verbot"
     },
     {
      "de": "Gleitzeit",
      "ru": "скользящего графика",
      "wann": "Gleitzeit wird abgeschafft — скользящий график отменяют · über die Änderung · ? die Abschaffung"
     },
     {
      "de": "Videokonferenzen",
      "ru": "видеоконференций",
      "wann": "Kamera bei Online-Meetings immer an — камера на онлайн-встречах всегда включена · über die Pflicht · давление → «bedeutet … psychische Belastung»"
     },
     {
      "de": "Heiztemperatur",
      "ru": "температуры отопления",
      "wann": "Energie sparen, weniger heizen (Fleecejacken) — экономия энергии, меньше топить · über die Senkung"
     }
    ]
   },
   {
    "titel": "ПОРЯДОК РАБОТЫ — 17 тем",
    "items": [
     {
      "de": "Standort",
      "ru": "местонахождения фирмы",
      "wann": "Firmenumzug in eine andere Stadt — переезд фирмы в другой город · über die Änderung"
     },
     {
      "de": "Büroräume",
      "ru": "офисных помещений",
      "wann": "Großraumbüro statt Einzelbüros — опен-спейс вместо кабинетов · über die Änderung"
     },
     {
      "de": "Auslandseinsatz",
      "ru": "работы за границей",
      "wann": "Ein Kollege für 6 Monate nach Italien — коллегу на 6 месяцев в Италию · über die Pflicht"
     },
     {
      "de": "Personal",
      "ru": "персонала",
      "wann": "Offene Stellen nur mit Leiharbeitern — вакансии — только временные работники · über die Änderung"
     },
     {
      "de": "Betriebsausflug",
      "ru": "корпоративной поездки",
      "wann": "Sozialer Tag statt Betriebsausflug — социальный день вместо корпоративной поездки · über die Änderung"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Weiterbildung «Mit Kunden kommunizieren» — обучение общению с клиентами (в рабочее время) · über die Pflicht"
     },
     {
      "de": "Nachwuchswerbung",
      "ru": "привлечения учеников",
      "wann": "Das Unternehmen in Schulen vorstellen — представлять фирму в школах · über die Pflicht"
     },
     {
      "de": "Lohnabrechnung",
      "ru": "расчётного листа",
      "wann": "Papierlose Lohnabrechnung — расчётный лист только онлайн · über die Änderung · ? die Umstellung"
     },
     {
      "de": "Arbeitsplätze",
      "ru": "рабочих мест",
      "wann": "Desksharing: kein eigener Schreibtisch — без своего стола: удалёнка и офис по очереди · über die Änderung"
     },
     {
      "de": "Bürogestaltung",
      "ru": "оформления офиса",
      "wann": "Glaswände statt Bürowände — стеклянные стены в кабинетах · über die Änderung"
     },
     {
      "de": "Sauberkeit",
      "ru": "чистоты",
      "wann": "Arbeitsplätze selbst aufräumen (dafür Snacks) — самим убирать рабочие места (за перекус) · über die Pflicht"
     },
     {
      "de": "Kommunikation",
      "ru": "общения",
      "wann": "Chat einrichten — завести рабочий чат · über die Pflicht"
     },
     {
      "de": "Bürohunde",
      "ru": "собак в офисе",
      "wann": "Hunde im Büro erlaubt — собаки в офисе разрешены · über die Änderung"
     },
     {
      "de": "Dienstreisen",
      "ru": "командировок",
      "wann": "Kurze Dienstreisen nur online — короткие командировки только онлайн · über die Änderung · ? die Umstellung"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Weiterbildungen nur online — обучение только онлайн · über die Änderung · ? die Umstellung"
     },
     {
      "de": "Papierverbrauch",
      "ru": "расхода бумаги",
      "wann": "Papierverbrauch begrenzen — ограничение бумаги и печати · über die Änderung · ? die Einschränkung"
     },
     {
      "de": "Dienstreisen",
      "ru": "командировок",
      "wann": "Geschäftsreisen mit der Bahn statt mit dem Auto — командировки на поезде, не на машине · über die Änderung"
     }
    ]
   },
   {
    "titel": "КРАСНАЯ ЗОНА — брать вторую тему — 15 тем",
    "items": [
     {
      "de": "Pausen",
      "ru": "перерывов",
      "wann": "Keine Frühstückspause, längere Mittagspause — без перерыва на завтрак, обед длиннее · über die Änderung · нейтральный обмен"
     },
     {
      "de": "Prämien",
      "ru": "премий",
      "wann": "Mitarbeiter/in des Jahres — «сотрудник года» с премией · über die Änderung · конкурс-подарок"
     },
     {
      "de": "Kinderbetreuung",
      "ru": "присмотра за детьми",
      "wann": "Firmen-Kita rund um die Uhr — детсад фирмы круглосуточно · über die Verlängerung · фирма дарит"
     },
     {
      "de": "Mittagessen",
      "ru": "обеда",
      "wann": "Kostenloses Mittagessen am Samstag — бесплатный обед по субботам · über die Änderung · дешёвый подарок"
     },
     {
      "de": "Urlaub",
      "ru": "отпуска",
      "wann": "Alle 5 Jahre ein Urlaubstag mehr — каждые 5 лет +1 день отпуска · über die Verlängerung · подарок"
     },
     {
      "de": "Erste Hilfe",
      "ru": "первой помощи",
      "wann": "Erste-Hilfe-Kurse Pflicht — обязательные курсы первой помощи · über die Pflicht · безопасность"
     },
     {
      "de": "Homeoffice",
      "ru": "удалённой работы",
      "wann": "Mehr Homeoffice (Familie und Beruf) — больше удалёнки (семья и работа) · über die Änderung · фирма дарит"
     },
     {
      "de": "Gesundheitsvorsorge",
      "ru": "медосмотра",
      "wann": "Gesundheitscheck jährlich — ежегодный медосмотр · über die Pflicht · здоровье"
     },
     {
      "de": "Firmenchat",
      "ru": "чата фирмы",
      "wann": "Nach Kündigung aus dem Firmenchat entfernt — после увольнения — удаление из чата · über die Änderung · проблема данных"
     },
     {
      "de": "Firmenräume",
      "ru": "помещений фирмы",
      "wann": "Firmenräume privat kostenlos nutzen — помещения фирмы для своих праздников бесплатно · über die Änderung · подарок"
     },
     {
      "de": "Essen",
      "ru": "еды",
      "wann": "Essverbot am Arbeitsplatz (Hygiene) — нельзя есть на рабочем месте · über die Änderung · гигиена"
     },
     {
      "de": "Mobilität",
      "ru": "проезда на работу",
      "wann": "Auto stehen lassen, kostenloses Bahn-Abo — оставить машину, бесплатный проездной · über die Änderung · экология + подарок"
     },
     {
      "de": "Spenden",
      "ru": "пожертвований",
      "wann": "Kleidung spenden (freiwillig) — сдать одежду на благотворительность · über die Änderung · добровольно"
     },
     {
      "de": "Freizeitangebote",
      "ru": "досуга",
      "wann": "Kostenlose Freizeitbadkarte — бесплатный абонемент в бассейн · über die Änderung · дешёвый подарок"
     },
     {
      "de": "Handynutzung",
      "ru": "пользования телефоном",
      "wann": "Keine Handys in der Großküche (Hygiene) — в кухне без телефонов (гигиена) · über die Änderung · гигиена"
     }
    ]
   },
   {
    "titel": "Темы образцов (31)",
    "items": [
     {
      "de": "Dienstkleidung",
      "ru": "рабочей одежды",
      "wann": "Kleiderordnung · über die Pflicht · sauer"
     },
     {
      "de": "Arbeitszeit",
      "ru": "рабочего времени",
      "wann": "Samstagsarbeit · über die Verlängerung · sauer"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Zeitmanagement · über die Pflicht · sauer"
     },
     {
      "de": "Parkkosten",
      "ru": "расходов на парковку",
      "wann": "Firmenparkplatz gebührenpflichtig · über die Erhöhung · sauer"
     },
     {
      "de": "Kostenbeteiligung",
      "ru": "долевого участия в расходах",
      "wann": "Rückenfreundliche Bürostühle · über die Pflicht · sauer"
     },
     {
      "de": "Mobilität",
      "ru": "проезда на работу",
      "wann": "Jobticket oder Firmenfahrrad · über die Änderung · überrascht"
     },
     {
      "de": "Weiterbildung",
      "ru": "повышения квалификации",
      "wann": "Computerkurs außerhalb der Arbeitszeit · über die Pflicht · sauer"
     },
     {
      "de": "Anrede",
      "ru": "обращения",
      "wann": "Alle duzen · über die Änderung · sauer"
     },
     {
      "de": "Anwesenheit",
      "ru": "присутствия",
      "wann": "Verpflichtende Teamsitzungen (офиц.) · über die Pflicht · sauer"
     },
     {
      "de": "Erreichbarkeit",
      "ru": "доступности",
      "wann": "Firmenhandy für alle (офиц.) · über die Pflicht · sauer"
     },
     {
      "de": "Verpflegung",
      "ru": "питания на работе",
      "wann": "Weniger Müll im Betrieb · über die Änderung · sauer"
     },
     {
      "de": "Gehalt",
      "ru": "зарплаты",
      "wann": "Mehr Lohn oder Urlaubstage · über die Erhöhung · überrascht"
     },
     {
      "de": "Drucker",
      "ru": "принтеров",
      "wann": "Ein großer Drucker pro Etage · über die Änderung · sauer"
     },
     {
      "de": "Überstunden",
      "ru": "сверхурочных",
      "wann": "Freizeitausgleich statt Bezahlung · über die Änderung · sauer"
     },
     {
      "de": "Heiztemperatur",
      "ru": "температуры отопления",
      "wann": "Energie sparen · über die Senkung · sauer"
     },
     {
      "de": "Ernährung",
      "ru": "питания",
      "wann": "Vegetarische Küche · über die Änderung · sauer"
     },
     {
      "de": "Mittagessen",
      "ru": "обеда",
      "wann": "Gemeinsames Mittagessen · über die Pflicht · sauer"
     },
     {
      "de": "Ernährung",
      "ru": "питания",
      "wann": "Obst statt Süßigkeiten · über die Änderung · skeptisch"
     },
     {
      "de": "Kinderbetreuung",
      "ru": "присмотра за детьми",
      "wann": "Betriebskindergarten · über die Änderung · überrascht"
     },
     {
      "de": "Geburtstagsfeier",
      "ru": "праздника на день рождения",
      "wann": "Geburtstag des Geschäftsführers · über die Pflicht · sauer"
     },
     {
      "de": "Bonus",
      "ru": "премии",
      "wann": "Bonus ohne Krankheitstage · über die Änderung · überrascht"
     },
     {
      "de": "Mittagspause",
      "ru": "обеденного перерыва",
      "wann": "Kürzere Mittagspause · über die Verkürzung · sauer"
     },
     {
      "de": "Besprechungen",
      "ru": "совещаний",
      "wann": "Meetings online · über die Änderung · sauer"
     },
     {
      "de": "Praktikanten",
      "ru": "стажёров",
      "wann": "Mehr Praktikanten · über die Erhöhung · sauer"
     },
     {
      "de": "Musik",
      "ru": "музыки",
      "wann": "Klassische Musik · über die Änderung · sauer"
     },
     {
      "de": "Büroräume",
      "ru": "офисных помещений",
      "wann": "Bürogestaltung: Großraumbüro (офиц.) · über die Änderung · sauer"
     },
     {
      "de": "Gartenarbeit",
      "ru": "работы в саду",
      "wann": "Mitarbeit im Firmengarten · über die Pflicht · sauer"
     },
     {
      "de": "Strafen",
      "ru": "наказаний",
      "wann": "Verstöße gegen die Sicherheitsvorschriften · über die Erhöhung · skeptisch"
     },
     {
      "de": "Urlaubsgeld",
      "ru": "отпускных",
      "wann": "Betriebliche Kinderbetreuung (офиц.) · über die Änderung · sauer"
     },
     {
      "de": "Raucherpausen",
      "ru": "перекуров",
      "wann": "Zigarettenpausen (офиц.) · über die Änderung · sauer"
     },
     {
      "de": "Personal",
      "ru": "персонала",
      "wann": "Externe Mitarbeitende statt Festanstellung · über die Änderung · sauer"
     }
    ]
   }
  ]
 },
 {
  "id": "aer",
  "titel": "Готовые предложения для блока 2б: «Mich ärgert, dass …»",
  "hint": "85 реальных тем экзамена (зелёные и жёлтые), частые сначала. Выделенный глагол стоит в самом конце. Учить все не нужно: учишь приём, а суть берёшь из задания. Те же предложения — в тренажёре входа v2.1.",
  "groups": [
   {
    "titel": "ВРЕМЯ — суббота, вечера, выходные, курсы, на связи",
    "items": [
     {
      "de": "Mich ärgert, dass wir am Wochenende an einem Training teilnehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны в выходные участвовать в тренинге.",
      "wann": "Kommunikationstraining am Wochenende · über die Pflicht in Sachen Weiterbildung · 2026: 17 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir uns mehr um die Azubis kümmern ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны больше заниматься учениками.",
      "wann": "Azubi-Betreuung · über die Pflicht in Sachen Azubi-Betreuung · 2026: 11 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir auch in der Elternzeit an Besprechungen teilnehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы даже в декрете должны участвовать в совещаниях.",
      "wann": "Elternzeit + Weiterbildungen · über die Pflicht in Sachen Elternzeit · 2026: 10",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir auch am Wochenende erreichbar sein ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны быть на связи и в выходные.",
      "wann": "Betriebliche Erreichbarkeitsregelung · über die Pflicht in Sachen Erreichbarkeit · 2026: 10",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Firma in Schulen vorstellen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны представлять нашу фирму в школах.",
      "wann": "Unternehmen in Schulen vorstellen · über die Pflicht in Sachen Nachwuchswerbung · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Arbeitsplätze selbst aufräumen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны сами убирать свои рабочие места.",
      "wann": "Arbeitsplätze selbst aufräumen · über die Pflicht in Sachen Sauberkeit · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir am Wochenende den Innenhof pflegen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны в выходные ухаживать за двором.",
      "wann": "Innenhof gestalten und pflegen · über die Pflicht in Sachen Gartenarbeit · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir im August und September keinen Urlaub nehmen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам нельзя брать отпуск в августе и сентябре.",
      "wann": "Urlaubssperre wegen Großauftrag · über die Änderung in Sachen Urlaub · 2026: 7",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir zehn Stunden am Tag arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны работать десять часов в день.",
      "wann": "4-Tage-Woche, 10 Stunden pro Tag · über die Verlängerung in Sachen Arbeitszeit · 2026: 7",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir für Fortbildungen einen Urlaubstag nehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны ради обучения брать день отпуска.",
      "wann": "Ein Urlaubstag für Fortbildungen · über die Pflicht in Sachen Fortbildung · 2026: 4",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir noch mehr Fortbildungen besuchen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны посещать ещё больше курсов.",
      "wann": "Mehr Fortbildungen gegen Punkte · über die Pflicht in Sachen Fortbildung · 2026: 4 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir nach Feierabend eine Weiterbildung machen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны проходить обучение после работы.",
      "wann": "Weiterbildung zweimal pro Jahr · über die Pflicht in Sachen Weiterbildung · 2026: 0 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir 24 Stunden am Tag erreichbar sein ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны быть на связи 24 часа в сутки.",
      "wann": "Firmenhandy — 24 Stunden erreichbar · über die Pflicht in Sachen Erreichbarkeit · 2026: 0",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir am Wochenende und an Feiertagen arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны работать в выходные и праздники.",
      "wann": "Am Wochenende und an Feiertagen arbeiten · über die Pflicht in Sachen Wochenendarbeit · 2026: 0 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir jetzt auch am Samstag arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы теперь должны работать и в субботу.",
      "wann": "Samstagsarbeit mit kostenlosem Essen · über die Pflicht in Sachen Samstagsarbeit · 2026: 0 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir samstags an Fortbildungen teilnehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны по субботам участвовать в обучении.",
      "wann": "Fortbildung samstags · über die Pflicht in Sachen Fortbildung · 2026: 0 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir jetzt auch am Samstag arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы теперь должны работать и в субботу.",
      "wann": "An Samstagen arbeiten (120 % Zuschlag) · über die Pflicht in Sachen Samstagsarbeit · 2026: 0 · можно пропустить",
      "st": ""
     }
    ]
   },
   {
    "titel": "ДЕНЬГИ — платим сами",
    "items": [
     {
      "de": "Mich ärgert, dass wir nicht mehr auf dem Firmengelände parken ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя парковаться на территории фирмы.",
      "wann": "Parken nur für Kunden · über die Änderung in Sachen Parkplätze · 2026: 17",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir Überstunden ohne Bezahlung machen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны работать сверхурочно без оплаты.",
      "wann": "Überstunden ohne Bezahlung · über die Pflicht in Sachen Überstunden · 2026: 16",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Dienstkleidung selbst kaufen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны сами покупать себе рабочую одежду.",
      "wann": "Dienstkleidung in Firmenfarben · über die Pflicht in Sachen Dienstkleidung · 2026: 11",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir nicht mehr im Innenhof parken ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя парковаться во дворе.",
      "wann": "Pausenhof statt Parkplatz · über die Änderung in Sachen Parkplätze · 2026: 11",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir im Homeoffice unsere privaten Laptops benutzen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны на удалёнке пользоваться своими личными ноутбуками.",
      "wann": "Homeoffice mit privatem Laptop · über die Änderung in Sachen Homeoffice · 2026: 6",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir für Überstunden kein Geld mehr bekommen ⟦sollen⟧.",
      "ru": "Меня злит, что мы больше не должны получать деньги за сверхурочные.",
      "wann": "Überstunden als Freizeit — Geld für Büromöbel · über die Änderung in Sachen Überstunden · 2026: 5",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir die Fahrkosten selbst bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны сами оплачивать дорогу.",
      "wann": "Verschiedene Einsatzorte · über die Änderung in Sachen Einsatzorte · 2026: 4",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir jetzt jeden Monat 5 Euro für das Obst bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы теперь должны каждый месяц платить 5 евро за фрукты.",
      "wann": "Obst — 5 Euro monatlich · über die Änderung in Sachen Obst · 2026: 3",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir für Überstunden kein Geld mehr bekommen ⟦sollen⟧.",
      "ru": "Меня злит, что мы больше не должны получать деньги за сверхурочные.",
      "wann": "Überstunden nur als Freizeit · über die Änderung in Sachen Überstunden · 2026: 2",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir jeden Monat 20 Euro für das Parken bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны каждый месяц платить 20 евро за парковку.",
      "wann": "Im Firmengebäude parken: 20 Euro · über die Pflicht in Sachen Parkkosten · 2026: 0",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir für das Parken 50 Euro bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны платить за парковку 50 евро.",
      "wann": "Parkplatz: 50 Euro Gebühr · über die Änderung in Sachen Parkkosten · 2026: 0",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Weiterbildung selbst bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны сами оплачивать своё обучение.",
      "wann": "Fortbildung 5-mal im Jahr — selbst bezahlen · über die Änderung in Sachen Weiterbildung · 2026: 0",
      "st": ""
     }
    ]
   },
   {
    "titel": "СВОБОДА — запреты, контроль, правила",
    "items": [
     {
      "de": "Mich ärgert, dass wir schon am ersten Tag eine Krankmeldung vorlegen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны предоставлять больничный уже в первый день.",
      "wann": "Ärztliche Krankmeldung · über die Pflicht in Sachen Krankmeldung · 2026: 20",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir keine Überstunden mehr machen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя работать сверхурочно.",
      "wann": "Keine Überstunden · über die Änderung in Sachen Überstunden · 2026: 19",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Handys nur noch in den Pausen benutzen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам можно пользоваться телефонами только в перерывах.",
      "wann": "Privathandy nur in den Pausen · über die Änderung in Sachen Handynutzung · 2026: 16",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir den ganzen Urlaub bis Jahresende nehmen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны взять весь отпуск до конца года.",
      "wann": "Resturlaub · über die Pflicht in Sachen Resturlaub · 2026: 15",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Handys im Büro nicht mehr aufladen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя заряжать телефоны в офисе.",
      "wann": "Private Geräte nicht aufladen · über die Änderung in Sachen Privatgeräte · 2026: 15",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir bei der Arbeit nicht mehr privat telefonieren ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя звонить на работе по личным делам.",
      "wann": "Privattelefonate verboten · über die Änderung in Sachen Handynutzung · 2026: 12",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir nur noch einen Tag pro Woche im Homeoffice arbeiten ⟦dürfen⟧.",
      "ru": "Меня злит, что нам можно работать из дома только один день в неделю.",
      "wann": "Homeoffice nur 1 Tag pro Woche · über die Änderung in Sachen Homeoffice · 2026: 12",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir schon im Oktober den Urlaub für das ganze Jahr planen ⟦sollen⟧.",
      "ru": "Меня злит, что мы уже в октябре должны планировать отпуск на весь год.",
      "wann": "Urlaubsplanung schon im Oktober · über die Pflicht in Sachen Urlaubsplanung · 2026: 11",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass unsere Gleitzeit abgeschafft ⟦wird⟧.",
      "ru": "Меня злит, что наш скользящий график отменяют.",
      "wann": "Gleitzeit wird abgeschafft · über die Änderung in Sachen Gleitzeit · 2026: 9",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir keine Jeans und keine Sportschuhe mehr tragen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя носить джинсы и кроссовки.",
      "wann": "Dresscode · über die Pflicht in Sachen Kleidung · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir auf zwei Urlaubstage verzichten ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны отказаться от двух дней отпуска.",
      "wann": "Zwei Urlaubstage für Weihnachten–Neujahr · über die Pflicht in Sachen Urlaub · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir die Kamera immer eingeschaltet lassen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны всегда держать камеру включённой.",
      "wann": "Videokamera immer an · über die Pflicht in Sachen Videokonferenzen · 2026: 7",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir im Sommer keine kurze Kleidung mehr tragen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам больше нельзя летом носить короткую одежду.",
      "wann": "Kurze Kleidung ist verboten · über die Änderung in Sachen Kleidung · 2026: 6",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir nur noch Englisch miteinander sprechen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны говорить друг с другом только по-английски.",
      "wann": "Nur noch Englisch sprechen · über die Pflicht in Sachen Sprache · 2026: 5",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir alle im August Urlaub nehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы все должны брать отпуск в августе.",
      "wann": "Urlaub während der Betriebsferien · über die Pflicht in Sachen Urlaubsplanung · 2026: 4",
      "st": ""
     }
    ]
   },
   {
    "titel": "ФИРМА ТРАТИТ И ПЕРЕСТРАИВАЕТ — курсы, переезд, офис, онлайн",
    "items": [
     {
      "de": "Mich ärgert, dass wir mit der Firma in eine andere Stadt umziehen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны переезжать с фирмой в другой город.",
      "wann": "Firmenumzug · über die Änderung in Sachen Standort · 2026: 35",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir an einem Workshop teilnehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны участвовать в семинаре.",
      "wann": "Workshop zum Zeitmanagement · über die Pflicht in Sachen Weiterbildung · 2026: 34 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass die Firma keine festen Kollegen mehr einstellen ⟦will⟧.",
      "ru": "Меня злит, что фирма больше не хочет нанимать постоянных коллег.",
      "wann": "Stellenbesetzung mit Leiharbeitern · über die Änderung in Sachen Personal · 2026: 14",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir einen Spanischkurs machen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны пройти курс испанского.",
      "wann": "Spanischkurs · über die Pflicht in Sachen Sprachkurse · 2026: 14 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Kunden nur noch online treffen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны встречаться с клиентами только онлайн.",
      "wann": "Kurze Dienstreisen nur online · über die Änderung in Sachen Dienstreisen · 2026: 9",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass einige Kollegen jetzt ihre Hunde ins Büro mitbringen ⟦dürfen⟧.",
      "ru": "Меня злит, что некоторым коллегам теперь можно приводить собак в офис.",
      "wann": "Hunde im Büro erlaubt · über die Änderung in Sachen Bürohunde · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir auch in den Pausen im Chat Probleme lösen ⟦sollen⟧.",
      "ru": "Меня злит, что мы даже в перерывах должны решать проблемы в чате.",
      "wann": "Chat einrichten · über die Pflicht in Sachen Kommunikation · 2026: 7",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir an Weiterbildungen nur noch online teilnehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны участвовать в обучении только онлайн.",
      "wann": "Weiterbildungen nur online · über die Änderung in Sachen Weiterbildung · 2026: 6",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Lohnabrechnung selbst herunterladen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны сами скачивать свой расчётный лист.",
      "wann": "Papierlose Gehaltsabrechnung · über die Änderung in Sachen Lohnabrechnung · 2026: 4",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass unsere Bürowände durch Glas ersetzt ⟦werden⟧.",
      "ru": "Меня злит, что стены наших кабинетов заменяют на стеклянные.",
      "wann": "Bürowände aus Glas · über die Änderung in Sachen Bürogestaltung · 2026: 3",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir keinen eigenen Schreibtisch mehr ⟦haben⟧.",
      "ru": "Меня злит, что у нас больше нет своего письменного стола.",
      "wann": "Desksharing: kein eigener Schreibtisch · über die Änderung in Sachen Arbeitsplätze · 2026: 0",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir alle zusammen in einem Großraumbüro arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы все вместе должны работать в одном опен-спейсе.",
      "wann": "Großraumbüro · über die Änderung in Sachen Büroräume · 2026: 0",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir an einer Weiterbildung teilnehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны участвовать в курсе повышения квалификации.",
      "wann": "Weiterbildung „Mit Kunden kommunizieren“ · über die Pflicht in Sachen Weiterbildung · 2026: 0 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir an einem Seminar teilnehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны участвовать в семинаре.",
      "wann": "Seminar: Kommunikation und Arbeitsklima · über die Pflicht in Sachen Weiterbildung · 2026: 0 · можно пропустить",
      "st": ""
     }
    ]
   },
   {
    "titel": "ФИРМА УРЕЗАЕТ — всё на нас",
    "items": [
     {
      "de": "Mich ärgert, dass wir noch mehr Aufgaben übernehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны брать на себя ещё больше задач.",
      "wann": "Zusätzliche Aufgaben · über die Erhöhung in Sachen Arbeitsbelastung · 2026: 20",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass unsere Kantine geschlossen ⟦wird⟧.",
      "ru": "Меня злит, что нашу столовую закрывают.",
      "wann": "Schließung der Kantine · über die Änderung in Sachen Kantine · 2026: 15",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unsere Büros erst ab Oktober heizen ⟦dürfen⟧.",
      "ru": "Меня злит, что нам можно отапливать кабинеты только с октября.",
      "wann": "Sparpläne: Heizen erst ab Oktober · über die Senkung in Sachen Heiztemperatur · 2026: 15",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir einen Kollegen für sechs Monate nach Italien schicken ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны отправить коллегу на шесть месяцев в Италию.",
      "wann": "Auslandseinsatz in Italien · über die Pflicht in Sachen Auslandseinsatz · 2026: 14",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass die Firmen-Kita freitags geschlossen ⟦ist⟧.",
      "ru": "Меня злит, что детский сад фирмы по пятницам закрыт.",
      "wann": "Kita am Freitag geschlossen · über die Änderung in Sachen Kinderbetreuung · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unseren Kaffee von zu Hause mitbringen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны приносить кофе из дома.",
      "wann": "Getränke nicht mehr bereitgestellt · über die Änderung in Sachen Getränke · 2026: 5",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir nur noch halb so viel arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны работать вдвое меньше.",
      "wann": "Kurzarbeit · über die Verkürzung in Sachen Arbeitszeit · 2026: 2",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir im Winter weniger heizen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны зимой меньше топить.",
      "wann": "Energie sparen: weniger heizen · über die Senkung in Sachen Heiztemperatur · 2026: 0",
      "st": ""
     }
    ]
   },
   {
    "titel": "НЕСПРАВЕДЛИВО — одним можно, другим нет",
    "items": [
     {
      "de": "Mich ärgert, dass wir unsere Handys nicht mehr benutzen ⟦dürfen⟧, die Chefs aber schon.",
      "ru": "Меня злит, что нам больше нельзя пользоваться телефонами, а начальству можно.",
      "wann": "Handyverbot — nicht für Chefs · über die Änderung in Sachen Handynutzung · 2026: 13",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass nur Fahrgemeinschaften einen Zuschuss ⟦bekommen⟧.",
      "ru": "Меня злит, что доплату получают только те, кто ездит вместе.",
      "wann": "Fahrgemeinschaft mit Benzinzuschuss · über die Änderung in Sachen Fahrtkosten · 2026: 11",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass alle Raucher 15 Minuten länger arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что все курящие должны работать на 15 минут дольше.",
      "wann": "Raucherpause: 15 Minuten länger arbeiten · über die Verlängerung in Sachen Arbeitszeit · 2026: 8",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass Kollegen ohne Kinder im Sommer keinen Urlaub mehr ⟦bekommen⟧.",
      "ru": "Меня злит, что коллеги без детей больше не получают отпуск летом.",
      "wann": "Urlaubsplanung: Sommer nur für Eltern · über die Änderung in Sachen Urlaubsplanung · 2026: 0",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass nur Radfahrer einen Zuschuss ⟦bekommen⟧.",
      "ru": "Меня злит, что доплату получают только велосипедисты.",
      "wann": "Fahrradzuschuss — Autofahrer nicht · über die Änderung in Sachen Fahrtkosten · 2026: 0",
      "st": ""
     }
    ]
   },
   {
    "titel": "ПОДАРОК ФИРМЫ ЗА НАШ СЧЁТ",
    "items": [
     {
      "de": "Mich ärgert, dass wir 35 Euro weniger Gehalt bekommen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны получать на 35 евро меньше зарплаты.",
      "wann": "Fitnessstudio statt 35 Euro Gehalt · über die Senkung in Sachen Gehalt · 2026: 19",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir das Jobticket mit unserem Gehalt bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны оплачивать проездной из своей зарплаты.",
      "wann": "Jobticket · über die Änderung in Sachen Jobticket · 2026: 17",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir jeden Monat 15 Euro für das Fitnessstudio bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны каждый месяц платить 15 евро за фитнес-зал.",
      "wann": "Fitnessstudio: 15 Euro im Monat · über die Änderung in Sachen Fitnessstudio · 2026: 10",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir die Versicherung für den Laptop selbst bezahlen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны сами платить за страховку ноутбука.",
      "wann": "Firmenlaptop: Versicherung selbst bezahlen · über die Pflicht in Sachen Laptopversicherung · 2026: 0",
      "st": ""
     }
    ]
   },
   {
    "titel": "СОБЫТИЕ, АКЦИЯ, СБОР ДЕНЕГ",
    "items": [
     {
      "de": "Mich ärgert, dass wir an einem sozialen Tag ehrenamtlich arbeiten ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны бесплатно работать на социальном дне.",
      "wann": "Soziales Engagement statt Betriebsausflug · über die Änderung in Sachen Betriebsausflug · 2026: 14",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir auf unsere Weihnachtsferien verzichten ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны отказаться от своих рождественских каникул.",
      "wann": "Wochenendreise statt Weihnachtsferien · über die Änderung in Sachen Weihnachtsferien · 2026: 13",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir am Samstag zum Betriebsausflug fahren ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны в субботу ехать в корпоративную поездку.",
      "wann": "Betriebsausflug am Samstag · über die Pflicht in Sachen Betriebsausflug · 2026: 6 · можно пропустить",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir am Wochenende Bäume pflanzen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны в выходные сажать деревья.",
      "wann": "Einsatz für die Umwelt: Bäume pflanzen · über die Pflicht in Sachen Umweltschutz · 2026: 6",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir jeden Monat 5 Euro für Geschenke bezahlen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны каждый месяц платить 5 евро на подарки.",
      "wann": "Geburtstagsgeschenke: 5 Euro im Monat · über die Pflicht in Sachen Geburtstagsgeschenke · 2026: 5",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir unser Essen selbst mitbringen ⟦müssen⟧.",
      "ru": "Меня злит, что мы обязаны сами приносить себе еду.",
      "wann": "Betriebsausflug mit eigenem Essen · über die Pflicht in Sachen Verpflegung · 2026: 4",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir am Wochenende zum Teambuilding in eine andere Stadt fahren ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны в выходные ехать на тимбилдинг в другой город.",
      "wann": "Teambuilding-Event am Wochenende · über die Pflicht in Sachen Teambuilding · 2026: 0 · можно пропустить",
      "st": ""
     }
    ]
   },
   {
    "titel": "ПОЛЕЗНАЯ ЦЕЛЬ — экология, здоровье",
    "items": [
     {
      "de": "Mich ärgert, dass wir weniger drucken und kopieren ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны меньше печатать и копировать.",
      "wann": "Papierverbrauch begrenzen · über die Senkung in Sachen Papierverbrauch · 2026: 6",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass wir auf Dienstreisen die Bahn statt des Autos nehmen ⟦sollen⟧.",
      "ru": "Меня злит, что мы должны ездить в командировки на поезде, а не на машине.",
      "wann": "Geschäftsreisen mit der Bahn statt mit dem Auto · über die Änderung in Sachen Dienstreisen · 2026: 5",
      "st": ""
     },
     {
      "de": "Mich ärgert, dass es in der Kantine kein Fleisch mehr ⟦gibt⟧.",
      "ru": "Меня злит, что в столовой больше нет мяса.",
      "wann": "Nur vegetarisches Menü, dafür teurer · über die Änderung in Sachen Ernährung · 2026: 0",
      "st": ""
     }
    ]
   }
  ]
 }
];
const MUSTER = [
 {
  "n": 0,
  "titel": "Текст-джокер",
  "typ": "—",
  "g": "—",
  "aufgabe": "",
  "aufgabeRu": "",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦[ТЕМА]⟧ gestritten, und ich bin ehrlich gesagt ziemlich sauer darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦[ТЕМЫ]⟧, и я, честно говоря, довольно зол из-за этого."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦[суть из задания] sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦[суть из задания]⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 163
 },
 {
  "n": 1,
  "titel": "Kleiderordnung",
  "typ": "T2",
  "g": "G1",
  "aufgabe": "Alle Mitarbeiter in Ihrer Firma sollen einheitliche Kleidung tragen. Die Reinigungskosten soll aber jeder privat übernehmen.",
  "aufgabeRu": "Все сотрудники вашей фирмы должны носить одинаковую одежду. Однако расходы на чистку каждый оплачивает сам.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Dienstkleidung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦рабочей одежды⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦die Reinigung unserer Kleidung selbst bezahlen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦сами платить за чистку своей одежды⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel, die die Mitarbeiter selbst aufbringen müssten⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег, которые сотрудникам пришлось бы собирать самим⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der hohe Preis⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦высокая цена⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 167
 },
 {
  "n": 2,
  "titel": "Samstagsarbeit",
  "typ": "T1",
  "g": "G2",
  "aufgabe": "Alle Mitarbeiter in Ihrer Firma sollen in Zukunft auch samstags arbeiten. Es gibt keinen Zuschlag.",
  "aufgabeRu": "Все сотрудники вашей фирмы в будущем должны работать и по субботам. Доплаты нет.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Verlängerung⟧ in Sachen ⟦Arbeitszeit⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦продлении⟧ в вопросе ⟦рабочего времени⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦jetzt auch samstags ohne Zuschlag arbeiten sollen⟧.",
    "ru": "Меня злит, что мы ⟦теперь должны работать и по субботам без доплаты⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert von den Mitarbeitern viel Freizeit und von ihren Familien viel Verständnis⟧.",
    "ru": "Во-первых, ⟦реализация требует от сотрудников много свободного времени, а от их семей — много понимания⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 169
 },
 {
  "n": 3,
  "titel": "Zeitmanagement",
  "typ": "T1",
  "g": "G7",
  "aufgabe": "Alle Mitarbeiter sollen an einem Workshop für Zeitmanagement teilnehmen.",
  "aufgabeRu": "Все сотрудники должны принять участие в семинаре по тайм-менеджменту.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Weiterbildung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦повышения квалификации⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦an einem Workshop teilnehmen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦участвовать в семинаре⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 164
 },
 {
  "n": 4,
  "titel": "Firmenparkplatz gebührenpflichtig",
  "typ": "T2",
  "g": "G1",
  "aufgabe": "Die Mitarbeiter sollen in Zukunft für das Parken auf dem Firmenparkplatz Gebühren zahlen.",
  "aufgabeRu": "В будущем сотрудники должны платить за парковку на парковке фирмы.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Erhöhung⟧ in Sachen ⟦Parkkosten⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦повышении⟧ в вопросе ⟦расходов на парковку⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦für das Parken bezahlen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦платить за парковку⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel, die die Mitarbeiter selbst aufbringen müssten⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег, которые сотрудникам пришлось бы собирать самим⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der hohe Preis⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦высокая цена⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 165
 },
 {
  "n": 5,
  "titel": "Rückenfreundliche Bürostühle",
  "typ": "T2",
  "g": "G3",
  "aufgabe": "Für alle Mitarbeiter sollen rückenfreundliche Bürostühle angeschafft werden. Die Hälfte der Kosten sollen sie selbst bezahlen.",
  "aufgabeRu": "Для всех сотрудников закупят стулья, полезные для спины. Половину стоимости они должны оплатить сами.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Kostenbeteiligung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦долевого участия в расходах⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦die Hälfte der neuen Stühle selbst bezahlen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦сами оплатить половину новых стульев⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel, die die Mitarbeiter selbst aufbringen müssten⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег, которые сотрудникам пришлось бы собирать самим⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der hohe Preis⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦высокая цена⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 168
 },
 {
  "n": 6,
  "titel": "Jobticket oder Firmenfahrrad",
  "typ": "T4",
  "g": "G4",
  "aufgabe": "Ihr Arbeitgeber möchte allen Mitarbeitern entweder ein Firmenfahrrad oder monatlich einen 50-Euro-Zuschuss zum Jobticket geben.",
  "aufgabeRu": "Работодатель хочет дать всем сотрудникам либо служебный велосипед, либо ежемесячную доплату 50 евро к проездному.",
  "rot": "выбор «A или B»",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Mobilität⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦überrascht⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦проезда на работу⟧, и я, честно говоря, ⟦довольно удивлён этим⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦zwischen Fahrrad und Jobticket wählen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦выбирать между велосипедом и проездным⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 165
 },
 {
  "n": 7,
  "titel": "Computerkurs außerhalb der Arbeitszeit",
  "typ": "T1",
  "g": "G7",
  "aufgabe": "Alle Mitarbeiter sollen einen verpflichtenden Computerkurs außerhalb der Arbeitszeit besuchen. Die Firma übernimmt die Kosten.",
  "aufgabeRu": "Все сотрудники должны пройти обязательный компьютерный курс вне рабочего времени. Расходы берёт на себя фирма.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Weiterbildung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦повышения квалификации⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦nach Feierabend einen Computerkurs besuchen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦после работы ходить на компьютерные курсы⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert von den Mitarbeitern viel Freizeit und von ihren Familien viel Verständnis⟧.",
    "ru": "Во-первых, ⟦реализация требует от сотрудников много свободного времени, а от их семей — много понимания⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 168
 },
 {
  "n": 8,
  "titel": "Alle duzen",
  "typ": "T6",
  "g": "G5",
  "aufgabe": "Für ein besseres Betriebsklima sollen sich zukünftig alle duzen – auch Vorgesetzte und Kunden.",
  "aufgabeRu": "Для лучшей атмосферы в будущем все должны обращаться друг к другу на «ты» — в том числе к начальству и клиентам.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Anrede⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦обращения⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦auch unsere Vorgesetzten und Kunden duzen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦говорить «ты» даже начальству и клиентам⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert viel Geduld von allen Kollegen und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует много терпения от всех коллег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 168
 },
 {
  "n": 9,
  "titel": "Verpflichtende Teamsitzungen (офиц.)",
  "typ": "T1",
  "g": "G5",
  "aufgabe": "Alle Mitarbeiter sollen verpflichtet werden, an regelmäßigen Teamsitzungen teilzunehmen, auch wenn diese außerhalb ihrer Arbeitszeit stattfinden.",
  "aufgabeRu": "Всех сотрудников обяжут участвовать в регулярных собраниях команды, даже если они проходят вне рабочего времени.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Anwesenheit⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦присутствия⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦auch nach Feierabend an Teamsitzungen teilnehmen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦и после работы участвовать в собраниях⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert von den Mitarbeitern viel Freizeit und von ihren Familien viel Verständnis⟧.",
    "ru": "Во-первых, ⟦реализация требует от сотрудников много свободного времени, а от их семей — много понимания⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 169
 },
 {
  "n": 10,
  "titel": "Firmenhandy für alle (офиц.)",
  "typ": "T1",
  "g": "G6",
  "aufgabe": "Alle Mitarbeiter sollen ein Firmenhandy bekommen, damit sie immer erreichbar sind – auch am Abend und an den Wochenenden.",
  "aufgabeRu": "Все сотрудники получат служебный телефон, чтобы всегда быть на связи — и вечером, и в выходные.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Erreichbarkeit⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦доступности⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦auch am Abend und am Wochenende erreichbar sein sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦быть на связи и вечером, и в выходные⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert von den Mitarbeitern viel Freizeit und von ihren Familien viel Verständnis⟧.",
    "ru": "Во-первых, ⟦реализация требует от сотрудников много свободного времени, а от их семей — много понимания⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 171
 },
 {
  "n": 11,
  "titel": "Weniger Müll im Betrieb",
  "typ": "T3",
  "g": "G4",
  "aufgabe": "Die Mitarbeiter sollen Verpackungsmüll sparen. Es gibt neue Kühlschränke und Mikrowellen. Alle Snackautomaten sollen entfernt werden.",
  "aufgabeRu": "Сотрудники должны производить меньше упаковочного мусора. Есть новые холодильники и микроволновки. Все автоматы со снеками уберут.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Verpflegung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦питания на работе⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass ⟦unsere Snackautomaten entfernt werden⟧.",
    "ru": "Меня злит, что ⟦наши автоматы со снеками убирают⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 162
 },
 {
  "n": 12,
  "titel": "Mehr Lohn oder Urlaubstage",
  "typ": "T4",
  "g": "G1",
  "aufgabe": "Für mehr Zufriedenheit soll es entweder etwas mehr Lohn oder zwei zusätzliche Urlaubstage für alle geben.",
  "aufgabeRu": "Для большей удовлетворённости всем дадут либо немного больше зарплаты, либо два дополнительных дня отпуска.",
  "rot": "выбор «A или B»",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Erhöhung⟧ in Sachen ⟦Gehalt⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦überrascht⟧ darüber.",
    "ru": "В команде спорят об ⟦повышении⟧ в вопросе ⟦зарплаты⟧, и я, честно говоря, ⟦довольно удивлён этим⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦zwischen Lohn und Urlaub wählen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦выбирать между зарплатой и отпуском⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 165
 },
 {
  "n": 13,
  "titel": "Ein großer Drucker pro Etage",
  "typ": "T6",
  "g": "G6",
  "aufgabe": "Alle Drucker in den Büros sollen abgeschafft werden, stattdessen soll es pro Etage einen großen Drucker auf dem Flur geben.",
  "aufgabeRu": "Все принтеры в кабинетах уберут, вместо этого на каждом этаже в коридоре будет один большой принтер.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Drucker⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦принтеров⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦nur noch einen Drucker pro Etage haben⟧.",
    "ru": "Меня злит, что у нас ⟦теперь только один принтер на этаж⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große Veränderungen im Arbeitsalltag und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших перемен в повседневной работе и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 167
 },
 {
  "n": 14,
  "titel": "Freizeitausgleich statt Bezahlung",
  "typ": "T3",
  "g": "G2",
  "aufgabe": "Überstunden können ab sofort nur noch als Freizeit ausgeglichen werden. Die Auszahlung ist nicht mehr erlaubt.",
  "aufgabeRu": "Сверхурочные с этого момента можно компенсировать только отгулами. Выплата больше не разрешена.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Überstunden⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦сверхурочных⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦für Überstunden kein Geld mehr bekommen sollen⟧.",
    "ru": "Меня злит, что мы ⟦больше не должны получать деньги за сверхурочные⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung bedeutet für die Mitarbeiter eine zusätzliche finanzielle Belastung⟧.",
    "ru": "Во-первых, ⟦реализация означает для сотрудников дополнительную финансовую нагрузку⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 165
 },
 {
  "n": 15,
  "titel": "Energie sparen",
  "typ": "T3",
  "g": "G4",
  "aufgabe": "Es soll nicht mehr so viel geheizt werden. Wenn es kalt ist, können die Mitarbeiter in Winterkleidung arbeiten.",
  "aufgabeRu": "Будут меньше топить. Если холодно, сотрудники могут работать в зимней одежде.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Senkung⟧ in Sachen ⟦Heiztemperatur⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦снижении⟧ в вопросе ⟦температуры отопления⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦im Büro in Winterkleidung arbeiten sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦работать в офисе в зимней одежде⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Maßnahme hat sich in vielen Unternehmen unserer Branche nicht bewährt⟧.",
    "ru": "Во-первых, ⟦эта мера не оправдала себя во многих компаниях нашей отрасли⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise kenne ich aus meiner früheren Firma eine ähnliche Situation: Dort wurde eine ähnliche Regelung eingeführt, und am Ende waren viele Kollegen unzufrieden und fühlten sich bevormundet.",
    "ru": "Например, я знаю похожую ситуацию по своей прежней фирме: там ввели похожее правило, и в итоге многие коллеги были недовольны и чувствовали, что за них всё решают (как за детей)."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦die strenge Kontrolle⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦строгий контроль⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 162
 },
 {
  "n": 16,
  "titel": "Vegetarische Küche",
  "typ": "T3",
  "g": "G9",
  "aufgabe": "In der Betriebskantine soll nur noch vegetarisches Essen angeboten werden. Wer Fleisch essen möchte, muss es von zu Hause mitbringen.",
  "aufgabeRu": "В столовой будут предлагать только вегетарианскую еду. Кто хочет мяса — приносит еду из дома.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Ernährung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦питания⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass ⟦es in der Kantine kein Fleisch mehr gibt⟧.",
    "ru": "Меня злит, что ⟦в столовой больше нет мяса⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Maßnahme hat sich in vielen Unternehmen unserer Branche nicht bewährt⟧.",
    "ru": "Во-первых, ⟦эта мера не оправдала себя во многих компаниях нашей отрасли⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise kenne ich aus meiner früheren Firma eine ähnliche Situation: Dort wurde eine ähnliche Regelung eingeführt, und am Ende waren viele Kollegen unzufrieden und fühlten sich bevormundet.",
    "ru": "Например, я знаю похожую ситуацию по своей прежней фирме: там ввели похожее правило, и в итоге многие коллеги были недовольны и чувствовали, что за них всё решают (как за детей)."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦die strenge Kontrolle⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦строгий контроль⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 163
 },
 {
  "n": 17,
  "titel": "Gemeinsames Mittagessen",
  "typ": "T2",
  "g": "G5",
  "aufgabe": "Jeden Freitag soll das Mittagessen von einem Cateringservice geliefert werden. Die Kosten sollen die Angestellten tragen.",
  "aufgabeRu": "Каждую пятницу обед будет доставлять кейтеринговая служба. Расходы несут сотрудники.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Mittagessen⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦обеда⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦jeden Freitag das Mittagessen selbst bezahlen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦каждую пятницу сами платить за обед⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel, die die Mitarbeiter selbst aufbringen müssten⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег, которые сотрудникам пришлось бы собирать самим⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der hohe Preis⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦высокая цена⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 167
 },
 {
  "n": 18,
  "titel": "Obst statt Süßigkeiten",
  "typ": "T3",
  "g": "G3",
  "aufgabe": "Im Pausenraum soll es keine Süßigkeiten mehr geben. Stattdessen gibt es frisches Obst.",
  "aufgabeRu": "В комнате отдыха больше не будет сладостей. Вместо них — свежие фрукты.",
  "rot": "«благородная цель» (здоровье)",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Ernährung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦skeptisch⟧.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦питания⟧, и я, честно говоря, ⟦настроен довольно скептически⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass ⟦es im Pausenraum keine Süßigkeiten mehr gibt⟧.",
    "ru": "Меня злит, что ⟦в комнате отдыха больше нет сладостей⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Maßnahme hat sich in vielen Unternehmen unserer Branche nicht bewährt⟧.",
    "ru": "Во-первых, ⟦эта мера не оправдала себя во многих компаниях нашей отрасли⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise kenne ich aus meiner früheren Firma eine ähnliche Situation: Dort wurde eine ähnliche Regelung eingeführt, und am Ende waren viele Kollegen unzufrieden und fühlten sich bevormundet.",
    "ru": "Например, я знаю похожую ситуацию по своей прежней фирме: там ввели похожее правило, и в итоге многие коллеги были недовольны и чувствовали, что за них всё решают (как за детей)."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦die strenge Kontrolle⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦строгий контроль⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 161
 },
 {
  "n": 19,
  "titel": "Betriebskindergarten",
  "typ": "T5",
  "g": "G7",
  "aufgabe": "Ab September soll ein Betriebskindergarten mit 25 Plätzen eingeführt werden.",
  "aufgabeRu": "С сентября откроют корпоративный детский сад на 25 мест.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Kinderbetreuung⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦überrascht⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦присмотра за детьми⟧, и я, честно говоря, ⟦довольно удивлён этим⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass ⟦der Kindergarten nur 25 Plätze hat⟧.",
    "ru": "Меня злит, что ⟦в детском саду только 25 мест⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 164
 },
 {
  "n": 20,
  "titel": "Geburtstag des Geschäftsführers",
  "typ": "T2",
  "g": "G5",
  "aufgabe": "Für den Geburtstag des Geschäftsführers soll eine große Party organisiert werden. Jeder soll 50 Euro beitragen.",
  "aufgabeRu": "На день рождения директора устроят большую вечеринку. Каждый должен внести 50 евро.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Geburtstagsfeier⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦праздника на день рождения⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦50 Euro für eine Party bezahlen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦заплатить 50 евро за вечеринку⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise kenne ich aus meiner früheren Firma eine ähnliche Situation: Dort sollte jeder Geld für eine Feier geben, und am Ende fühlten sich viele Kollegen unter Druck gesetzt und waren unzufrieden.",
    "ru": "Например, я знаю похожую ситуацию по своей прежней фирме: там каждый должен был сдавать деньги на праздник, и в итоге многие коллеги чувствовали давление и были недовольны."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der hohe Preis⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦высокая цена⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "Eine Feier sollte Freude machen und keine Pflicht sein. Ein freiwilliger Beitrag in beliebiger Höhe wäre eine faire Lösung.",
    "ru": "Праздник должен приносить радость, а не быть обязанностью. Добровольный взнос любого размера был бы справедливым решением."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 171
 },
 {
  "n": 21,
  "titel": "Bonus ohne Krankheitstage",
  "typ": "T5",
  "g": "G3",
  "aufgabe": "Mitarbeiter, die im ganzen Jahr an keinem Tag krankheitsbedingt gefehlt haben, sollen einen Bonus bekommen.",
  "aufgabeRu": "Сотрудники, которые за весь год ни дня не пропустили по болезни, получат премию.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Bonus⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦überrascht⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦премии⟧, и я, честно говоря, ⟦довольно удивлён этим⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass ⟦kranke Kollegen keinen Bonus bekommen⟧.",
    "ru": "Меня злит, что ⟦болевшие коллеги не получают премию⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦die strenge Kontrolle⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦строгий контроль⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 163
 },
 {
  "n": 22,
  "titel": "Kürzere Mittagspause",
  "typ": "T3",
  "g": "G9",
  "aufgabe": "Die Mittagspause soll statt einer Stunde nur noch 30 Minuten betragen. Dafür haben die Mitarbeiter früher Feierabend.",
  "aufgabeRu": "Обеденный перерыв будет длиться не час, а только 30 минут. Зато сотрудники раньше уходят домой.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Verkürzung⟧ in Sachen ⟦Mittagspause⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦сокращении⟧ в вопросе ⟦обеденного перерыва⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦nur noch 30 Minuten Mittagspause haben⟧.",
    "ru": "Меня злит, что у нас ⟦теперь только 30 минут на обед⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert strenge Kontrollen und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует строгого контроля и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 164
 },
 {
  "n": 23,
  "titel": "Meetings online",
  "typ": "T6",
  "g": "G6",
  "aufgabe": "Um Zeit und Kosten zu sparen, sollen Meetings nur noch online stattfinden.",
  "aufgabeRu": "Чтобы сэкономить время и деньги, совещания будут проходить только онлайн.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Besprechungen⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦совещаний⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦unsere Kollegen nur noch online treffen sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦встречаться с коллегами только онлайн⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert eine komplette Umstellung unserer Arbeitsweise und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует полной перестройки нашего способа работы и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 168
 },
 {
  "n": 24,
  "titel": "Mehr Praktikanten",
  "typ": "T6",
  "g": "G7",
  "aufgabe": "Da es viel zu tun gibt, sollen in Zukunft mehr Praktikanten eingestellt werden.",
  "aufgabeRu": "Так как работы много, в будущем будут нанимать больше стажёров.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Erhöhung⟧ in Sachen ⟦Praktikanten⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦повышении⟧ в вопросе ⟦стажёров⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦immer mehr Praktikanten einarbeiten sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦вводить в курс дела всё больше практикантов⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert viel Geduld von allen Kollegen und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует много терпения от всех коллег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 166
 },
 {
  "n": 25,
  "titel": "Klassische Musik",
  "typ": "T6",
  "g": "G3",
  "aufgabe": "In allen Büros soll während der Arbeit klassische Musik gespielt werden, damit sich die Mitarbeiter wohler fühlen.",
  "aufgabeRu": "Во всех офисах во время работы будет играть классическая музыка, чтобы сотрудники чувствовали себя комфортнее.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Musik⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦музыки⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦den ganzen Tag klassische Musik hören sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦весь день слушать классическую музыку⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert viel Geduld von allen Kollegen und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует много терпения от всех коллег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 168
 },
 {
  "n": 26,
  "titel": "Bürogestaltung: Großraumbüro (офиц.)",
  "typ": "T6",
  "g": "G6",
  "aufgabe": "In Ihrer Firma soll im Großraumbüro gearbeitet werden. Die Geschäftsführung meint, offene Räume sind gut für das Arbeitsklima.",
  "aufgabeRu": "В вашей фирме будут работать в опен-спейсе. Руководство считает, что открытые пространства хороши для атмосферы.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Büroräume⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦офисных помещений⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦alle zusammen in einem Großraumbüro arbeiten sollen⟧.",
    "ru": "Меня злит, что мы ⟦все вместе должны работать в одном опен-спейсе⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert eine komplette Umstellung unserer Arbeitsweise und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует полной перестройки нашего способа работы и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦die strenge Kontrolle⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦строгий контроль⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 168
 },
 {
  "n": 27,
  "titel": "Mitarbeit im Firmengarten",
  "typ": "T1",
  "g": "G4",
  "aufgabe": "Die Mitarbeiter sollen in ihrer Freizeit beim Anlegen und Pflegen eines Firmengartens mithelfen.",
  "aufgabeRu": "Сотрудники должны в свободное время помогать обустраивать корпоративный сад и ухаживать за ним.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Pflicht⟧ in Sachen ⟦Gartenarbeit⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦обязанности⟧ в вопросе ⟦работы в саду⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦in unserer Freizeit im Firmengarten arbeiten sollen⟧.",
    "ru": "Меня злит, что мы должны ⟦в своё свободное время работать в саду фирмы⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert von den Mitarbeitern viel Freizeit und von ihren Familien viel Verständnis⟧.",
    "ru": "Во-первых, ⟦реализация требует от сотрудников много свободного времени, а от их семей — много понимания⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 169
 },
 {
  "n": 28,
  "titel": "Verstöße gegen die Sicherheitsvorschriften",
  "typ": "T3",
  "g": "G8",
  "aufgabe": "Es gab in letzter Zeit immer wieder Verstöße gegen die Sicherheitsvorschriften. Sie sollen in Zukunft streng bestraft werden.",
  "aufgabeRu": "В последнее время постоянно нарушают правила техники безопасности. В будущем за это будут строго наказывать.",
  "rot": "«благородная цель» (безопасность)",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Erhöhung⟧ in Sachen ⟦Strafen⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦skeptisch⟧.",
    "ru": "В команде спорят об ⟦повышении⟧ в вопросе ⟦наказаний⟧, и я, честно говоря, ⟦настроен довольно скептически⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦für jeden Fehler bestraft werden sollen⟧.",
    "ru": "Меня злит, что ⟦нас должны наказывать за каждую ошибку⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert strenge Kontrollen und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует строгого контроля и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 163
 },
 {
  "n": 29,
  "titel": "Betriebliche Kinderbetreuung (офиц.)",
  "typ": "T2",
  "g": "G1",
  "aufgabe": "Die Mitarbeiter sollen ab dem nächsten Jahr kein Urlaubsgeld mehr bekommen, um die Einrichtung einer betriebseigenen Kita zu finanzieren.",
  "aufgabeRu": "Со следующего года сотрудники больше не будут получать отпускные, чтобы профинансировать собственный детсад фирмы.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Urlaubsgeld⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦отпускных⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦kein Urlaubsgeld mehr bekommen sollen⟧.",
    "ru": "Меня злит, что мы ⟦больше не должны получать отпускные⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel, die die Mitarbeiter selbst aufbringen müssten⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег, которые сотрудникам пришлось бы собирать самим⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der hohe Preis⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦высокая цена⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 165
 },
 {
  "n": 30,
  "titel": "Zigarettenpausen (офиц.)",
  "typ": "T3",
  "g": "G8",
  "aufgabe": "Die Mitarbeiter dürfen ab sofort nur noch während der geregelten Pausenzeiten rauchen. Zusätzliche Zigarettenpausen sind nicht mehr erlaubt.",
  "aufgabeRu": "С этого момента курить можно только в официальные перерывы. Дополнительные перекуры больше не разрешены.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Raucherpausen⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦перекуров⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass wir ⟦nur noch in den Pausen rauchen dürfen⟧.",
    "ru": "Меня злит, что ⟦нам можно курить только в перерывах⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert strenge Kontrollen und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует строгого контроля и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 165
 },
 {
  "n": 31,
  "titel": "Externe Mitarbeitende statt Festanstellung",
  "typ": "T6",
  "g": "G6",
  "aufgabe": "Um flexibler zu sein, möchte die Firma neue Aufgaben in Zukunft an externe Mitarbeitende vergeben, statt neue Kollegen fest einzustellen.",
  "aufgabeRu": "Чтобы быть гибче, фирма хочет в будущем отдавать новые задачи внешним исполнителям, а не нанимать новых коллег в штат.",
  "rot": "",
  "saetze": [
   {
    "id": "1",
    "de": "Hallo zusammen!",
    "ru": "Всем привет!"
   },
   {
    "id": "2",
    "de": "Im Team wird über ⟦die Änderung⟧ in Sachen ⟦Personal⟧ gestritten, und ich bin ehrlich gesagt ziemlich ⟦sauer⟧ darüber.",
    "ru": "В команде спорят об ⟦изменении⟧ в вопросе ⟦персонала⟧, и я, честно говоря, ⟦довольно зол из-за этого⟧."
   },
   {
    "id": "2б",
    "de": "Mich ärgert, dass ⟦die Firma keine neuen Kollegen fest einstellen will⟧.",
    "ru": "Меня злит, что ⟦фирма не хочет брать новых коллег на постоянную работу⟧."
   },
   {
    "id": "3",
    "de": "Mich stört konkret:",
    "ru": "Меня конкретно не устраивает:"
   },
   {
    "id": "4",
    "de": "Erstens: ⟦Die Umsetzung erfordert große finanzielle Mittel und einen hohen organisatorischen Aufwand⟧.",
    "ru": "Во-первых, ⟦реализация требует больших денег и больших организационных затрат⟧."
   },
   {
    "id": "5",
    "de": "Beispielsweise haben einige Unternehmen unserer Branche diese Maßnahme bereits getestet, jedoch keine guten Ergebnisse erzielt. Insofern spiegelt dies einen kritischen Trend wider, da immer mehr Unternehmen solche Maßnahmen wieder aufgeben.",
    "ru": "Например, некоторые компании нашей отрасли уже опробовали эту меру, однако не добились хороших результатов. В этом смысле это отражает критическую тенденцию, так как всё больше компаний снова отказываются от таких мер."
   },
   {
    "id": "6",
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist ⟦der zusätzliche Stress⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это ⟦дополнительный стресс⟧. Это могло бы привести к недовольству в команде."
   },
   {
    "id": "8",
    "de": "Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.",
    "ru": "Я при всём желании не могу представить себе ни одного возможного плюса. Не хочу высасывать что-то из пальца."
   },
   {
    "id": "9",
    "de": "(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass die Maßnahme in dieser Form nicht umgesetzt werden sollte.",
    "ru": "(Я не вижу здесь абсолютно никакого плюса.) Минусы настолько очевидны, что меру в таком виде не следует внедрять."
   },
   {
    "id": "10",
    "de": "Deshalb schlage ich vor, dass jeder seine Meinung sagt und Vor- und Nachteile benennt.",
    "ru": "Поэтому я предлагаю, чтобы каждый высказал своё мнение и назвал плюсы и минусы."
   },
   {
    "id": "11",
    "de": "Am Ende ist es wichtig, dass wir wie ein Mann geschlossen dahinterstehen. Lasst uns darüber diskutieren. Ich bin gespannt auf eure Meinungen!",
    "ru": "В конце концов важно, чтобы мы все как один стояли за решением. Давайте обсудим это. Мне интересно ваше мнение!"
   },
   {
    "id": "11",
    "de": "Viel Spaß heute\n[Vorname]",
    "ru": "Хорошего (весёлого) вам дня\n[Имя]"
   }
  ],
  "woerter": 166
 }
];
