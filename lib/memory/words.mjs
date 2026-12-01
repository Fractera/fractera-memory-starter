// СЛОВА, КОТОРЫЕ ПАМЯТЬ ГОВОРИТ ЧЕЛОВЕКУ, — НА ДВУХ ЯЗЫКАХ (181-10).
//
// 🎯 СЛОВО ВЛАДЕЛЬЦА 2026-09-10, ДОСЛОВНО: «информация о таких ошибках у тебя
// возвращается без использования искусственного интеллекта, так как наши
// приложения мультиязычные это информация об ошибках в данный момент должна
// поддерживать два языка и в будущем должна быть масштабированных до 82».
//
// 🔒 КОД ОТКАЗА — ВЕЧНЫЙ, СЛОВА — ПЕРЕВОДИМЫЕ. Наружу всегда едут ОБА: `refusal`
// (или `error`) читает машина, `what_happened` читает человек. Переведи мы код —
// сломались бы приборы и агент; оставь мы одни слова — переводить было бы нечего.
//
// 🔒 ЯЗЫК ПРИХОДИТ ПАРАМЕТРОМ ВЫЗОВА, А НЕ УГАДЫВАЕТСЯ СЛУЖБОЙ. Память не знает,
// кто её зовёт и на каком языке говорит человек по ту сторону: у бота свой язык,
// у страницы — свой, у прибора никакого. Спрашивающий знает — он и говорит.
//
// 🔒 УМОЛЧАНИЕ — РУССКИЙ, И ЭТО СОХРАНЕНИЕ ПОВЕДЕНИЯ, А НЕ ВЫБОР ЯЗЫКА ПРОЕКТА.
// До этого шага все ответы были русскими; сделай мы умолчанием английский, бот
// заговорил бы с владельцем по-английски МОЛЧА, ничего не сломав. Неизвестный
// язык падает на английский — тот же закон, что у словарей экранов.
//
// 🔒 КАК ЭТО ДОРАСТЁТ ДО 82 ЯЗЫКОВ: сюда добавляются ветки с теми же ключами —
// файлом от внешней модели, как везде в проекте. Ни один код при этом не
// меняется, и ни одна строка кода не правится: `say()` берёт ветку по имени.
// 🛑 ПРОПУЩЕННЫЙ КЛЮЧ НЕ ПАДАЕТ И НЕ МОЛЧИТ: он деградирует до английского, а
// затем до самого кода. Код на экране некрасив и честен — он говорит «перевода
// нет», а пустое место сказало бы «всё в порядке».

/** Язык по умолчанию, когда зовущий его не назвал. */
export const DEFAULT_LANG = "ru"

/** Язык, до которого деградирует незнакомый. */
const FALLBACK_LANG = "en"

