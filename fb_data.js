/* Forumsbeitrag — конструктор v4.2 (18.12.2026) · v4.1 + П13: блоки 8–9 «плюсов нет» (корректор) — главный вариант,
   «Natürlich … moderner Arbeitgeber» + «Trotz dieses Vorteils …» — запас. Вставки «reales Problem» / «Rahmenbedingungen» убраны.
   Метка КОРРЕКТОРУ — новое в v4, язык показать корректору. Собрано FB_v41_patch.js → FB_v42_patch.js — руками не править. */

const DATA_VERSION = "4.2";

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
  "ru": "Довод 2 — личная конструкция через «mir» и «Wir …» (Блок 7 удалён)",
  "st": "ok",
  "kopf": "Блок 7 (пример по отделу) полностью удалён ради оптимального объёма (~155–175 слов). После двоеточия «ist Folgendes:» пишешь обычное простое предложение с «Wir» — без сложных придаточных с «dass» и без перестановки глагола в конец.",
  "frames": [
   {
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir […]. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: мы […]. Это могло бы привести к недовольству в команде.",
    "wann": "ЕДИНЫЙ КАРКАС НА ВСЕ ТЕМЫ · строго «mir» + двоеточие + «Wir …» + стандартный хвост",
    "st": "korr"
   }
  ],
  "groups": [
   {
    "titel": "Как заполнять «Wir […]» — 4 простых шаблона (полный список — во вкладке «Wir …»)",
    "items": [
     {
      "de": "Wir müssten [действие из задания].",
      "ru": "Нам пришлось бы [сделать X].",
      "wann": "Обязанность, доп. задачи, курсы, суббота: Wir müssten am Samstag an Fortbildungen teilnehmen.",
      "key": "wir_muessen",
      "joker": true,
      "st": "korr"
     },
     {
      "de": "Wir müssten [X] aus eigener Tasche bezahlen.",
      "ru": "Нам пришлось бы оплачивать [X] из своего кармана.",
      "wann": "Деньги и сборы: Wir müssten jeden Monat 20 Euro für das Parken aus eigener Tasche bezahlen.",
      "key": "wir_geld",
      "st": "korr"
     },
     {
      "de": "Wir dürften [X] nicht mehr [глагол].",
      "ru": "Нам больше нельзя было бы [делать X].",
      "wann": "Запреты: Wir dürften unsere Handys während der Arbeitszeit nicht mehr benutzen.",
      "key": "wir_duerfen",
      "st": "korr"
     },
     {
      "de": "Wir müssten auf [X] verzichten.",
      "ru": "Нам пришлось бы отказаться от [X].",
      "wann": "Отмены и закрытия: Wir müssten auf unsere Kantine / die Gleitzeit / zwei Urlaubstage verzichten.",
      "key": "wir_verzichten",
      "st": "korr"
     }
    ]
   }
  ],
  "falle": "После «ist Folgendes:» идёт самостоятельное предложение с большой буквы: «Wir …». Глагол стоит на обычном 2-м месте (müssten / dürften / haben), инфинитив в конце. Хвост «Das könnte zu Unzufriedenheit im Team führen.» всегда один и тот же — никаких исключений не учим. Глагол с «бы»: sollen / müssen → müssten, dürfen → dürften (❌ mussten — это прошлое «пришлось»). Из задания: «Alle Mitarbeiter …» → Wir; ihr- → unser- с тем же окончанием (ihre → unsere, ihren → unseren, ihrem → unserem); sich → uns. Ловушка «свой»: по-русски годится для любого лица, а в немецком ihre = их, unsere = наши."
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
  "de": "Block 6 (Wir …) — без Блока 7",
  "ru": "Довод 2 (6): «Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir […]. Das könnte zu Unzufriedenheit im Team führen.» Блок 7 удалён — объём сразу в идеале (~155–175 слов)."
 },
 {
  "de": "Block 8–9 (keine Vorteile)",
  "ru": "8: «Ich kann mir beim besten Willen keinen möglichen Vorteil vorstellen. Ich will mir nichts aus den Fingern saugen.» 9: «(Ich sehe hier absolut keinen Vorteil.) Die Nachteile sind so deutlich, dass …». Подарки фирмы — можно запас: «Natürlich … moderner Arbeitgeber» + «Trotz dieses Vorteils …»."
 },
 {
  "de": "Vor der Abgabe",
  "ru": "Проверка: везде «ihr / euch / eure» (не Sie)? В Блоке 6 — «mir», после двоеточия «Wir müssten / dürften» (ü!) и «unser-» вместо «ihr-»? В Блоке 8 — «mir … vorstellen», «aus den Fingern»? В Блоке 9 — «Die Nachteile sind so deutlich, dass …»? Возврат (9), предложение (10), финал и подпись (11) на месте?"
 }
];
const SEKTOREN = [
 {
  "s": "ФИРМА ТРАТИТ / МОДЕРНИЗАЦИЯ",
  "wer": "курсы, ремонт, праздники, поездки, аутсорс, опен-спейс, чат, онлайн",
  "d1": "Каркас 1 ★ (erfordert große finanzielle Mittel / Umstellung / Schulungen)",
  "d2": "Wir müssten [фраза из задания].",
  "bsp": "5а (праздник/сбор → 5б-2) · 8–9: плюсов нет"
 },
 {
  "s": "ДЕНЬГИ (ПЛАТИМ САМИ)",
  "wer": "взносы, платная парковка, одежда за свой счёт, доля расходов",
  "d1": "Каркас 1 (… die die Mitarbeiter selbst aufbringen müssten) или Каркас 2 (finanzielle Belastung)",
  "d2": "Wir müssten [X] aus eigener Tasche bezahlen.",
  "bsp": "5а (сборы → 5б-2) · 8–9: плюсов нет"
 },
 {
  "s": "ВРЕМЯ (СУББОТА, ВЕЧЕРА)",
  "wer": "работа по субботам, курсы после работы, 24/7 на связи, уход за садом",
  "d1": "Каркас 1 (viel Freizeit + Verständnis) или Каркас 2 (zeitliche Belastung)",
  "d2": "Wir müssten [действие из задания].",
  "bsp": "5а (запасной — 5б-1) · 8–9: плюсов нет"
 },
 {
  "s": "СВОБОДА (ЗАПРЕТЫ, КОНТРОЛЬ)",
  "wer": "телефоны, перекуры, больничный с 1-го дня, дресс-код, камеры, отпуск",
  "d1": "Каркас 1 (strenge Kontrollen) или Каркас 2 (psychische Belastung)",
  "d2": "Wir dürften [X] nicht mehr [глагол].",
  "bsp": "5а или 5б-3 (bevormundet) · 8–9: плюсов нет"
 },
 {
  "s": "ФИРМА ЭКОНОМИТ / УРЕЗАЕТ",
  "wer": "закрытие кантины/Kita, 19 °C, нет напитков, Kurzarbeit, отмена Gleitzeit",
  "d1": "Каркас 2 (zusätzliche finanzielle / zeitliche / organisatorische Belastung)",
  "d2": "Wir müssten auf [X] verzichten.",
  "bsp": "5а (запасной — 5б-1) · 8–9: плюсов нет"
 },
 {
  "s": "ПОДАРКИ ФИРМЫ",
  "wer": "детсад, спортзал, бассейн, бонусы, фрукты",
  "d1": "Каркас 1 ★ (große finanzielle Mittel und einen hohen organisatorischen Aufwand)",
  "d2": "Wir haben (in unserer Abteilung) sehr unterschiedliche Lebenssituationen, und nur wenige Kollegen würden davon profitieren.",
  "bsp": "5а · 8–9: плюсов нет (запас — плюс «moderner Arbeitgeber»)"
 },
 {
  "s": "ДВОЙНЫЕ СТАНДАРТЫ",
  "wer": "отпуск летом только родителям, доплата только велосипедистам, телефоны можно только шефам",
  "d1": "Каркас 3 (Diese Regelung benachteiligt viele Kollegen und ist ungerecht.)",
  "d2": "Wir müssten / Wir dürften … nicht mehr … (что теряем мы — слова из задания)",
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
  "id": "wir",
  "tab": "Wir … (Блок 6)",
  "titel": "Готовые фразы после «Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: …»",
  "hint": "После двоеточия всегда простое предложение с «Wir»: глагол сразу на 2-м месте (müssten / dürften / haben), инфинитив в конце. Дальше всегда хвост: «Das könnte zu Unzufriedenheit im Team führen.»",
  "groups": [
   {
    "titel": "Базовые модели (4 шт. — на 100 % тем)",
    "items": [
     {
      "de": "Wir müssten [фраза из задания].",
      "ru": "Нам пришлось бы [сделать X].",
      "wann": "Обязанность, курсы, доп. задачи, суббота",
      "st": "korr"
     },
     {
      "de": "Wir müssten [X] aus eigener Tasche bezahlen.",
      "ru": "Нам пришлось бы платить за [X] из своего кармана.",
      "wann": "Деньги, парковка, одежда, сборы",
      "st": "korr"
     },
     {
      "de": "Wir dürften [X] nicht mehr [глагол].",
      "ru": "Нам больше нельзя было бы [делать X].",
      "wann": "Запреты: телефоны, одежда, перекуры",
      "st": "korr"
     },
     {
      "de": "Wir müssten auf [X] verzichten.",
      "ru": "Нам пришлось бы отказаться от [X].",
      "wann": "Отмены и закрытия: столовая, Gleitzeit, отпуск",
      "st": "korr"
     }
    ]
   },
   {
    "titel": "Реальные темы (Alle Information) — «Wir müssten …»",
    "items": [
     {
      "de": "Wir müssten zusätzliche Aufgaben übernehmen.",
      "ru": "Нам пришлось бы брать на себя дополнительные задачи.",
      "wann": "Zusätzliche Aufgaben",
      "st": "korr"
     },
     {
      "de": "Wir müssten schon ab dem ersten Krankheitstag eine ärztliche Krankmeldung vorlegen.",
      "ru": "Нам пришлось бы уже с первого дня болезни приносить больничный.",
      "wann": "Krankmeldung",
      "st": "korr"
     },
     {
      "de": "Wir müssten an einem Workshop zum Zeitmanagement teilnehmen.",
      "ru": "Нам пришлось бы участвовать в семинаре по тайм-менеджменту.",
      "wann": "Zeitmanagement",
      "st": "korr"
     },
     {
      "de": "Wir müssten unsere Handys während der Arbeitszeit im Aufenthaltsraum aufbewahren.",
      "ru": "Нам пришлось бы хранить телефоны в рабочее время в комнате отдыха.",
      "wann": "Privattelefonate",
      "st": "korr"
     },
     {
      "de": "Wir müssten auch am Wochenende an Weiterbildungen teilnehmen.",
      "ru": "Нам пришлось бы и в выходные участвовать в обучении.",
      "wann": "Weiterbildung am Wochenende",
      "st": "korr"
     },
     {
      "de": "Wir müssten einen Spanischkurs besuchen.",
      "ru": "Нам пришлось бы посещать курс испанского.",
      "wann": "Spanischkurs",
      "st": "korr"
     },
     {
      "de": "Wir müssten rund um die Uhr auf Nachrichten reagieren.",
      "ru": "Нам пришлось бы круглосуточно отвечать на сообщения.",
      "wann": "Firmenhandy",
      "st": "korr"
     },
     {
      "de": "Wir müssten an Wochenenden und Feiertagen arbeiten.",
      "ru": "Нам пришлось бы работать в выходные и праздники.",
      "wann": "Wochenende / Feiertage",
      "st": "korr"
     },
     {
      "de": "Wir müssten Kleidung in den Firmenfarben selbst kaufen.",
      "ru": "Нам пришлось бы самим покупать одежду в цветах фирмы.",
      "wann": "Dienstkleidung",
      "st": "korr"
     },
     {
      "de": "Wir müssten für den Firmenlaptop eine Versicherung abschließen und selbst bezahlen.",
      "ru": "Нам пришлось бы оформлять страховку на ноутбук и самим платить.",
      "wann": "Firmenlaptop",
      "st": "korr"
     },
     {
      "de": "Wir müssten in Schulen das Unternehmen vorstellen.",
      "ru": "Нам пришлось бы представлять фирму в школах.",
      "wann": "Unternehmen vorstellen",
      "st": "korr"
     },
     {
      "de": "Wir müssten für jede Raucherpause 15 Minuten länger arbeiten.",
      "ru": "Нам пришлось бы за каждый перекур работать на 15 минут дольше.",
      "wann": "Zigarettenpause",
      "st": "korr"
     },
     {
      "de": "Wir müssten unsere Lohnabrechnung selbst im Intranet herunterladen.",
      "ru": "Нам пришлось бы самим скачивать расчётный лист из интранета.",
      "wann": "Lohnabrechnung",
      "st": "korr"
     },
     {
      "de": "Wir müssten unseren Urlaub während der Betriebsferien im August nehmen.",
      "ru": "Нам пришлось бы брать отпуск во время общих каникул в августе.",
      "wann": "Betriebsferien",
      "st": "korr"
     },
     {
      "de": "Wir müssten jeden Monat 20 Euro für das Parken bezahlen.",
      "ru": "Нам пришлось бы каждый месяц платить 20 € за парковку.",
      "wann": "Parken",
      "st": "korr"
     },
     {
      "de": "Wir müssten für das Obst monatlich 5 Euro bezahlen.",
      "ru": "Нам пришлось бы платить за фрукты 5 € в месяц.",
      "wann": "Obst",
      "st": "korr"
     },
     {
      "de": "Wir müssten unsere Arbeitsplätze selbst aufräumen.",
      "ru": "Нам пришлось бы самим убирать рабочие места.",
      "wann": "Aufräumen",
      "st": "korr"
     },
     {
      "de": "Wir müssten unsere Fortbildungen selbst bezahlen.",
      "ru": "Нам пришлось бы самим платить за обучение.",
      "wann": "Fortbildung selbst bezahlen",
      "st": "korr"
     },
     {
      "de": "Wir müssten ausschließlich Englisch miteinander sprechen.",
      "ru": "Нам пришлось бы говорить друг с другом только по-английски.",
      "wann": "Englisch",
      "st": "korr"
     },
     {
      "de": "Wir müssten jeden Monat 5 Euro für Geburtstagsgeschenke einzahlen.",
      "ru": "Нам пришлось бы каждый месяц сдавать 5 € на подарки.",
      "wann": "Geburtstagsgeschenke",
      "st": "korr"
     },
     {
      "de": "Wir müssten zehn Stunden am Tag arbeiten.",
      "ru": "Нам пришлось бы работать по десять часов в день.",
      "wann": "4-Tage-Woche",
      "st": "korr"
     },
     {
      "de": "Wir müssten an einem Seminar für Konfliktmanagement teilnehmen.",
      "ru": "Нам пришлось бы участвовать в семинаре по конфликтам.",
      "wann": "Konfliktmanagement",
      "st": "korr"
     },
     {
      "de": "Wir müssten einen Plan für die Betreuung der Auszubildenden erstellen.",
      "ru": "Нам пришлось бы составлять план опеки над учениками.",
      "wann": "Azubi-Betreuung",
      "st": "korr"
     },
     {
      "de": "Wir müssten am Wochenende Bäume im Stadtwald pflanzen.",
      "ru": "Нам пришлось бы в выходные сажать деревья в городском лесу.",
      "wann": "Umwelt",
      "st": "korr"
     },
     {
      "de": "Wir müssten am Samstag an einem Betriebsausflug teilnehmen.",
      "ru": "Нам пришлось бы в субботу участвовать в корпоративной поездке.",
      "wann": "Betriebsausflug",
      "st": "korr"
     },
     {
      "de": "Wir müssten im Homeoffice unsere privaten Laptops benutzen.",
      "ru": "Нам пришлось бы на удалёнке пользоваться личными ноутбуками.",
      "wann": "Homeoffice, privater Laptop",
      "st": "korr"
     },
     {
      "de": "Wir müssten in Online-Meetings ständig die Kamera eingeschaltet lassen.",
      "ru": "Нам пришлось бы на онлайн-встречах всё время держать камеру включённой.",
      "wann": "Videokamera",
      "st": "korr"
     },
     {
      "de": "Wir müssten im August und September auf unseren Urlaub verzichten.",
      "ru": "Нам пришлось бы в августе и сентябре отказаться от отпуска.",
      "wann": "Urlaubssperre",
      "st": "korr"
     },
     {
      "de": "Wir müssten auf zwei Urlaubstage verzichten.",
      "ru": "Нам пришлось бы отказаться от двух дней отпуска.",
      "wann": "Weihnachten–Neujahr",
      "st": "korr"
     },
     {
      "de": "Wir müssten den Innenhof auch am Wochenende pflegen.",
      "ru": "Нам пришлось бы ухаживать за двором и в выходные.",
      "wann": "Innenhof",
      "st": "korr"
     },
     {
      "de": "Wir müssten für Fortbildungen einen Urlaubstag nehmen.",
      "ru": "Нам пришлось бы брать день отпуска на обучение.",
      "wann": "Urlaubstag für Fortbildungen",
      "st": "korr"
     },
     {
      "de": "Wir müssten unser Essen für den Betriebsausflug selbst zubereiten und mitbringen.",
      "ru": "Нам пришлось бы самим готовить и приносить еду на поездку.",
      "wann": "Ausflug mit eigenem Essen",
      "st": "korr"
     },
     {
      "de": "Wir müssten Kaffee und Getränke von zu Hause mitbringen.",
      "ru": "Нам пришлось бы приносить кофе и напитки из дома.",
      "wann": "Getränke",
      "st": "korr"
     },
     {
      "de": "Wir müssten freitags selbst für die Betreuung unserer Kinder sorgen.",
      "ru": "Нам пришлось бы по пятницам самим искать присмотр за детьми.",
      "wann": "Kita am Freitag",
      "st": "korr"
     },
     {
      "de": "Wir müssten die Fahrkosten zu den Einsatzorten selbst bezahlen.",
      "ru": "Нам пришлось бы самим платить за дорогу до объектов.",
      "wann": "Einsatzorte",
      "st": "korr"
     },
     {
      "de": "Wir müssten für weniger Geld nur noch halb so viel arbeiten.",
      "ru": "Нам пришлось бы работать вдвое меньше за меньшие деньги.",
      "wann": "Kurzarbeit",
      "st": "korr"
     }
    ]
   },
   {
    "titel": "Запреты из реальных тем — «Wir dürften …»",
    "items": [
     {
      "de": "Wir dürften während der Arbeitszeit unsere privaten Handys nicht mehr benutzen.",
      "ru": "Нам в рабочее время больше нельзя было бы пользоваться личными телефонами.",
      "wann": "Handynutzung verboten",
      "st": "korr"
     },
     {
      "de": "Wir dürften im Sommer keine kurze Kleidung mehr tragen.",
      "ru": "Нам летом больше нельзя было бы носить короткую одежду.",
      "wann": "Kurze Kleidung",
      "st": "korr"
     },
     {
      "de": "Wir dürften keine privaten Geräte mehr aufladen.",
      "ru": "Нам больше нельзя было бы заряжать личные устройства.",
      "wann": "Private Geräte",
      "st": "korr"
     },
     {
      "de": "Wir dürften keine Überstunden mehr machen.",
      "ru": "Нам больше нельзя было бы работать сверхурочно.",
      "wann": "Keine Überstunden",
      "st": "korr"
     },
     {
      "de": "Wir dürften nicht mehr im Innenhof parken.",
      "ru": "Нам больше нельзя было бы парковаться во дворе.",
      "wann": "Pausenhof statt Parkplatz",
      "st": "korr"
     },
     {
      "de": "Wir dürften am Arbeitsplatz nichts mehr essen.",
      "ru": "Нам на рабочем месте больше ничего нельзя было бы есть.",
      "wann": "Essverbot",
      "st": "korr"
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦[действие из задания]⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦[действие из задания]⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 158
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦die Reinigung unserer Dienstkleidung aus eigener Tasche bezahlen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦платить за чистку рабочей одежды из своего кармана⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦auch am Samstag arbeiten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦работать и по субботам⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦an einem Seminar für Zeitmanagement teilnehmen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦участвовать в семинаре по тайм-менеджменту⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦die Parkgebühren aus eigener Tasche bezahlen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦платить за парковку из своего кармана⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦die Hälfte der Kosten für die neuen Bürostühle aus eigener Tasche bezahlen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦платить половину стоимости новых стульев из своего кармана⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir ⟦haben (in unserer Abteilung) sehr unterschiedliche Lebenssituationen, und nur wenige Kollegen würden davon profitieren⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: у нас ⟦(в отделе) очень разные жизненные ситуации, и лишь немногие коллеги получили бы от этого пользу⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦nach Feierabend an einer Computerschulung teilnehmen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦после работы проходить компьютерное обучение⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦auch unsere Vorgesetzten duzen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦обращаться на «ты» даже к начальству⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦an regelmäßigen Teamsitzungen nach Feierabend teilnehmen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦участвовать в регулярных собраниях после работы⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦auch nach Feierabend erreichbar sein⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦быть на связи и после работы⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦unsere Snacks selbst mitbringen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦приносить перекус с собой⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 159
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦die Arbeit der Kollegen an ihren zusätzlichen freien Tagen miterledigen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦делать работу коллег в их дополнительные выходные⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦für jeden Ausdruck in einen anderen Raum gehen und warten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦за каждой распечаткой идти в другую комнату и ждать⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦auf die Bezahlung unserer Überstunden verzichten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦отказаться от оплаты сверхурочных⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 160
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦im Büro in Winterkleidung arbeiten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦работать в офисе в зимней одежде⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 157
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦jeden Tag vegetarisch essen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦каждый день есть вегетарианское⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 156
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦das gemeinsame Mittagessen jeden Freitag aus eigener Tasche bezahlen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦каждую пятницу платить за совместный обед из своего кармана⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦unsere Süßigkeiten selbst kaufen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦покупать сладости самим⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 155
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir ⟦haben (in unserer Abteilung) sehr unterschiedliche Lebenssituationen, und nur wenige Kollegen würden davon profitieren⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: у нас ⟦(в отделе) очень разные жизненные ситуации, и лишь немногие коллеги получили бы от этого пользу⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦eine große Party für den Geschäftsführer organisieren und 50 Euro bezahlen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦организовать большую вечеринку для директора и заплатить 50 евро⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir ⟦haben (in unserer Abteilung) sehr unterschiedliche Lebenssituationen, und nur wenige Kollegen würden davon profitieren⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: у нас ⟦(в отделе) очень разные жизненные ситуации, и лишь немногие коллеги получили бы от этого пользу⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦in der Mittagspause schnell essen und sofort weiterarbeiten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦в обед быстро есть и сразу работать дальше⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦alle Besprechungen nur noch online machen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦проводить все совещания только онлайн⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦die Praktikanten einarbeiten und betreuen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦вводить стажёров в курс дела и опекать их⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦den ganzen Tag bei Musik arbeiten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦весь день работать под музыку⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦unsere eigenen Büros aufgeben⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦отказаться от своих кабинетов⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦in unserer Freizeit im Firmengarten arbeiten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦в свободное время работать в саду фирмы⟧. Это могло бы привести к недовольству в команде."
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦ständig Angst vor Strafen haben⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦постоянно бояться наказаний⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 158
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦auf unser Urlaubsgeld verzichten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦отказаться от своих отпускных⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 160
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir dürften ⟦außerhalb der Pausen⟧ nicht mehr ⟦rauchen⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам больше нельзя было бы ⟦курить вне перерывов⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 160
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
    "de": "Und was mir noch Kopfzerbrechen bereitet, ist Folgendes: Wir müssten ⟦die externen Mitarbeitenden einarbeiten⟧. Das könnte zu Unzufriedenheit im Team führen.",
    "ru": "И что мне ещё доставляет головную боль, так это следующее: нам пришлось бы ⟦вводить внешних исполнителей в курс дела⟧. Это могло бы привести к недовольству в команде."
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
  "woerter": 159
 }
];