export const WORDS = {
  en: {
    // ── форма ответа человеку (206-10, требование владельца 2026-09-16) ──────
    "answer-feedback": "Comment on this answer if it does not suit you — your comment is used to teach the model.",
    "answer-found": "Here is what I found:",
    "answer-not-parsed": "What I could not do: parse your words into facts —",
    "answer-unclassified": "I could not classify this record into any category: it does not fit any service used in the project now, and I could not pick a suitable solution among those that could be taken into development — but I did save your request to the database. If you want to clarify what it may be connected to, continue the conversation and I will tell you more.",
    "answer-kept": "Kept in your memory:",
    "answer-object-kept": "The object is kept in your memory's history.",
    "answer-object-lead": "You uploaded {kind}. In short:",
    "answer-understood": "If I understood you correctly, you meant:",
    // ── отказы размышления: коды из `think.mjs` ──────────────────────────────
    "think-answer-unusable": "the model answered off-form — the phrase could not be parsed",
    "think-cli-missing": "this machine has neither an OpenAI key nor Claude Code: without one of them memory does not think",
    "think-key-rejected": "OpenAI rejected the node's key — replace it on the core's keys page; memory thinks with it",
    "think-no-money": "the OpenAI account of the node's key has no paid balance — top it up, memory thinks with it",
    "think-backup-subscription": "The OpenAI account of the node's key has no paid balance: the backup channel is used — the Anthropic subscription. Be careful: frequent automatic use of a subscription can lead to limits or a blocked account (Anthropic's terms: automatic access goes through an API key; a subscription's limits assume ordinary personal use).",
    "think-not-authorized": "Claude Code is not signed in — sign in with the subscription on this computer (the node page «Claude Code subscription»)",
    "think-quota-exhausted": "the subscription window is used up — memory will think again once it renews",
    "think-subscription-disabled":
      "the organisation has disabled Claude Code subscription access: enable it in the organisation settings or give the machine an Anthropic key",
    "think-thread-unknown": "that thread of reasoning no longer exists: ask again without the identifier, and memory will start a new one",
    "think-timed-out": "the model did not answer within the time given",
    "think-unreachable": "the model is unreachable",

    // ── отказы на входе и в хранилище ────────────────────────────────────────
    "need-text": "the call was rejected at the door: there is nothing to remember — «text» is required",
    "store-unreachable": "the store is unreachable",
    "columns-unreadable": "could not read what is already there",
    "read-failed": "could not read",
    "journal-clear-failed": "the journal could not be cleared — it is left as it was",

    // ── отказы самой двери: они случаются РАНЬШЕ глагола (181-10) ──────────
    "bad-json": "the request body is not JSON — memory was not called",
    "missing-params": "required fields are missing: {names}",
    "no-access": "access denied: this door needs the node data key (X-Data-Secret) or an element's own key (X-Element-Key or X-Node-Key)",
    "bad-element-key": "access denied: X-Element-Key is <element id>.<mac>, written to the element by the node installer — this one does not match",
    "space-not-yours": "{from} is not your space: an element's own key keeps and reads only in its own space — leave from out, or name your own id",
    "inside-memory": "something failed inside memory — the call did not go through",
    "not-built": "the contract does not declare such a method: methods are added one at a time, deliberately",
    "unsafe-name": "that name is not allowed",

    // ── честные «ничего не нашлось»: не ошибки, но тоже слова человеку ───────
    "no-facts-in-phrase": "there are no facts about the person in this phrase",
    "nothing-known": "nothing is written down about this person",
    "no-exact-match": "nothing matches the question exactly — here is everything that is known",
    // 🔒 ЧЕСТНОЕ «НЕ ЗНАЮ» (201-6): «вот всё, что известно» на конкретный вопрос — это не ответ, а
    // перекладывание работы на того, кто спросил, и повод принять чужой факт за свой.
    "dont-know": "I do not know this: nothing about it is written down",
    "known-count": "known: {n}",
    "journal-entries": "the journal holds {n} entries",
    "journal-empty": "the journal is empty: memory has done nothing since it was last cleared",
    "journal-cleared":
      "entries erased: {n}. Knowledge about people is untouched — only the story of the work is forgotten",
    "journal-was-empty": "the journal was empty anyway",
  },
  ru: {
    // ── форма ответа человеку (206-10, требование владельца 2026-09-16) ──────
    "answer-feedback": "Прокомментируйте ответ, если он вас не устраивает, — ваш комментарий пойдёт на обучение модели.",
    "answer-found": "Вот что нашлось:",
    "answer-not-parsed": "Чего я не смог: разобрать сказанное на факты —",
    "answer-unclassified": "Я не смог классифицировать эту запись ни в одну из категорий: эта запись не подходит ни к одному сервису, который используется в проекте сейчас, я не смог подобрать подходящее решение среди тех, которые можно было бы запустить в разработку, но я всё-таки сохранил ваш запрос в базу данных. Если вы хотите уточнить, с чем это может быть связано, продолжите разговор — я расскажу более подробно.",
    "answer-kept": "В память сохранено:",
    "answer-object-kept": "Объект сохранён в истории вашей памяти.",
    "answer-object-lead": "Вы загрузили {kind}. Коротко:",
    "answer-understood": "Если я правильно понял, вы имели в виду:",
    "think-answer-unusable": "модель ответила не по форме — разобрать фразу не удалось",
    "think-cli-missing": "на этой машине нет ни ключа OpenAI, ни Claude Code: без одного из них память не думает",
    "think-key-rejected": "OpenAI отверг ключ узла — замените его на странице ключей ядра; память думает с ним",
    "think-no-money": "на счёте OpenAI ключа узла нет оплаченного остатка — пополните его, память думает с ним",
    "think-backup-subscription": "На счёте OpenAI ключа узла нет оплаченного остатка: используется резервный канал — подписка Anthropic. Будьте внимательны: частое автоматическое использование подписки может привести к ограничениям или блокировке аккаунта (условия Anthropic: автоматический доступ — через ключ API, лимиты подписки рассчитаны на обычное личное использование).",
    "think-not-authorized": "Claude Code не авторизован — нужно войти подпиской на этом компьютере (страница «Подписка Claude Code» узла)",
    "think-quota-exhausted": "окно подписки исчерпано — память сможет думать после его обновления",
    "think-subscription-disabled":
      "организация отключила доступ Claude Code по подписке: нужно включить его в настройках организации либо дать машине ключ Anthropic",
    "think-thread-unknown": "такой нити размышления больше нет: спросите заново без идентификатора — память начнёт новую",
    "think-timed-out": "модель не ответила за отведённое время",
    "think-unreachable": "модель недоступна",

    "need-text": "вызов отвергнут на входе: нечего запоминать — нужен текст",
    "store-unreachable": "хранилище недоступно",
    "columns-unreadable": "не удалось прочитать, что уже заведено",
    "read-failed": "не удалось прочитать",
    "journal-clear-failed": "журнал не удалось очистить — он остался как был",

    "bad-json": "тело запроса — не JSON, до памяти не дошло",
    "missing-params": "не хватает обязательных полей: {names}",
    "no-access": "доступ закрыт: этой двери нужен ключ данных узла (X-Data-Secret) или собственный ключ элемента (X-Element-Key или X-Node-Key)",
    "bad-element-key": "доступ закрыт: X-Element-Key — это <id элемента>.<mac>, его пишет элементу установщик узла; этот ключ не подходит",
    "space-not-yours": "{from} — не ваше пространство: собственный ключ элемента хранит и читает только в своём пространстве — не называйте from или назовите свой id",
    "inside-memory": "внутри памяти случился отказ — вызов не прошёл",
    "not-built": "такого метода договор не объявляет: методы наполняются по одному, осознанно",
    "unsafe-name": "такое имя не допускается",

    "no-facts-in-phrase": "в этой фразе фактов о человеке нет",
    "nothing-known": "о человеке не записано ничего",
    "no-exact-match": "точного совпадения с вопросом нет — вот всё, что известно",
    "dont-know": "этого я не знаю: об этом ничего не записано",
    "known-count": "известно {n}",
    "journal-entries": "в журнале {n} записей",
    "journal-empty": "журнал пуст: с последней очистки память ничего не делала",
    "journal-cleared":
      "стёрто записей: {n}. Знание о людях не затронуто — забыт только рассказ о работе",
    "journal-was-empty": "журнал и так был пуст",
  },
}

/** Какие языки память умеет говорить сейчас. Прибор спрашивает это, а не список в тексте. */
export const LANGS = Object.keys(WORDS)

/**
 * Слова по коду.
 *
 * @param {string} code вечный код отказа или исхода
 * @param {string} [lang] язык зовущего; неизвестный деградирует до английского
 * @param {Record<string, string | number>} [vars] подстановки вида `{n}`
 */
export function say(code, lang, vars) {
  const branch = WORDS[lang ?? DEFAULT_LANG] ?? WORDS[FALLBACK_LANG]
  const text = branch[code] ?? WORDS[FALLBACK_LANG][code] ?? code
  if (!vars) return text
  return Object.entries(vars).reduce(
    (acc, [k, v]) => acc.split(`{${k}}`).join(String(v)),
    text,
  )
}
