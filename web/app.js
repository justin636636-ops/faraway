const RAW_CARDS = `
Region|1|daytime|Forest|0|1|1|0|0|0|0||
Region|2|daytime|Desert|0|2|0|0|0|0|0||
Region|3|daytime|River|0|0|0|0|0|0|0|4|
Region|4|daytime|Forest|0|1|0|1|0|0|0||
Region|5|daytime|River|0|0|1|0|0|0|0|2|
Region|6|daytime|Desert|1|1|0|0|0|0|0||
Region|7|daytime|Forest|0|0|1|1|0|0|0||
Region|8|daytime|River|1|0|1|0|0|0|0||
Region|9|daytime|Desert|0|0|0|0|0|0|0|5|
Region|10|daytime|Forest|0|0|0|0|0|0|0|3|nighttime
Region|11|daytime|River|0|0|0|0|0|0|0|2|Clues
Region|12|daytime|City|1|0|0|1|0|0|0||
Region|13|daytime|Desert|0|0|0|0|0|0|0|2|uddu
Region|14|daytime|Forest|0|0|0|1|0|0|0|2|nighttime
Region|15|daytime|River|1|0|0|0|0|0|0|2|okiko
Region|16|daytime|Forest|0|0|1|0|0|0|0|2|okiko
Region|17|daytime|Desert|0|1|0|0|0|2|0|3|uddu
Region|18|daytime|River|0|0|1|0|0|0|0|10|Forest+River+Desert+City
Region|19|daytime|Forest|0|0|0|1|0|0|0|2|Goldlog
Region|20|nighttime|River|1|0|0|0|1|0|0|2|nighttime
Region|21|nighttime|Desert|0|0|0|0|2|0|0|8|
Region|22|nighttime|River|1|0|0|0|0|0|0|1|Clues
Region|23|nighttime|Forest|0|1|1|0|0|0|0|10|Forest+River+Desert+City
Region|24|nighttime|Desert|0|1|0|0|0|1|0|2|nighttime
Region|25|nighttime|City|0|0|0|0|0|0|0|1|City/River
Region|26|nighttime|Forest|0|0|1|0|0|0|0|3|Goldlog
Region|27|nighttime|City|0|0|0|0|0|0|0|1|City/Desert
Region|28|nighttime|Forest|0|1|0|0|0|0|0|3|okiko
Region|29|nighttime|City|0|0|0|1|0|0|0|2|Goldlog
Region|30|nighttime|Forest|0|1|0|0|0|0|0|2|uddu
Region|31|nighttime|City|0|0|0|0|0|0|0|1|City/Forest
Region|32|nighttime|Forest|0|1|1|0|3|0|0|7|
Region|33|nighttime|City|1|0|0|0|0|0|0|3|Goldlog
Region|34|nighttime|River|0|0|1|0|2|0|0|3|okiko
Region|35|nighttime|City|0|0|1|0|0|0|0|10|Forest+River+Desert+City
Region|36|nighttime|Forest|0|0|0|0|0|2|0|4|Goldlog
Region|37|nighttime|City|0|0|0|0|0|0|1|3|nighttime
Region|38|nighttime|River|0|1|0|0|0|1|1|3|Clues
Region|39|nighttime|Forest|0|1|0|1|0|2|0|9|
Region|40|nighttime|Desert|0|0|0|0|1|1|1|3|nighttime
Region|41|daytime|River|0|0|0|1|2|1|0|4|nighttime
Region|42|daytime|City|0|0|0|0|1|1|0|2|City/River
Region|43|daytime|Desert|0|1|0|0|0|0|0|10|Forest+River+Desert+City
Region|44|daytime|City|0|0|0|0|1|0|1|2|City/Desert
Region|45|daytime|River|0|1|0|0|0|3|0|13|
Region|46|daytime|Desert|1|0|0|0|2|1|0|10|
Region|47|daytime|City|0|0|0|0|0|1|1|2|City/Forest
Region|48|daytime|Forest|0|0|1|0|0|0|0|3|uddu
Region|49|daytime|Desert|1|0|0|0|2|0|1|12|
Region|50|daytime|City|0|1|0|0|0|0|2|4|River
Region|51|daytime|Desert|0|1|0|0|4|0|0|14|
Region|52|daytime|Forest|0|0|0|0|3|0|0|4|okiko
Region|53|daytime|City|0|0|1|0|0|0|2|4|Forest
Region|54|daytime|River|0|0|1|0|0|0|2|4|Clues
Region|55|daytime|Desert|1|1|0|0|0|1|2|3|uddu
Region|56|daytime|City|0|0|0|1|1|2|0|4|Desert
Region|57|daytime|Forest|0|0|0|0|0|0|3|4|uddu
Region|58|daytime|River|1|0|0|0|0|3|0|3|Clues
Region|59|daytime|City|1|0|0|0|1|3|0|3|City/Forest
Region|60|daytime|Desert|1|0|0|0|2|2|0|16|
Region|61|daytime|River|0|0|0|1|0|4|0|17|
Region|62|daytime|City|1|0|0|0|0|0|3|3|City/Desert
Region|63|daytime|River|1|0|0|0|0|2|1|15|
Region|64|daytime|Desert|1|0|0|0|2|0|2|18|
Region|65|daytime|City|1|0|0|0|0|0|3|3|City/River
Region|66|daytime|Desert|0|0|0|0|4|0|0|20|
Region|67|daytime|River|1|0|0|0|0|2|2|19|
Region|68|daytime|Desert|0|0|0|0|5|0|0|24|
Region|0|daytime|Havens|0|1|1|1|0|0|0|||People from below|0|0|0|0|0|0|0
Region|69|daytime|Forest|1|0|0|0|0|0|0|7|uddu+okiko+Goldlog|People from below|0|0|0|0|0|0|0
Region|70|daytime|Havens|1|0|0|0|0|0|0|6||People from below|0|0|0|0|0|0|0
Region|71|nighttime|River|0|1|0|0|0|0|0|7|uddu+okiko+Goldlog|People from below|0|0|0|0|0|0|0
Region|72|nighttime|Havens|1|0|0|0|0|5|0|26||People from below|0|0|0|0|0|0|0
Region|73|nighttime|City|0|0|1|0|0|0|4|5|Havens|People from below|0|0|0|0|0|0|0
Region|74|nighttime|Havens|0|0|0|1|0|0|0|7|uddu+okiko+Goldlog|People from below|0|0|0|0|0|0|0
Region|75|nighttime|Desert|1|0|0|0|6|0|0|28||People from below|0|0|0|0|0|0|0
Region|76|nighttime|Havens|0|0|0|0|2|2|2|4|Havens|People from below|0|0|0|0|0|0|0
Region|11|nighttime|Forest|0|0|0|0|0|0|0|11||Meteor|0|0|0|0|4|0|0
Region|9|nighttime|River|0|0|0|0|0|0|0|9||Meteor|0|0|0|0|0|0|4
Region|7|nighttime|Havens|1|0|0|0|0|0|0|1|okiko/Goldlog|Meteor|0|0|0|0|0|0|0
Region|5|nighttime|Forest|2|0|0|0|0|0|0|0||Meteor|0|0|0|0|0|0|0
Region|4|nighttime|City|1|0|0|0|0|0|0|3||Meteor|0|0|0|0|0|0|0
Region|26|daytime|River|0|0|0|0|0|0|0|17||Meteor|0|5|0|0|0|0|0
Region|21|daytime|Forest|0|0|0|0|0|0|0|10||Meteor|1|0|0|0|0|0|0
Region|20|daytime|City|1|0|0|0|0|0|0|13||Meteor|0|0|0|0|0|4|0
Region|15|nighttime|Desert|0|0|0|0|0|0|0|8||Meteor|1|0|0|0|0|0|0
Region|13|nighttime|Havens|1|0|0|0|0|0|0|1|uddu/Goldlog|Meteor|0|0|0|0|0|0|0
Region|38|daytime|City|0|0|0|0|0|0|0|19||Meteor|2|0|0|0|0|0|0
Region|33|daytime|River|2|0|0|0|0|0|0|4||Meteor|0|0|0|0|0|0|0
Region|32|daytime|Desert|0|0|0|0|0|0|0|21||Meteor|0|0|5|0|0|0|0
Region|29|daytime|Havens|1|0|0|0|0|0|0|1|okiko/uddu|Meteor|0|0|0|0|0|0|0
Region|27|daytime|Desert|0|0|0|0|0|0|0|15||Meteor|0|0|0|4|0|0|0
Sanctuary|101|daytime|Havens|0|1|0|0|0|0|0|1|uddu
Sanctuary|102|daytime|Havens|0|0|0|0|0|0|0|2|uddu
Sanctuary|103|daytime|Havens|0|0|1|0|0|0|0|1|okiko
Sanctuary|104|daytime|Havens|0|0|0|0|0|0|0|2|okiko
Sanctuary|105|daytime|Havens|0|0|0|1|0|0|0|1|Goldlog
Sanctuary|106|daytime|Havens|0|0|0|0|0|0|0|2|Goldlog
Sanctuary|107|daytime|Havens|1|1|0|0|0|0|0||
Sanctuary|108|daytime|Havens|1|0|1|0|0|0|0||
Sanctuary|109|daytime|Havens|1|0|0|1|0|0|0||
Sanctuary|110|daytime|Havens|0|1|0|0|0|0|0|1|Clues
Sanctuary|111|daytime|Havens|0|0|1|0|0|0|0|1|Clues
Sanctuary|112|daytime|Havens|1|0|0|0|0|0|0|1|Clues
Sanctuary|113|daytime|Havens|0|0|0|0|0|0|0|2|Clues
Sanctuary|114|daytime|Havens|0|0|0|0|0|0|0|1|City/Forest
Sanctuary|115|daytime|Havens|0|0|0|0|0|0|0|1|Forest/Desert
Sanctuary|116|daytime|Havens|0|0|0|0|0|0|0|1|River/Desert
Sanctuary|117|daytime|Havens|0|0|0|0|0|0|0|1|River/Forest
Sanctuary|118|daytime|Havens|0|0|0|0|0|0|0|1|City/River
Sanctuary|119|daytime|Havens|0|0|0|0|0|0|0|1|City/Desert
Sanctuary|120|daytime|Havens|1|0|0|0|0|0|0|4|Forest+River+Desert+City
Sanctuary|121|daytime|Havens|0|0|0|0|0|0|0|5|
Sanctuary|122|daytime|Havens|0|1|0|0|0|0|0|1|nighttime
Sanctuary|123|nighttime|Havens|0|1|0|0|0|0|0||
Sanctuary|124|nighttime|Havens|0|0|1|0|0|0|0||
Sanctuary|125|nighttime|Havens|0|0|0|1|0|0|0||
Sanctuary|126|daytime|City|0|1|0|0|0|0|0||
Sanctuary|127|daytime|City|1|0|0|0|0|0|0||
Sanctuary|128|daytime|City|0|0|0|0|0|0|0|4|Forest+River+Desert+City
Sanctuary|129|daytime|City|0|0|0|0|0|0|0|1|Clues
Sanctuary|130|daytime|City|0|0|0|0|0|0|0|1|City
Sanctuary|131|daytime|River|0|1|0|0|0|0|0||
Sanctuary|132|daytime|River|0|0|1|0|0|0|0||
Sanctuary|133|daytime|River|1|0|0|0|0|0|0||
Sanctuary|134|daytime|River|0|0|0|0|0|0|0|1|nighttime
Sanctuary|135|daytime|River|0|0|0|0|0|0|0|1|River
Sanctuary|136|daytime|Forest|0|1|0|0|0|0|0||
Sanctuary|137|daytime|Forest|0|0|1|0|0|0|0||
Sanctuary|138|daytime|Forest|0|0|0|1|0|0|0||
Sanctuary|139|nighttime|Forest|0|0|0|0|0|0|0||
Sanctuary|140|daytime|Forest|0|0|0|0|0|0|0|1|Forest
Sanctuary|141|daytime|Desert|0|1|0|0|0|0|0||
Sanctuary|142|daytime|Desert|0|0|1|0|0|0|0||
Sanctuary|143|daytime|Desert|0|0|0|1|0|0|0||
Sanctuary|144|daytime|Desert|1|0|0|0|0|0|0||
Sanctuary|145|daytime|Desert|0|0|0|0|0|0|0|1|Desert
Sanctuary|146|daytime|Havens|0|2|0|0|0|0|0|||People from below|0|0|0|0|0|0|0
Sanctuary|147|daytime|Havens|1|0|0|0|0|0|0|3|uddu+okiko+Goldlog|People from below|0|0|0|0|0|0|0
Sanctuary|148|daytime|Havens|0|0|1|0|0|0|0|1|Havens|People from below|0|0|0|0|0|0|0
Sanctuary|149|daytime|Havens|0|0|0|1|0|0|0|1|Havens|People from below|0|0|0|0|0|0|0
Sanctuary|150|daytime|River|0|0|0|0|0|0|0|3|uddu+okiko+Goldlog|People from below|0|0|0|0|0|0|0
Sanctuary|151|daytime|Desert|0|0|0|0|0|0|0|2|Havens|People from below|0|0|0|0|0|0|0
Sanctuary|152|nighttime|City|0|0|0|0|0|0|0|1|Havens|People from below|0|0|0|0|0|0|0
Sanctuary|153|daytime|Forest|0|0|0|0|0|0|0|3|uddu+okiko+Goldlog|People from below|0|0|0|0|0|0|0
`;

const BIOME_LABELS = {
  Forest: "森林",
  River: "河流",
  Desert: "荒漠",
  City: "城镇",
  Havens: "秘境",
};

const TIME_LABELS = {
  daytime: "日",
  nighttime: "夜",
};

const RESOURCE_LABELS = {
  clues: "线索",
  uddu: "石",
  okiko: "兽",
  goldlog: "花",
};

const BIOME_TOKEN_CLASSES = {
  Forest: "token-forest",
  River: "token-river",
  Desert: "token-desert",
  City: "token-city",
  Havens: "token-haven",
};

const RESOURCE_TOKEN_CLASSES = {
  clues: "resource-clue",
  uddu: "resource-uddu",
  okiko: "resource-okiko",
  goldlog: "resource-goldlog",
};

const SAVE_KEY = "faraway-solo-save";
const SAVE_VERSION = 5;
const MOBILE_JUMP_OFFSET_KEY = "faraway-mobile-jump-offset";

const $ = (id) => document.getElementById(id);

const els = {
  status: $("statusText"),
  round: $("roundText"),
  humanPreview: $("humanPreview"),
  aiPreview: $("aiPreview"),
  deckText: $("deckText"),
  aiInfo: $("aiInfo"),
  humanInfo: $("humanInfo"),
  marketInfo: $("marketInfo"),
  aiTableau: $("aiTableau"),
  humanTableau: $("humanTableau"),
  aiSanctuaries: $("aiSanctuaries"),
  humanSanctuaries: $("humanSanctuaries"),
  aiSanctuarySummary: $("aiSanctuarySummary"),
  humanSanctuarySummary: $("humanSanctuarySummary"),
  market: $("market"),
  hand: $("hand"),
  handTitle: $("handTitle"),
  handHint: $("handHint"),
  setupConfirmBtn: $("setupConfirmBtn"),
  aiConfirmBtn: $("aiConfirmBtn"),
  logBtn: $("logBtn"),
  logCount: $("logCount"),
  choicePanel: $("choicePanel"),
  choiceTitle: $("choiceTitle"),
  choiceHint: $("choiceHint"),
  choiceCards: $("choiceCards"),
  rulesDialog: $("rulesDialog"),
  rulesSummary: $("rulesSummary"),
  cardCodex: $("cardCodex"),
  logDialog: $("logDialog"),
  logList: $("logList"),
  logCardPreview: $("logCardPreview"),
  scoreDialog: $("scoreDialog"),
  scoreTitle: $("scoreTitle"),
  scoreBody: $("scoreBody"),
  scoreNextBtn: $("scoreNextBtn"),
  minimizeScoreBtn: $("minimizeScoreBtn"),
  mobileJumpNav: document.querySelector(".mobile-jump-nav"),
};

const state = {
  phase: "play",
  round: 1,
  regionDeck: [],
  sanctuaryDeck: [],
  discard: [],
  market: [],
  endQueue: [],
  message: "",
  scoreShown: false,
  scoring: null,
  setupDraft: null,
  setupJustDeselectedId: null,
  pendingAiAction: null,
  logPreviewCardId: null,
  rulesView: "rules",
  logs: [],
  logFilter: "all",
  players: {
    human: makePlayer("human", "你"),
    ai: makePlayer("ai", "AI"),
  },
};

function makePlayer(id, label) {
  return {
    id,
    label,
    hand: [],
    tableau: [],
    sanctuaries: [],
    sanctuaryChoices: [],
    playedThisRound: null,
  };
}

function parseCards() {
  let sanctuaryId = 1;
  return RAW_CARDS.trim()
    .split("\n")
    .map((line) => {
      const [
        type,
        duration,
        time,
        biome,
        clues,
        uddu,
        okiko,
        goldlog,
        reqUddu,
        reqOkiko,
        reqGoldlog,
        fame,
        scoreFor,
        game = "Base",
        destroySanctuaryReq = "0",
        cluesReq = "0",
        nighttimeReq = "0",
        forestReq = "0",
        riverReq = "0",
        desertReq = "0",
        cityReq = "0",
      ] = line.split("|");
      const isRegion = type === "Region";
      const isMeteor = game === "Meteor";
      const isPeopleFromBelow = game === "People from below";
      const cardId = isRegion
        ? `${isMeteor ? "M" : isPeopleFromBelow ? "P" : "R"}${duration}`
        : `S${sanctuaryId++}`;
      return {
        id: cardId,
        type,
        duration: isRegion ? Number(duration) : null,
        displayNumber: isRegion ? Number(duration) : Number(duration) || Number(cardId.slice(1)),
        time,
        biome,
        game,
        meteor: isMeteor,
        clues: Number(clues),
        resources: {
          uddu: Number(uddu),
          okiko: Number(okiko),
          goldlog: Number(goldlog),
        },
        req: {
          uddu: Number(reqUddu),
          okiko: Number(reqOkiko),
          goldlog: Number(reqGoldlog),
        },
        destroySanctuaryReq: Number(destroySanctuaryReq) || 0,
        cluesReq: Number(cluesReq) || 0,
        nighttimeReq: Number(nighttimeReq) || 0,
        biomeReqs: {
          Forest: Number(forestReq) || 0,
          River: Number(riverReq) || 0,
          Desert: Number(desertReq) || 0,
          City: Number(cityReq) || 0,
        },
        fame: fame === "" ? 0 : Number(fame),
        scoreFor: scoreFor || "",
      };
    });
}

const ALL_CARDS = parseCards();
const REGION_CARDS = ALL_CARDS.filter((card) => card.type === "Region");
const SANCTUARY_CARDS = ALL_CARDS.filter((card) => card.type === "Sanctuary");
const CARD_BY_ID = new Map(ALL_CARDS.map((card) => [card.id, card]));

function shuffle(cards) {
  const next = cards.map(cloneCard);
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function cloneCard(card) {
  return {
    ...card,
    resources: { ...card.resources },
    req: { ...card.req },
    biomeReqs: { ...card.biomeReqs },
  };
}

function cardFromId(id) {
  if (!id) return null;
  const card = CARD_BY_ID.get(id);
  if (!card) throw new Error(`Unknown card id: ${id}`);
  return cloneCard(card);
}

function cardsFromIds(ids) {
  if (!Array.isArray(ids)) throw new Error("Saved card list is invalid");
  return ids.map(cardFromId);
}

function cardIds(cards) {
  return cards.map((card) => card.id);
}

function compareExploration(a, b) {
  if (!a || !b) return 0;
  const durationDelta = a.duration - b.duration;
  if (durationDelta) return durationDelta;
  return Number(Boolean(a.meteor)) - Number(Boolean(b.meteor));
}

function explorationLabel(card) {
  if (!card) return "无";
  return `${card.duration}${card.meteor ? " 流星" : ""}`;
}

function cardLogLabel(card) {
  if (!card) return "无";
  if (card.type === "Sanctuary") return `圣域 ${BIOME_LABELS[card.biome] || card.biome}${card.meteor ? " 流星" : ""}`;
  return `${explorationLabel(card)} ${BIOME_LABELS[card.biome] || card.biome}`;
}

function cardListLabel(cards) {
  if (!cards?.length) return "无";
  return cards.map(cardLogLabel).join("、");
}

function cardLastDigit(card) {
  return Math.abs(Number(card.duration) || 0) % 10;
}

function addLog(actor, category, message, details = "") {
  if (!state.logs) state.logs = [];
  state.logs.push({
    id: nextLogId(),
    round: state.round,
    phase: state.phase,
    actor,
    category,
    message,
    details,
    timestamp: Date.now(),
  });
  if (state.logs.length > 300) state.logs = state.logs.slice(-300);
}

function nextLogId() {
  return (state.logs || []).reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

function serializePlayer(player) {
  return {
    hand: cardIds(player.hand),
    tableau: cardIds(player.tableau),
    sanctuaries: cardIds(player.sanctuaries),
    sanctuaryChoices: cardIds(player.sanctuaryChoices),
    playedThisRound: player.playedThisRound?.id || null,
  };
}

function serializeState() {
  return {
    version: SAVE_VERSION,
    savedAt: Date.now(),
    phase: state.phase,
    round: state.round,
    regionDeck: cardIds(state.regionDeck),
    sanctuaryDeck: cardIds(state.sanctuaryDeck),
    discard: cardIds(state.discard),
    market: cardIds(state.market),
    endQueue: state.endQueue.map((player) => player.id),
    message: state.message,
    scoreShown: state.scoreShown,
    scoring: state.scoring,
    setupDraft: serializeSetupDraft(),
    pendingAiAction: serializePendingAiAction(),
    logs: state.logs,
    players: {
      human: serializePlayer(state.players.human),
      ai: serializePlayer(state.players.ai),
    },
  };
}

function serializePendingAiAction() {
  if (!state.pendingAiAction) return null;
  return {
    type: state.pendingAiAction.type,
    cardId: state.pendingAiAction.cardId || null,
    message: state.pendingAiAction.message || "",
  };
}

function serializeSetupDraft() {
  if (!state.setupDraft) return null;
  return {
    selectedIds: Array.isArray(state.setupDraft.selectedIds) ? state.setupDraft.selectedIds.slice(0, 3) : [],
    aiRejected: cardIds(state.setupDraft.aiRejected || []),
  };
}

function restorePlayer(id, label, payload) {
  if (!payload || typeof payload !== "object") throw new Error("Saved player is invalid");
  return {
    ...makePlayer(id, label),
    hand: cardsFromIds(payload.hand),
    tableau: cardsFromIds(payload.tableau),
    sanctuaries: cardsFromIds(payload.sanctuaries),
    sanctuaryChoices: cardsFromIds(payload.sanctuaryChoices),
    playedThisRound: cardFromId(payload.playedThisRound),
  };
}

function restoreState(payload) {
  if (!payload || payload.version !== SAVE_VERSION) throw new Error("Saved game version is invalid");
  if (!payload.players?.human || !payload.players?.ai) throw new Error("Saved players are invalid");

  state.phase = payload.phase || "play";
  state.round = Number(payload.round) || 1;
  state.regionDeck = cardsFromIds(payload.regionDeck);
  state.sanctuaryDeck = cardsFromIds(payload.sanctuaryDeck);
  state.discard = cardsFromIds(payload.discard);
  state.market = cardsFromIds(payload.market);
  state.message = payload.message || "已恢复上一局。";
  state.scoreShown = Boolean(payload.scoreShown);
  state.scoring = normalizeScoring(payload.scoring);
  state.setupDraft = normalizeSetupDraft(payload.setupDraft);
  state.pendingAiAction = normalizePendingAiAction(payload.pendingAiAction);
  state.logs = normalizeLogs(payload.logs);
  state.players.human = restorePlayer("human", "你", payload.players.human);
  state.players.ai = restorePlayer("ai", "AI", payload.players.ai);
  if (state.setupDraft) {
    const handIds = new Set(state.players.human.hand.map((card) => card.id));
    state.setupDraft.selectedIds = state.setupDraft.selectedIds.filter((id) => handIds.has(id)).slice(0, 3);
  }
  state.endQueue = Array.isArray(payload.endQueue)
    ? payload.endQueue.map((id) => state.players[id]).filter(Boolean)
    : [];
  if (state.phase === "setupDraft" && !state.setupDraft) {
    state.setupDraft = { selectedIds: [], aiRejected: [] };
  }
  if (state.phase !== "setupDraft") {
    state.setupDraft = null;
  }
  if (state.phase === "confirmAiAction" && !state.pendingAiAction) {
    state.phase = "play";
    state.message = "AI 行动确认已失效，请继续当前回合。";
  }
  if (state.phase !== "confirmAiAction") {
    state.pendingAiAction = null;
  }
  if ((state.phase === "scoring" || state.phase === "gameOver") && !state.scoring) {
    state.scoring = makeCompletedScoringState();
  }
  if (state.phase === "gameOver" && state.scoring && !state.scoring.log.length) {
    hydrateCompletedScoringLog(state.scoring);
  }
}

function normalizePendingAiAction(payload) {
  if (!payload || typeof payload !== "object") return null;
  const type = String(payload.type || "");
  if (!["play", "market", "sanctuary"].includes(type)) return null;
  const card = cardFromId(payload.cardId);
  if (!card) return null;
  return {
    type,
    cardId: card.id,
    message: String(payload.message || ""),
  };
}

function normalizeLogs(payload) {
  if (!Array.isArray(payload)) return [];
  return payload
    .filter((item) => item && typeof item === "object")
    .slice(-300)
    .map((item, index) => ({
      id: Number(item.id) || index + 1,
      round: Number(item.round) || 1,
      phase: String(item.phase || ""),
      actor: ["system", "ai", "human", "scoring"].includes(item.actor) ? item.actor : "system",
      category: ["system", "ai", "human", "scoring"].includes(item.category) ? item.category : "system",
      message: String(item.message || ""),
      details: String(item.details || ""),
      timestamp: Number(item.timestamp) || Date.now(),
    }));
}

function normalizeSetupDraft(payload) {
  if (!payload || typeof payload !== "object") return null;
  return {
    selectedIds: Array.isArray(payload.selectedIds) ? payload.selectedIds.map(String).slice(0, 3) : [],
    aiRejected: cardsFromIds(Array.isArray(payload.aiRejected) ? payload.aiRejected : []),
  };
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(serializeState()));
  } catch {
    // Storage can be unavailable in some private browsing modes.
  }
}

function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignore storage errors; the game can still run without persistence.
  }
}

function loadSavedGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    restoreState(JSON.parse(raw));
    return true;
  } catch {
    clearSave();
    return false;
  }
}

function startNewGame() {
  clearSave();
  initGame();
}

function bootGame() {
  if (loadSavedGame()) {
    render();
    if (state.phase === "scoring" || state.phase === "gameOver") {
      showScoreDialog();
    }
    return;
  }
  initGame();
}

function initGame() {
  if (els.scoreDialog.open) els.scoreDialog.close();
  state.phase = "setupDraft";
  state.round = 1;
  state.regionDeck = shuffle(REGION_CARDS);
  state.sanctuaryDeck = shuffle(SANCTUARY_CARDS);
  state.discard = [];
  state.market = [];
  state.endQueue = [];
  state.message = "进阶开局：从 5 张地区牌中选择 3 张保留。";
  state.scoreShown = false;
  state.scoring = null;
  state.setupDraft = { selectedIds: [], aiRejected: [] };
  state.pendingAiAction = null;
  state.logs = [];
  state.players.human = makePlayer("human", "你");
  state.players.ai = makePlayer("ai", "AI");

  for (let i = 0; i < 5; i += 1) {
    state.players.human.hand.push(drawRegion());
    state.players.ai.hand.push(drawRegion());
  }
  chooseAiSetupHand();
  addLog("system", "system", "新局开始", `默认使用进阶开局：完整牌库 ${REGION_CARDS.length} 地区 / ${SANCTUARY_CARDS.length} 圣域，双方各发 5 张地区牌。`);
  addLog("system", "system", "系统发牌", `你获得 5 张候选牌：${cardListLabel(state.players.human.hand)}；AI 获得 5 张候选牌。`);
  addLog("ai", "ai", "AI 完成开局保留", `AI 保留 3 张地区牌，弃掉 2 张并等待洗回牌库。`);
  render();
}

function chooseAiSetupHand() {
  const ai = state.players.ai;
  const ranked = ai.hand
    .map((card, index) => ({ card, index, score: estimateSetupCardValue(card) }))
    .sort((a, b) => b.score - a.score);
  const keep = new Set(ranked.slice(0, 3).map((item) => item.index));
  state.setupDraft.aiRejected = ai.hand.filter((_, index) => !keep.has(index));
  ai.hand = ai.hand.filter((_, index) => keep.has(index));
}

function estimateSetupCardValue(card) {
  return estimateCardValue(card, { tableau: [], sanctuaries: [] }) + iconValue(card) + (card.meteor ? 1.4 : 0);
}

function toggleSetupCard(index) {
  if (state.phase !== "setupDraft" || !state.setupDraft) return;
  const card = state.players.human.hand[index];
  if (!card) return;
  const selected = state.setupDraft.selectedIds;
  if (selected.includes(card.id)) {
    state.setupDraft.selectedIds = selected.filter((id) => id !== card.id);
    state.setupJustDeselectedId = card.id;
  } else if (selected.length < 3) {
    state.setupDraft.selectedIds = [...selected, card.id];
    state.setupJustDeselectedId = null;
  }
  render();
}

function confirmSetupDraft() {
  if (state.phase !== "setupDraft" || !state.setupDraft || state.setupDraft.selectedIds.length !== 3) return;
  const selected = new Set(state.setupDraft.selectedIds);
  const humanRejected = state.players.human.hand.filter((card) => !selected.has(card.id));
  state.players.human.hand = state.players.human.hand.filter((card) => selected.has(card.id));
  const aiRejected = state.setupDraft.aiRejected;
  addLog("human", "human", "你完成开局保留", `保留：${cardListLabel(state.players.human.hand)}；弃掉：${cardListLabel(humanRejected)}。`);
  addLog("system", "system", "弃牌洗回地区牌库", `你和 AI 共弃掉 ${humanRejected.length + aiRejected.length} 张地区牌并洗回。`);
  state.regionDeck = shuffle([...state.regionDeck, ...humanRejected, ...state.setupDraft.aiRejected]);
  state.setupDraft = null;
  state.setupJustDeselectedId = null;
  state.phase = "play";
  state.message = "选择一张地区牌开始探索。";
  refillMarket();
  addLog("system", "system", "中央市场翻开", cardListLabel(state.market));
  render();
}

function drawRegion() {
  return state.regionDeck.shift();
}

function drawSanctuaries(count) {
  const drawn = [];
  for (let i = 0; i < count && state.sanctuaryDeck.length; i += 1) {
    drawn.push(state.sanctuaryDeck.shift());
  }
  return drawn;
}

function refillMarket() {
  while (state.market.length < 3 && state.regionDeck.length) {
    state.market.push(drawRegion());
  }
}

function bottomSanctuaries(cards) {
  state.sanctuaryDeck.push(...cards);
}

function playHumanCard(index) {
  if (state.phase !== "play") return;
  const human = state.players.human;
  const card = human.hand.splice(index, 1)[0];
  human.tableau.push(card);
  human.playedThisRound = card;

  const ai = state.players.ai;
  const aiIndex = chooseAiHandCard(ai);
  const aiCard = ai.hand.splice(aiIndex, 1)[0];
  ai.tableau.push(aiCard);
  ai.playedThisRound = aiCard;
  addLog("human", "human", "你打出地区牌", cardLogLabel(card));
  setPendingAiAction("play", aiCard, `AI 打出了 ${cardLogLabel(aiCard)}。确认后进入回合末行动。`);
  render();
}

function resolveSanctuaryFinds() {
  for (const player of [state.players.human, state.players.ai]) {
    player.sanctuaryChoices = [];
    const len = player.tableau.length;
    if (len < 2) continue;
    const current = player.tableau[len - 1];
    const previous = player.tableau[len - 2];
    if (compareExploration(current, previous) <= 0) continue;
    const clues = countVisible(player.tableau, player.sanctuaries).clues;
    player.sanctuaryChoices = drawSanctuaries(1 + clues);
    if (player.sanctuaryChoices.length) {
      addLog(
        player.id === "human" ? "human" : "ai",
        player.id === "human" ? "human" : "ai",
        `${player.label} 发现圣域`,
        `抽取 ${player.sanctuaryChoices.length} 张圣域候选。`,
      );
    }
  }
}

function processEndQueue() {
  while (state.endQueue.length && state.endQueue[0].id === "ai") {
    if (startAiEndTurnPause(state.endQueue[0])) {
      render();
      return;
    }
    state.endQueue.shift();
  }

  if (!state.endQueue.length) {
    finishRound();
    return;
  }

  const current = state.endQueue[0];
  if (current.id === "human") {
    if (state.round < 8) {
      state.phase = "pickMarket";
      state.message = "轮到你行动：先从中央选择 1 张地区牌加入手牌。";
    } else if (current.sanctuaryChoices.length) {
      state.phase = "pickSanctuary";
      state.message = "最后一轮不补地区牌。选择 1 张本轮发现的圣域。";
    } else {
      finishHumanEndTurn();
      return;
    }
    render();
  }
}

function startAiEndTurnPause(ai, options = {}) {
  if (!options.skipMarket && state.round < 8 && state.market.length) {
    const pick = chooseAiMarketCard(ai);
    const picked = state.market[pick];
    setPendingAiAction("market", picked, `AI 选择从中央市场拿走 ${cardLogLabel(picked)}。确认后该牌会加入 AI 手牌。`);
    return true;
  }
  if (ai.sanctuaryChoices.length) {
    const pick = chooseAiSanctuary(ai, ai.sanctuaryChoices);
    const chosen = ai.sanctuaryChoices[pick];
    setPendingAiAction("sanctuary", chosen, `AI 选择保留 ${cardLogLabel(chosen)}。确认后其余圣域会放回牌库底。`);
    return true;
  }
  return false;
}

function setPendingAiAction(type, card, message) {
  state.phase = "confirmAiAction";
  state.pendingAiAction = {
    type,
    cardId: card.id,
    message,
  };
  state.message = message;
}

function confirmAiAction() {
  const pending = state.pendingAiAction;
  if (state.phase !== "confirmAiAction" || !pending) return;
  if (pending.type === "play") {
    confirmAiPlayAction(pending);
    return;
  }
  if (pending.type === "market") {
    confirmAiMarketAction(pending);
    return;
  }
  if (pending.type === "sanctuary") {
    confirmAiSanctuaryAction(pending);
  }
}

function confirmAiPlayAction(pending) {
  const human = state.players.human;
  const ai = state.players.ai;
  const aiCard = cardFromId(pending.cardId) || ai.playedThisRound;
  addLog("ai", "ai", "AI 打出地区牌", cardLogLabel(aiCard));
  state.pendingAiAction = null;
  resolveSanctuaryFinds();
  state.endQueue = [human, ai].sort((a, b) => compareExploration(a.playedThisRound, b.playedThisRound));
  state.phase = "end";
  state.message = `你打出 ${human.playedThisRound.duration}，AI 打出 ${ai.playedThisRound.duration}。现在按牌号从小到大补牌。`;
  processEndQueue();
}

function confirmAiMarketAction(pending) {
  const ai = state.players.ai;
  const index = state.market.findIndex((card) => card.id === pending.cardId);
  if (index >= 0) {
    const picked = state.market.splice(index, 1)[0];
    ai.hand.push(picked);
    addLog("ai", "ai", "AI 补充地区牌", `从中央市场拿走 ${cardLogLabel(picked)}。`);
  }
  state.pendingAiAction = null;
  state.phase = "end";
  if (ai.sanctuaryChoices.length && startAiEndTurnPause(ai, { skipMarket: true })) {
    render();
    return;
  }
  state.endQueue.shift();
  processEndQueue();
}

function confirmAiSanctuaryAction(pending) {
  const ai = state.players.ai;
  const index = ai.sanctuaryChoices.findIndex((card) => card.id === pending.cardId);
  if (index >= 0) {
    const chosen = ai.sanctuaryChoices[index];
    ai.sanctuaries.push(chosen);
    bottomSanctuaries(ai.sanctuaryChoices.filter((_, idx) => idx !== index));
    addLog("ai", "ai", "AI 选择圣域", cardLogLabel(chosen));
    ai.sanctuaryChoices = [];
  }
  state.pendingAiAction = null;
  state.phase = "end";
  state.endQueue.shift();
  processEndQueue();
}

function pickMarketCard(index) {
  if (state.phase !== "pickMarket") return;
  const human = state.players.human;
  const picked = state.market.splice(index, 1)[0];
  human.hand.push(picked);
  addLog("human", "human", "你补充地区牌", `从中央市场拿走 ${cardLogLabel(picked)}。`);
  if (human.sanctuaryChoices.length) {
    state.phase = "pickSanctuary";
    state.message = "选择 1 张圣域加入你的场上，其余放回圣域牌库底。";
  } else {
    finishHumanEndTurn();
    return;
  }
  render();
}

function pickSanctuary(index) {
  if (state.phase !== "pickSanctuary") return;
  const human = state.players.human;
  const chosen = human.sanctuaryChoices[index];
  human.sanctuaries.push(chosen);
  bottomSanctuaries(human.sanctuaryChoices.filter((_, idx) => idx !== index));
  addLog("human", "human", "你选择圣域", cardLogLabel(chosen));
  human.sanctuaryChoices = [];
  finishHumanEndTurn();
}

function finishHumanEndTurn() {
  state.endQueue.shift();
  processEndQueue();
}

function finishRound() {
  if (state.round >= 8) {
    startScoring();
    return;
  }

  state.discard.push(...state.market);
  state.market = [];
  refillMarket();
  addLog("system", "system", "回合结束", `进入第 ${state.round + 1} 轮，中央市场重新翻开：${cardListLabel(state.market)}。`);
  for (const player of [state.players.human, state.players.ai]) {
    player.playedThisRound = null;
  }
  state.round += 1;
  state.phase = "play";
  state.message = `第 ${state.round} 轮：选择一张地区牌。`;
  render();
}

function chooseAiHandCard(ai) {
  return bestIndex(ai.hand, (card) => {
    const last = ai.tableau.at(-1);
    const ascent = last && compareExploration(card, last) > 0 ? 5 + countVisible(ai.tableau, ai.sanctuaries).clues : 0;
    const orderBonus = 4 - card.duration / 18;
    return estimateCardValue(card, ai) + ascent + orderBonus + Math.random() * 2;
  });
}

function chooseAiMarketCard(ai) {
  return bestIndex(state.market, (card) => estimateCardValue(card, ai) + Math.random() * 2);
}

function chooseAiSanctuary(ai, choices) {
  return bestIndex(choices, (card) => estimateCardValue(card, ai) + iconValue(card) + Math.random() * 2);
}

function bestIndex(cards, scorer) {
  let best = 0;
  let bestScore = -Infinity;
  cards.forEach((card, index) => {
    const score = scorer(card);
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  });
  return best;
}

function estimateCardValue(card, player) {
  const cards = [...player.tableau, card];
  const counts = countVisible(cards, player.sanctuaries);
  return scoreOneCard(card, counts).points + iconValue(card) * 1.8;
}

function iconValue(card) {
  return (
    card.clues * 2.6 +
    card.resources.uddu * 1.2 +
    card.resources.okiko * 1.7 +
    card.resources.goldlog * 2.1 +
    (card.time === "nighttime" ? 0.9 : 0)
  );
}

function countVisible(regions, sanctuaries) {
  const counts = {
    clues: 0,
    uddu: 0,
    okiko: 0,
    goldlog: 0,
    nighttime: 0,
    sanctuaries: sanctuaries.length,
    Forest: 0,
    River: 0,
    Desert: 0,
    City: 0,
    Havens: 0,
  };
  for (const card of [...regions, ...sanctuaries]) {
    counts.clues += card.clues;
    counts.uddu += card.resources.uddu;
    counts.okiko += card.resources.okiko;
    counts.goldlog += card.resources.goldlog;
    if (card.time === "nighttime") counts.nighttime += 1;
    if (counts[card.biome] !== undefined) counts[card.biome] += 1;
  }
  return counts;
}

function scoreOneCard(card, counts, options = {}) {
  const prereqMet = meetsPrereq(card, counts, options);
  if (!prereqMet || !card.fame) {
    return { points: 0, reason: !prereqMet ? "未满足需求" : "无计分" };
  }
  const target = card.scoreFor.trim();
  if (!target) return { points: card.fame, reason: `固定 ${card.fame}` };

  const normalized = target.toLowerCase();
  if (normalized === "clues") return byCount(card, counts.clues, "线索");
  if (normalized === "uddu") return byCount(card, counts.uddu, "石");
  if (normalized === "okiko") return byCount(card, counts.okiko, "兽");
  if (normalized === "goldlog") return byCount(card, counts.goldlog, "花");
  if (normalized === "nighttime") return byCount(card, counts.nighttime, "夜晚");

  if (isFourBiomeSet(target)) {
    const sets = Math.min(counts.Forest, counts.River, counts.Desert, counts.City);
    return { points: card.fame * sets, reason: `${sets} 套四色` };
  }

  if (isResourceSet(target)) {
    const sets = Math.min(counts.uddu, counts.okiko, counts.goldlog);
    return { points: card.fame * sets, reason: `${sets} 套三资源` };
  }

  if (target.includes("/")) {
    const total = target.split("/").reduce((sum, key) => sum + countForTarget(counts, key), 0);
    return { points: card.fame * total, reason: `${total} 个对应目标` };
  }

  if (countForTarget(counts, target) !== null) return byCount(card, countForTarget(counts, target), targetLabel(target));
  return { points: card.fame, reason: `固定 ${card.fame}` };
}

function byCount(card, count, label) {
  return { points: card.fame * count, reason: `${count} 个${label}` };
}

function isFourBiomeSet(target) {
  return normalizedSetParts(target).join("+") === "city+desert+forest+river";
}

function isResourceSet(target) {
  return normalizedSetParts(target).join("+") === "goldlog+okiko+uddu";
}

function normalizedSetParts(target) {
  return String(target)
    .split("+")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean)
    .sort();
}

function countForTarget(counts, target) {
  const normalized = String(target).trim();
  const lower = normalized.toLowerCase();
  const resourceKey = { clues: "clues", uddu: "uddu", okiko: "okiko", goldlog: "goldlog", nighttime: "nighttime" }[lower];
  if (resourceKey) return counts[resourceKey] || 0;
  if (counts[normalized] !== undefined) return counts[normalized] || 0;
  return null;
}

function targetLabel(target) {
  const normalized = String(target).trim();
  const lower = normalized.toLowerCase();
  if (RESOURCE_LABELS[lower]) return RESOURCE_LABELS[lower];
  if (lower === "nighttime") return "夜晚";
  return BIOME_LABELS[normalized] || normalized;
}

function meetsPrereq(card, counts, options = {}) {
  const biomeReqMet = Object.entries(card.biomeReqs || {}).every(([biome, required]) => (counts[biome] || 0) >= required);
  const destroyMet =
    !card.destroySanctuaryReq ||
    options.destroySatisfied ||
    options.ignoreDestroy ||
    counts.sanctuaries >= card.destroySanctuaryReq;
  return (
    counts.uddu >= card.req.uddu &&
    counts.okiko >= card.req.okiko &&
    counts.goldlog >= card.req.goldlog &&
    counts.clues >= (card.cluesReq || 0) &&
    counts.nighttime >= (card.nighttimeReq || 0) &&
    biomeReqMet &&
    destroyMet
  );
}

function initialVisibleRegionIds(player) {
  const meteorDigits = new Set(player.tableau.filter((card) => card.meteor).map(cardLastDigit));
  return new Set(
    player.tableau
      .filter((card) => card.meteor || meteorDigits.has(cardLastDigit(card)))
      .map((card) => card.id),
  );
}

function visibleRegionsForIndex(player, index) {
  const initiallyVisible = initialVisibleRegionIds(player);
  return player.tableau.filter((card, cardIndex) => cardIndex >= index || initiallyVisible.has(card.id));
}

function scorePlayer(player) {
  const lines = [];
  let total = 0;
  for (let i = player.tableau.length - 1; i >= 0; i -= 1) {
    const visibleRegions = visibleRegionsForIndex(player, i);
    const counts = countVisible(visibleRegions, player.sanctuaries);
    const scored = scoreOneCard(player.tableau[i], counts, { ignoreDestroy: true });
    lines.push({
      card: player.tableau[i],
      points: scored.points,
      reason: scored.reason,
      visible: visibleRegions.length,
    });
    total += scored.points;
  }

  let sanctuaryTotal = 0;
  const fullCounts = countVisible(player.tableau, player.sanctuaries);
  const sanctuaryLines = player.sanctuaries.map((card) => {
    const scored = scoreOneCard(card, fullCounts, { ignoreDestroy: true });
    sanctuaryTotal += scored.points;
    return { card, points: scored.points, reason: scored.reason };
  });
  total += sanctuaryTotal;
  return { total, lines, sanctuaryLines, sanctuaryTotal };
}

function makeScoringState() {
  return {
    step: "ready",
    regionStep: 0,
    sanctuaryStep: 0,
    totals: { human: 0, ai: 0 },
    regionTotals: { human: 0, ai: 0 },
    sanctuaryTotals: { human: 0, ai: 0 },
    log: [],
    current: null,
    pendingDestroy: null,
    minimized: false,
  };
}

function normalizeScoring(payload) {
  if (!payload || typeof payload !== "object") return null;
  const scoring = makeScoringState();
  scoring.step = ["ready", "regions", "sanctuaries", "complete"].includes(payload.step)
    ? payload.step
    : "ready";
  scoring.regionStep = clampNumber(payload.regionStep, 0, 8);
  scoring.sanctuaryStep = clampNumber(payload.sanctuaryStep, 0, 99);
  scoring.totals = normalizeTotals(payload.totals);
  scoring.regionTotals = normalizeTotals(payload.regionTotals);
  scoring.sanctuaryTotals = normalizeTotals(payload.sanctuaryTotals);
  scoring.log = Array.isArray(payload.log) ? payload.log.slice(0, 80) : [];
  scoring.current = payload.current && typeof payload.current === "object" ? payload.current : null;
  scoring.pendingDestroy =
    payload.pendingDestroy && typeof payload.pendingDestroy === "object"
      ? {
          owner: payload.pendingDestroy.owner === "human" ? "human" : null,
          cardId: String(payload.pendingDestroy.cardId || ""),
          required: clampNumber(payload.pendingDestroy.required, 1, 2),
          selectedIds: Array.isArray(payload.pendingDestroy.selectedIds)
            ? payload.pendingDestroy.selectedIds.map(String).slice(0, 2)
            : [],
        }
      : null;
  scoring.minimized = Boolean(payload.minimized);
  return scoring;
}

function normalizeTotals(payload) {
  return {
    human: Number(payload?.human) || 0,
    ai: Number(payload?.ai) || 0,
  };
}

function clampNumber(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return min;
  return Math.max(min, Math.min(max, number));
}

function makeCompletedScoringState() {
  const scoring = makeScoringState();
  const humanScore = scorePlayer(state.players.human);
  const aiScore = scorePlayer(state.players.ai);
  scoring.step = "complete";
  scoring.regionStep = Math.max(state.players.human.tableau.length, state.players.ai.tableau.length);
  scoring.sanctuaryStep = sanctuarySequence().length;
  scoring.totals.human = humanScore.total;
  scoring.totals.ai = aiScore.total;
  scoring.regionTotals.human = humanScore.total - humanScore.sanctuaryTotal;
  scoring.regionTotals.ai = aiScore.total - aiScore.sanctuaryTotal;
  scoring.sanctuaryTotals.human = humanScore.sanctuaryTotal;
  scoring.sanctuaryTotals.ai = aiScore.sanctuaryTotal;
  scoring.log = buildCompletedScoringLog(humanScore, aiScore);
  return scoring;
}

function hydrateCompletedScoringLog(scoring) {
  const humanScore = scorePlayer(state.players.human);
  const aiScore = scorePlayer(state.players.ai);
  scoring.log = buildCompletedScoringLog(humanScore, aiScore);
}

function buildCompletedScoringLog(humanScore, aiScore) {
  const entries = [];
  const maxRegionLines = Math.max(humanScore.lines.length, aiScore.lines.length);
  for (let i = 0; i < maxRegionLines; i += 1) {
    if (humanScore.lines[i]) entries.push(completedRegionEntry("human", humanScore.lines[i]));
    if (aiScore.lines[i]) entries.push(completedRegionEntry("ai", aiScore.lines[i]));
  }
  for (const line of humanScore.sanctuaryLines) entries.push(completedSanctuaryEntry("human", line));
  for (const line of aiScore.sanctuaryLines) entries.push(completedSanctuaryEntry("ai", line));
  return entries;
}

function completedRegionEntry(owner, line) {
  return scoringEntry({
    type: "region",
    owner,
    card: line.card,
    points: line.points,
    reason: line.reason,
    detail: `可见地区 ${line.visible} 张`,
  });
}

function completedSanctuaryEntry(owner, line) {
  return scoringEntry({
    type: "sanctuary",
    owner,
    card: line.card,
    points: line.points,
    reason: line.reason,
    detail: "使用完整地区路线 + 所有圣域",
  });
}

function startScoring() {
  state.phase = "scoring";
  state.scoreShown = true;
  state.scoring = makeScoringState();
  state.message = "探索结束。所有地区牌已翻面，点击下一步从右到左结算。";
  addLog("system", "scoring", "进入终局结算", "地区牌将从右到左逐步结算，之后结算圣域。");
  render();
  showScoreDialog();
}

function advanceScoring() {
  if (state.phase !== "scoring" || !state.scoring) return;
  const scoring = state.scoring;
  const maxRegions = Math.max(state.players.human.tableau.length, state.players.ai.tableau.length);

  if (scoring.pendingDestroy) return;

  if (scoring.step === "ready") {
    scoring.step = "regions";
  }

  if (scoring.step === "regions") {
    if (scoring.regionStep < maxRegions) {
      if (!scoreNextRegionStep()) {
        state.message = "这张流星牌需要先摧毁圣域，才能获得本牌分数。";
        render();
        showScoreDialog();
        return;
      }
      finishScoringStep();
      return;
    }
    scoring.step = sanctuarySequence().length ? "sanctuaries" : "complete";
  }

  if (scoring.step === "sanctuaries") {
    if (scoreNextSanctuaryStep()) {
      if (scoring.sanctuaryStep >= sanctuarySequence().length) {
        scoring.step = "complete";
        completeScoring();
        return;
      }
      state.message = "地区牌已结算完，正在逐张结算圣域。";
      render();
      showScoreDialog();
      return;
    }
    scoring.step = "complete";
  }

  completeScoring();
}

function finishScoringStep() {
  const scoring = state.scoring;
  const maxRegions = Math.max(state.players.human.tableau.length, state.players.ai.tableau.length);
  if (scoring.step === "regions" && scoring.regionStep >= maxRegions) {
    scoring.step = sanctuarySequence().length ? "sanctuaries" : "complete";
  }
  state.message = scoring.step === "sanctuaries" ? "地区牌已结算完，正在逐张结算圣域。" : "正在从右到左逐张结算地区牌。";
  if (scoring.step === "complete") {
    completeScoring();
    return;
  }
  render();
  showScoreDialog();
}

function scoreNextRegionStep(options = {}) {
  const scoring = state.scoring;
  const entries = [];
  if (!options.skipHumanPending && prepareHumanDestroyPrompt()) return false;
  for (const owner of ["human", "ai"]) {
    const player = state.players[owner];
    const index = player.tableau.length - 1 - scoring.regionStep;
    if (index < 0) continue;
    const card = player.tableau[index];
    const visibleRegions = visibleRegionsForIndex(player, index);
    const result = scoreRegionCardForScoring(owner, card, visibleRegions, options);
    const scored = result.scored;
    scoring.totals[owner] += scored.points;
    scoring.regionTotals[owner] += scored.points;
    entries.push(scoringEntry({
      type: "region",
      owner,
      card,
      points: scored.points,
      reason: scored.reason,
      detail: [`可见地区 ${visibleRegions.length} 张`, result.detail].filter(Boolean).join("；"),
    }));
  }
  scoring.regionStep += 1;
  scoring.current = { type: "region", entries };
  scoring.log.push(...entries);
  logScoringEntries(entries);
  return true;
}

function prepareHumanDestroyPrompt() {
  const scoring = state.scoring;
  const human = state.players.human;
  const index = human.tableau.length - 1 - scoring.regionStep;
  if (index < 0) return false;
  const card = human.tableau[index];
  if (!card?.destroySanctuaryReq) return false;
  const visibleRegions = visibleRegionsForIndex(human, index);
  const counts = countVisible(visibleRegions, human.sanctuaries);
  const preview = scoreOneCard(card, counts, { destroySatisfied: true });
  if (human.sanctuaries.length < card.destroySanctuaryReq || preview.points <= 0) return false;
  scoring.pendingDestroy = {
    owner: "human",
    cardId: card.id,
    required: card.destroySanctuaryReq,
    selectedIds: [],
  };
  scoring.current = { type: "destroy", entries: [] };
  return true;
}

function scoreRegionCardForScoring(owner, card, visibleRegions, options = {}) {
  const player = state.players[owner];
  if (owner === "human" && options.humanSkippedDestroy && card.destroySanctuaryReq) {
    return { scored: { points: 0, reason: "放弃摧毁圣域" }, detail: "未摧毁圣域" };
  }
  if (owner === "ai" && card.destroySanctuaryReq) {
    return scoreAiDestroyCard(player, card, visibleRegions);
  }
  const counts = countVisible(visibleRegions, player.sanctuaries);
  const scored = scoreOneCard(card, counts, { destroySatisfied: owner === "human" && options.humanDestroySatisfied });
  const detail =
    owner === "human" && options.humanDestroySatisfied ? `摧毁圣域 ${options.destroyedCount || card.destroySanctuaryReq} 张` : "";
  return { scored, detail };
}

function scoreAiDestroyCard(player, card, visibleRegions) {
  const counts = countVisible(visibleRegions, player.sanctuaries);
  const preview = scoreOneCard(card, counts, { destroySatisfied: true });
  if (player.sanctuaries.length < card.destroySanctuaryReq || preview.points <= 0) {
    return { scored: scoreOneCard(card, counts), detail: "" };
  }
  const destroyed = chooseSanctuariesToDestroy(player, card.destroySanctuaryReq);
  player.sanctuaries = player.sanctuaries.filter((card) => !destroyed.includes(card.id));
  const nextCounts = countVisible(visibleRegions, player.sanctuaries);
  addLog("ai", "ai", "AI 自动摧毁圣域", `摧毁 ${destroyed.length} 张圣域以满足 ${cardLogLabel(card)} 的需求。`);
  return {
    scored: scoreOneCard(card, nextCounts, { destroySatisfied: true }),
    detail: `摧毁圣域 ${destroyed.length} 张`,
  };
}

function chooseSanctuariesToDestroy(player, count) {
  const fullCounts = countVisible(player.tableau, player.sanctuaries);
  return player.sanctuaries
    .map((card) => ({
      card,
      value: iconValue(card) + scoreOneCard(card, fullCounts, { ignoreDestroy: true }).points,
    }))
    .sort((a, b) => a.value - b.value)
    .slice(0, count)
    .map((item) => item.card.id);
}

function scoreNextSanctuaryStep() {
  const scoring = state.scoring;
  const sequence = sanctuarySequence();
  const next = sequence[scoring.sanctuaryStep];
  if (!next) return false;
  const { owner, card } = next;
  const player = state.players[owner];
  const counts = countVisible(player.tableau, player.sanctuaries);
  const scored = scoreOneCard(card, counts);
  scoring.totals[owner] += scored.points;
  scoring.sanctuaryTotals[owner] += scored.points;
  scoring.sanctuaryStep += 1;
  const entry = scoringEntry({
    type: "sanctuary",
    owner,
    card,
    points: scored.points,
    reason: scored.reason,
    detail: "使用完整地区路线 + 所有圣域",
  });
  scoring.current = { type: "sanctuary", entries: [entry] };
  scoring.log.push(entry);
  logScoringEntries([entry]);
  return true;
}

function logScoringEntries(entries) {
  for (const entry of entries) {
    const card = CARD_BY_ID.get(entry.cardId);
    const ownerLabel = state.players[entry.owner]?.label || entry.owner;
    const cardText = card ? cardLogLabel(card) : entry.label;
    addLog(
      "scoring",
      "scoring",
      `${ownerLabel} 结算 ${entry.type === "region" ? "地区牌" : "圣域"} ${entry.points} 分`,
      `${cardText}：${entry.reason}${entry.detail ? `；${entry.detail}` : ""}`,
    );
  }
}

function scoringEntry({ type, owner, card, points, reason, detail }) {
  return {
    type,
    owner,
    cardId: card.id,
    label: card.type === "Region" ? `${card.duration}` : `${BIOME_LABELS[card.biome] || "圣域"}`,
    points,
    reason,
    detail,
  };
}

function sanctuarySequence() {
  return ["human", "ai"].flatMap((owner) =>
    state.players[owner].sanctuaries.map((card, index) => ({ owner, card, index })),
  );
}

function completeScoring() {
  state.phase = "gameOver";
  state.scoring.step = "complete";
  state.scoring.current = null;
  state.scoreShown = true;
  const winner = decideWinner(state.scoring.totals.human, state.scoring.totals.ai);
  state.message = `结算完成，${winnerMessage(winner)}。`;
  addLog("system", "scoring", "终局结算完成", `AI ${state.scoring.totals.ai} : 你 ${state.scoring.totals.human}。${winnerMessage(winner)}。`);
  render();
  showScoreDialog();
}

function displayScore(playerId, player) {
  if ((state.phase === "scoring" || state.phase === "gameOver") && state.scoring) {
    return state.scoring.totals[playerId] || 0;
  }
  return scorePlayer(player).total;
}

function render() {
  const human = state.players.human;
  const ai = state.players.ai;
  els.status.textContent = state.message;
  els.round.textContent = `${Math.min(state.round, 8)} / 8`;
  els.deckText.textContent = `${regionSupplyCount()}/${REGION_CARDS.length} 地区 · ${state.sanctuaryDeck.length}/${SANCTUARY_CARDS.length} 圣域`;
  els.humanPreview.textContent = displayScore("human", human);
  els.aiPreview.textContent = displayScore("ai", ai);
  els.humanInfo.textContent = infoText(human);
  els.aiInfo.textContent = infoText(ai);
  els.marketInfo.textContent = marketInfoText();
  els.logCount.textContent = state.logs.length;
  renderHandDock();

  renderCards(els.humanTableau, human.tableau, { owner: "human" });
  renderCards(els.aiTableau, ai.tableau, { owner: "ai", highlightId: pendingAiCardId("play") });
  renderSanctuaryCards(els.humanSanctuaries, human.sanctuaries, "human");
  renderSanctuaryCards(els.aiSanctuaries, ai.sanctuaries, "ai");
  renderSanctuarySummary(els.humanSanctuarySummary, human.sanctuaries);
  renderSanctuarySummary(els.aiSanctuarySummary, ai.sanctuaries);
  renderCards(els.market, state.market, {
    onClick: state.phase === "pickMarket" ? pickMarketCard : null,
    highlightId: pendingAiCardId("market"),
  });
  renderCards(els.hand, human.hand, {
    onClick: state.phase === "setupDraft" ? toggleSetupCard : state.phase === "play" ? playHumanCard : null,
    disabled: state.phase !== "setupDraft" && state.phase !== "play",
    selectedIds: state.phase === "setupDraft" ? state.setupDraft?.selectedIds : null,
    justDeselectedId: state.phase === "setupDraft" ? state.setupJustDeselectedId : null,
  });
  renderChoicePanel();
  if ((state.phase === "scoring" || state.phase === "gameOver") && els.scoreDialog.open) {
    renderScorePanel();
  }
  if (els.logDialog.open) renderLogDialog();
  saveGame();
}

function renderHandDock() {
  if (state.phase === "setupDraft") {
    const selected = state.setupDraft?.selectedIds.length || 0;
    els.handTitle.textContent = "选择 3 张保留";
    els.handHint.textContent = `已选择 ${selected} / 3；弃掉的牌会洗回地区牌库`;
    els.setupConfirmBtn.classList.remove("hidden");
    els.setupConfirmBtn.disabled = selected !== 3;
    els.aiConfirmBtn.classList.add("hidden");
    els.aiConfirmBtn.disabled = true;
    return;
  }
  if (state.phase === "confirmAiAction") {
    els.handTitle.textContent = "AI 行动";
    els.handHint.textContent = state.pendingAiAction?.message || "确认后继续。";
    els.setupConfirmBtn.classList.add("hidden");
    els.setupConfirmBtn.disabled = true;
    els.aiConfirmBtn.classList.remove("hidden");
    els.aiConfirmBtn.disabled = false;
    return;
  }
  els.handTitle.textContent = "你的手牌";
  els.handHint.textContent = "点击一张地区牌同时出牌";
  els.setupConfirmBtn.classList.add("hidden");
  els.setupConfirmBtn.disabled = true;
  els.aiConfirmBtn.classList.add("hidden");
  els.aiConfirmBtn.disabled = true;
}

function regionSupplyCount() {
  return state.regionDeck.length + state.market.length;
}

function infoText(player) {
  const counts = countVisible(player.tableau, player.sanctuaries);
  const last = player.tableau.at(-1);
  return `手牌 ${player.hand.length} | 线索 ${counts.clues} | 圣域 ${player.sanctuaries.length}${last ? ` | 上张 ${last.duration}` : ""}`;
}

function marketInfoText() {
  if (state.phase === "setupDraft") return "进阶开局后翻开";
  if (state.phase === "confirmAiAction") return "等待确认 AI 行动";
  if (state.phase === "pickMarket") return "请选择 1 张加入手牌";
  if (state.phase === "pickSanctuary") return "正在选择圣域";
  if (state.phase === "scoring") return "逐步结算中";
  if (state.phase === "gameOver") return "游戏结束";
  return "出牌小者先选";
}

function renderCards(container, cards, options = {}) {
  container.innerHTML = "";
  if (!cards.length) {
    const note = document.createElement("p");
    note.className = "small-note";
    note.textContent = "暂无";
    container.appendChild(note);
    return;
  }
  cards.forEach((card, index) => {
    const el = cardElement(card, scoringCardOptions(options.owner, index));
    if (options.selectedIds?.includes(card.id)) {
      el.classList.add("setup-selected");
      el.setAttribute("aria-pressed", "true");
    }
    if (options.justDeselectedId === card.id) {
      el.classList.add("setup-just-deselected");
      el.addEventListener("mouseleave", () => {
        if (state.setupJustDeselectedId === card.id) {
          state.setupJustDeselectedId = null;
          render();
        }
      });
    }
    if (options.highlightId === card.id) {
      el.classList.add("ai-picked-card");
    }
    if (options.onClick) {
      el.classList.add("clickable");
      el.tabIndex = 0;
      el.addEventListener("click", () => options.onClick(index));
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") options.onClick(index);
      });
    }
    if (options.disabled) el.classList.add("disabled");
    container.appendChild(el);
  });
}

function pendingAiCardId(type) {
  return state.phase === "confirmAiAction" && state.pendingAiAction?.type === type
    ? state.pendingAiAction.cardId
    : null;
}

function renderSanctuaryCards(container, cards, owner) {
  container.innerHTML = "";
  container.classList.toggle("has-cards", cards.length > 0);
  if (!cards.length) {
    const note = document.createElement("p");
    note.className = "small-note";
    note.textContent = "无圣域";
    container.appendChild(note);
    return;
  }
  cards.forEach((card) => {
    container.appendChild(cardElement(card, sanctuaryScoringCardOptions(owner, card)));
  });
}

function sanctuaryIconCounts(cards) {
  return cards.reduce(
    (counts, card) => {
      counts.clues += card.clues || 0;
      counts.uddu += card.resources?.uddu || 0;
      counts.okiko += card.resources?.okiko || 0;
      counts.goldlog += card.resources?.goldlog || 0;
      if (card.time === "nighttime") counts.nighttime += 1;
      if (counts.biomes[card.biome] !== undefined) counts.biomes[card.biome] += 1;
      return counts;
    },
    { clues: 0, uddu: 0, okiko: 0, goldlog: 0, nighttime: 0, biomes: { Forest: 0, River: 0, Desert: 0, City: 0, Havens: 0 } },
  );
}

function renderSanctuarySummary(container, cards) {
  if (!container) return;
  const counts = sanctuaryIconCounts(cards);
  const tokens = [];
  if (counts.clues) tokens.push(resourceToken("clues", `${RESOURCE_LABELS.clues}${counts.clues}`));
  for (const key of ["uddu", "okiko", "goldlog"]) {
    if (counts[key]) tokens.push(resourceToken(key, `${RESOURCE_LABELS[key]}${counts[key]}`));
  }
  if (counts.nighttime) tokens.push(timeToken("nighttime", `夜${counts.nighttime}`));
  for (const biome of ["Forest", "River", "Desert", "City", "Havens"]) {
    if (counts.biomes[biome]) tokens.push(biomeToken(biome, `${BIOME_LABELS[biome]}${counts.biomes[biome]}`));
  }
  container.innerHTML = tokens.length ? tokens.join("") : `<span class="sanctuary-summary-empty">无图标</span>`;
}

function renderChoicePanel() {
  if (state.scoring?.pendingDestroy) {
    renderDestroyChoicePanel();
    return;
  }
  if (state.phase === "confirmAiAction" && state.pendingAiAction?.type === "sanctuary") {
    renderAiSanctuaryPreview();
    return;
  }
  const human = state.players.human;
  if (state.phase !== "pickSanctuary" || !human.sanctuaryChoices.length) {
    els.choicePanel.classList.add("hidden");
    els.choiceCards.innerHTML = "";
    return;
  }
  els.choicePanel.classList.remove("hidden");
  els.choiceTitle.textContent = "选择圣域";
  els.choiceHint.textContent = `你本轮发现了 ${human.sanctuaryChoices.length} 张圣域，按规则选择 1 张保留。`;
  renderCards(els.choiceCards, human.sanctuaryChoices, { onClick: pickSanctuary });
}

function renderAiSanctuaryPreview() {
  const ai = state.players.ai;
  els.choicePanel.classList.remove("hidden");
  els.choiceTitle.textContent = "AI 选择圣域";
  els.choiceHint.textContent = state.pendingAiAction?.message || "AI 已选择圣域，确认后继续。";
  renderCards(els.choiceCards, ai.sanctuaryChoices, {
    highlightId: pendingAiCardId("sanctuary"),
  });
}

function renderDestroyChoicePanel() {
  const pending = state.scoring.pendingDestroy;
  const human = state.players.human;
  els.choicePanel.classList.remove("hidden");
  els.choiceTitle.textContent = "摧毁圣域";
  els.choiceHint.textContent = `选择 ${pending.required} 张圣域摧毁，当前已选 ${pending.selectedIds.length} 张。也可以放弃这张牌的得分。`;
  els.choiceCards.innerHTML = "";
  human.sanctuaries.forEach((card, index) => {
    const el = cardElement(card);
    el.classList.add("clickable", "destroy-choice-card");
    if (pending.selectedIds.includes(card.id)) el.classList.add("selected-destroy");
    el.addEventListener("click", () => toggleDestroyChoice(index));
    els.choiceCards.appendChild(el);
  });
  const actions = document.createElement("div");
  actions.className = "destroy-actions";
  actions.innerHTML = `
    <button class="primary-btn" type="button" ${pending.selectedIds.length === pending.required ? "" : "disabled"}>确认摧毁</button>
    <button class="ghost-btn" type="button">放弃本牌得分</button>
  `;
  actions.querySelector(".primary-btn").addEventListener("click", confirmDestroyChoice);
  actions.querySelector(".ghost-btn").addEventListener("click", skipDestroyChoice);
  els.choiceCards.appendChild(actions);
}

function toggleDestroyChoice(index) {
  const pending = state.scoring?.pendingDestroy;
  if (!pending) return;
  const card = state.players.human.sanctuaries[index];
  if (!card) return;
  if (pending.selectedIds.includes(card.id)) {
    pending.selectedIds = pending.selectedIds.filter((id) => id !== card.id);
  } else if (pending.selectedIds.length < pending.required) {
    pending.selectedIds.push(card.id);
  }
  render();
  showScoreDialog();
}

function confirmDestroyChoice() {
  const pending = state.scoring?.pendingDestroy;
  if (!pending || pending.selectedIds.length !== pending.required) return;
  const selected = new Set(pending.selectedIds);
  addLog("human", "human", "你摧毁圣域", `摧毁 ${selected.size} 张圣域以满足当前地区牌需求。`);
  state.players.human.sanctuaries = state.players.human.sanctuaries.filter((card) => !selected.has(card.id));
  state.scoring.pendingDestroy = null;
  scoreNextRegionStep({ skipHumanPending: true, humanDestroySatisfied: true, destroyedCount: selected.size });
  finishScoringStep();
}

function skipDestroyChoice() {
  if (!state.scoring?.pendingDestroy) return;
  addLog("human", "human", "你放弃摧毁圣域", "当前地区牌将按 0 分结算。");
  state.scoring.pendingDestroy = null;
  scoreNextRegionStep({ skipHumanPending: true, humanSkippedDestroy: true });
  finishScoringStep();
}

function scoringCardOptions(owner, index) {
  if (!owner || !state.scoring || (state.phase !== "scoring" && state.phase !== "gameOver")) return {};
  const player = state.players[owner];
  const card = player.tableau[index];
  const revealedStart = player.tableau.length - state.scoring.regionStep;
  const initiallyVisible = initialVisibleRegionIds(player).has(card?.id);
  const pendingCurrent = state.scoring.pendingDestroy?.owner === owner && state.scoring.pendingDestroy.cardId === card?.id;
  const faceDown = state.phase === "scoring" && index < revealedStart && !initiallyVisible && !pendingCurrent;
  const current =
    pendingCurrent ||
    (state.scoring.current?.type === "region" &&
      state.scoring.current.entries?.some((entry) => entry.owner === owner && entry.cardId === card?.id));
  const scoreBadge = faceDown ? null : cardScoreFor(owner, "region", card);
  return { faceDown, scored: scoreBadge !== null, current, scoreBadge };
}

function sanctuaryScoringCardOptions(owner, card) {
  if (!owner || !state.scoring || (state.phase !== "scoring" && state.phase !== "gameOver")) return {};
  const current =
    state.scoring.current?.type === "sanctuary" &&
    state.scoring.current.entries?.some((entry) => entry.owner === owner && entry.cardId === card.id);
  const scoreBadge = cardScoreFor(owner, "sanctuary", card);
  return { scored: scoreBadge !== null, current, scoreBadge };
}

function cardScoreFor(owner, type, card) {
  if (!card || !state.scoring?.log?.length) return null;
  const entry = state.scoring.log.find(
    (item) => item.owner === owner && item.type === type && item.cardId === card.id,
  );
  return entry ? entry.points : null;
}

function cardElement(card, options = {}) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = `card ${card.type === "Region" ? "card-region" : "card-sanctuary"} ${card.biome}`;
  el.classList.add(`time-${card.time || "daytime"}`);
  if (card.meteor) el.classList.add("meteor-card");
  if (options.faceDown) {
    el.classList.add("card-back");
    el.innerHTML = `
      <div class="card-back-mark">Faraway</div>
      <div class="card-back-line"></div>
      <div class="card-back-sub">逐步结算</div>
    `;
    return el;
  }
  if (options.scored) el.classList.add("scored-card");
  if (options.current) el.classList.add("current-score-card");
  el.innerHTML = `
    <div class="card-top">
      ${durationHtml(card)}
      ${celestialHtml(card)}
    </div>
    <div class="card-biome-row">${biomeToken(card.biome)}</div>
    <div class="card-icons-row">${iconHtml(card)}</div>
    <div class="card-score-row">${questText(card)}</div>
    <div class="card-req-row">${prereqText(card) || placeholderText("无需求")}</div>
    ${options.scoreBadge !== null && options.scoreBadge !== undefined ? scoreBadgeHtml(options.scoreBadge) : ""}
  `;
  return el;
}

function durationHtml(card) {
  if (card.type !== "Region") return `<span class="duration">${escapeHtml(String(card.displayNumber || "S"))}</span>`;
  const value = String(card.duration);
  if (!card.meteor) return `<span class="duration">${escapeHtml(value)}</span>`;
  const head = value.slice(0, -1);
  const ones = value.slice(-1);
  return `<span class="duration duration-meteor" aria-label="探索时长 ${escapeHtml(value)} 流星">${head ? `<span>${escapeHtml(head)}</span>` : ""}<span class="duration-ones-meteor">${escapeHtml(ones)}</span></span>`;
}

function celestialHtml(card) {
  const time = card.time || "daytime";
  const mark = card.meteor ? "meteor" : time === "nighttime" ? "night" : "day";
  const label = card.meteor ? "流星" : time === "nighttime" ? "月" : "日";
  return `
    <span class="celestial-stack">
      <span class="celestial-mark celestial-${mark}" aria-label="${label}"></span>
      ${timeToken(time)}
    </span>
  `;
}

function scoreBadgeHtml(points) {
  const value = Number(points) || 0;
  return `<span class="card-score-badge" aria-label="本牌得分 ${value}">${value > 0 ? `+${value}` : "0"}</span>`;
}

function iconHtml(card) {
  const tokens = [];
  for (let i = 0; i < card.clues; i += 1) tokens.push(resourceToken("clues"));
  for (const key of ["uddu", "okiko", "goldlog"]) {
    for (let i = 0; i < card.resources[key]; i += 1) tokens.push(resourceToken(key));
  }
  if (!tokens.length) return placeholderText("无图标");
  return tokens.join("");
}

function compactIcons(card) {
  const bits = [];
  if (card.clues) bits.push(resourceToken("clues", `${RESOURCE_LABELS.clues}${card.clues}`));
  for (const key of ["uddu", "okiko", "goldlog"]) {
    if (card.resources[key]) bits.push(resourceToken(key, `${RESOURCE_LABELS[key]}${card.resources[key]}`));
  }
  if (card.time === "nighttime") bits.push(timeToken("nighttime", "夜"));
  if (card.fame) bits.push(fameToken(`+${card.fame}`));
  return bits.join(" ");
}

function questText(card) {
  if (!card.fame) return placeholderText("无名望任务");
  const target = card.scoreFor;
  if (!target) return fameToken(`${card.fame} 名望`);
  const normalized = target.toLowerCase();
  if (normalized === "clues") return multiplierText(card.fame, resourceToken("clues"));
  if (normalized === "uddu") return multiplierText(card.fame, resourceToken("uddu"));
  if (normalized === "okiko") return multiplierText(card.fame, resourceToken("okiko"));
  if (normalized === "goldlog") return multiplierText(card.fame, resourceToken("goldlog"));
  if (normalized === "nighttime") return multiplierText(card.fame, timeToken("nighttime", "夜晚"));
  if (isFourBiomeSet(target)) return multiplierText(card.fame, setToken("四色套"));
  if (isResourceSet(target)) return multiplierText(card.fame, setToken("三资源套"));
  if (target.includes("/")) {
    return multiplierText(
      card.fame,
      target
        .split("/")
        .map((target) => targetToken(target))
        .join('<span class="operator">/</span>'),
    );
  }
  return multiplierText(card.fame, targetToken(target));
}

function prereqText(card) {
  const reqs = [];
  for (const key of ["uddu", "okiko", "goldlog"]) {
    if (card.req[key]) reqs.push(resourceToken(key, `${RESOURCE_LABELS[key]}${card.req[key]}`));
  }
  if (card.destroySanctuaryReq) reqs.push(destroyToken(`毁圣域${card.destroySanctuaryReq}`));
  if (card.cluesReq) reqs.push(resourceToken("clues", `${card.cluesReq}线索`));
  if (card.nighttimeReq) reqs.push(timeToken("nighttime", `${card.nighttimeReq}夜`));
  for (const biome of ["Forest", "River", "Desert", "City"]) {
    if (card.biomeReqs?.[biome]) reqs.push(biomeToken(biome, `${card.biomeReqs[biome]}${BIOME_LABELS[biome]}`));
  }
  return reqs.length ? `${needToken("需求")} ${reqs.join(" ")}` : "";
}

function placeholderText(label) {
  return `<span class="card-placeholder">${escapeHtml(label)}</span>`;
}

function multiplierText(fame, targetHtml) {
  return `${fameToken(fame)} <span class="operator">×</span> ${targetHtml}`;
}

function tokenHtml(label, className) {
  return `<span class="keyword-token ${className}">${escapeHtml(String(label))}</span>`;
}

function resourceToken(key, label = RESOURCE_LABELS[key]) {
  return tokenHtml(label, RESOURCE_TOKEN_CLASSES[key]);
}

function biomeToken(biome, label = BIOME_LABELS[biome] || biome) {
  return tokenHtml(label, BIOME_TOKEN_CLASSES[biome] || "token-plain");
}

function timeToken(time, label = TIME_LABELS[time]) {
  return `<span class="keyword-token time token-${time}">${escapeHtml(String(label))}</span>`;
}

function fameToken(label) {
  return tokenHtml(label, "token-fame");
}

function needToken(label) {
  return tokenHtml(label, "token-need");
}

function destroyToken(label) {
  return tokenHtml(label, "token-destroy");
}

function setToken(label) {
  return tokenHtml(label, "token-set");
}

function plainToken(label) {
  return tokenHtml(label, "token-plain");
}

function targetToken(target) {
  const normalized = String(target).trim();
  const lower = normalized.toLowerCase();
  if (RESOURCE_LABELS[lower]) return resourceToken(lower);
  if (lower === "nighttime") return timeToken("nighttime", "夜晚");
  return BIOME_LABELS[normalized] ? biomeToken(normalized) : plainToken(normalized);
}

function scoreReasonHtml(reason) {
  let text = escapeHtml(reason);
  const replacements = [
    ["未满足需求", needToken("未满足需求")],
    ["放弃摧毁圣域", destroyToken("放弃摧毁圣域")],
    ["摧毁圣域", destroyToken("摧毁圣域")],
    ["三资源", setToken("三资源")],
    ["四色", setToken("四色")],
    ["线索", resourceToken("clues")],
    ["石", resourceToken("uddu")],
    ["兽", resourceToken("okiko")],
    ["花", resourceToken("goldlog")],
    ["夜晚", timeToken("nighttime", "夜晚")],
    ["森林", biomeToken("Forest")],
    ["河流", biomeToken("River")],
    ["荒漠", biomeToken("Desert")],
    ["城镇", biomeToken("City")],
    ["对应地形", plainToken("对应地形")],
    ["对应目标", plainToken("对应目标")],
    ["固定", fameToken("固定")],
  ];
  for (const [needle, replacement] of replacements) {
    text = text.replaceAll(needle, replacement);
  }
  return text;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showScoreDialog() {
  state.scoreShown = true;
  if (!state.scoring) state.scoring = makeCompletedScoringState();
  renderScorePanel();
  if (!els.scoreDialog.open) els.scoreDialog.show();
  saveGame();
}

function renderScorePanel() {
  const scoring = state.scoring || makeCompletedScoringState();
  els.scoreDialog.classList.toggle("score-minimized", scoring.minimized);
  if (scoring.minimized) {
    els.scoreTitle.textContent = `结算 AI ${scoring.totals.ai} : 你 ${scoring.totals.human}`;
    els.minimizeScoreBtn.textContent = "展开";
    els.scoreBody.innerHTML = "";
    els.scoreNextBtn.hidden = true;
    return;
  }

  els.minimizeScoreBtn.textContent = "最小化";
  els.scoreNextBtn.hidden = state.phase !== "scoring";
  els.scoreNextBtn.disabled = state.phase !== "scoring";
  els.scoreNextBtn.textContent = scoring.step === "ready" ? "开始结算" : "下一步结算";

  if (state.phase === "gameOver" || scoring.step === "complete") {
    const winner = decideWinner(scoring.totals.human, scoring.totals.ai);
    els.scoreTitle.textContent = winnerTitle(winner);
  } else {
    els.scoreTitle.textContent = scoring.step === "sanctuaries" ? "逐步结算：圣域" : "逐步结算：地区";
  }

  els.scoreBody.innerHTML = `
    <section class="score-progress">
      <div><span>AI</span><strong>${scoring.totals.ai}</strong></div>
      <div><span>你</span><strong>${scoring.totals.human}</strong></div>
    </section>
    ${scoreCurrentHtml(scoring)}
    <section class="score-log" aria-label="结算日志">
      ${scoring.log.length ? scoring.log.map(scoreLogLine).join("") : `<p class="small-note">所有地区牌已翻面，等待开始结算。</p>`}
    </section>
    ${state.phase === "gameOver" ? finalScoreBreakdown(scoring) : ""}
  `;
}

function scoreCurrentHtml(scoring) {
  if (scoring.pendingDestroy) {
    const card = CARD_BY_ID.get(scoring.pendingDestroy.cardId);
    return `
      <section class="score-current">
        <h3>等待摧毁圣域</h3>
        <p>${card ? `${explorationLabel(card)} ${BIOME_LABELS[card.biome] || ""}` : "当前牌"} 需要摧毁 ${scoring.pendingDestroy.required} 张圣域后才能得分。请在牌桌上的“摧毁圣域”区域选择。</p>
      </section>
    `;
  }
  if (scoring.step === "complete") {
    const winner = decideWinner(scoring.totals.human, scoring.totals.ai);
    return `
      <section class="score-current">
        <h3>结算完成</h3>
        <p>所有地区牌和圣域都已逐张结算。可以最小化面板查看最终牌面。</p>
        ${tieBreakHtml(winner)}
      </section>
    `;
  }
  if (!scoring.current?.entries?.length) {
    return `
      <section class="score-current">
        <h3>当前步骤</h3>
        <p>所有地区牌已翻面。点击后会从最右侧开始，每一步只结算这次翻开的牌。</p>
      </section>
    `;
  }
  return `
    <section class="score-current">
      <h3>本步结算</h3>
      ${scoring.current.entries.map(scoreLogLine).join("")}
    </section>
  `;
}

function scoreLogLine(entry) {
  const card = CARD_BY_ID.get(entry.cardId);
  const ownerLabel = state.players[entry.owner]?.label || entry.owner;
  const cardLabel =
    entry.type === "region"
      ? `${ownerLabel} ${card?.duration || entry.label} ${card ? biomeToken(card.biome) : ""}`
      : `${ownerLabel} ${biomeToken("Havens")} ${card ? biomeToken(card.biome) : ""}`;
  return `
    <div class="score-line">
      <span>${cardLabel}：${scoreReasonHtml(entry.reason)} <em>${escapeHtml(entry.detail || "")}</em></span>
      <strong>${entry.points}</strong>
    </div>
  `;
}

function renderLogDialog() {
  document.querySelectorAll("[data-log-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.logFilter === state.logFilter);
  });
  const logs = state.logFilter === "all"
    ? state.logs
    : state.logs.filter((entry) => entry.category === state.logFilter || entry.actor === state.logFilter);
  els.logList.innerHTML = logs.length
    ? logs
        .slice()
        .reverse()
        .map(logLineHtml)
        .join("")
    : `<p class="small-note">暂无日志。</p>`;
  renderLogCardPreview();
}

function renderRulesDialog() {
  document.querySelectorAll("[data-rules-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.rulesView === state.rulesView);
  });
  els.rulesSummary.classList.toggle("hidden", state.rulesView !== "rules");
  els.cardCodex.classList.toggle("hidden", state.rulesView !== "codex");
  if (state.rulesView === "codex") renderCardCodex();
}

function renderCardCodex() {
  if (els.cardCodex.dataset.rendered === "true") return;
  els.cardCodex.innerHTML = "";
  const summary = document.createElement("p");
  summary.className = "codex-summary";
  summary.textContent = `地区 ${REGION_CARDS.length} / 圣域 ${SANCTUARY_CARDS.length}`;
  els.cardCodex.appendChild(summary);
  els.cardCodex.appendChild(codexSection("地区牌", sortedCodexRegions()));
  els.cardCodex.appendChild(codexSection("圣域牌", SANCTUARY_CARDS));
  els.cardCodex.dataset.rendered = "true";
}

function sortedCodexRegions() {
  return REGION_CARDS.slice().sort((a, b) => compareExploration(a, b));
}

function codexSection(title, cards) {
  const section = document.createElement("section");
  section.className = "codex-section";
  const heading = document.createElement("h3");
  heading.textContent = `${title} ${cards.length}`;
  const grid = document.createElement("div");
  grid.className = "codex-grid";
  cards.forEach((card) => {
    const el = cardElement(card);
    el.tabIndex = -1;
    grid.appendChild(el);
  });
  section.append(heading, grid);
  return section;
}

function logLineHtml(entry) {
  const actorLabel = {
    system: "系统",
    ai: "AI",
    human: "我方",
    scoring: "结算",
  }[entry.actor] || "系统";
  const phaseLabel = {
    setupDraft: "开局",
    play: "出牌",
    end: "回合末",
    pickMarket: "补牌",
    pickSanctuary: "圣域",
    scoring: "结算",
    gameOver: "终局",
  }[entry.phase] || entry.phase || "局面";
  return `
    <article class="log-entry log-${entry.category}">
      <div class="log-entry-head">
        <span>${escapeHtml(actorLabel)}</span>
        <em>第 ${entry.round} 轮 · ${escapeHtml(phaseLabel)}</em>
      </div>
      <strong>${linkifyLogCards(entry.message)}</strong>
      ${entry.details ? `<p>${linkifyLogCards(entry.details)}</p>` : ""}
    </article>
  `;
}

function linkifyLogCards(value) {
  const text = String(value || "");
  if (!text) return "";
  const aliases = logCardAliases();
  let result = "";
  let index = 0;
  while (index < text.length) {
    const match = aliases.find((alias) => text.startsWith(alias.label, index));
    if (match) {
      result += `<button class="log-card-link" type="button" data-card-id="${escapeHtml(match.cardId)}">${escapeHtml(match.label)}</button>`;
      index += match.label.length;
    } else {
      result += escapeHtml(text[index]);
      index += 1;
    }
  }
  return result;
}

function logCardAliases() {
  if (logCardAliases.cache) return logCardAliases.cache;
  const byLabel = new Map();
  const addAlias = (label, cardId) => {
    if (label && !byLabel.has(label)) byLabel.set(label, cardId);
  };
  for (const card of [...REGION_CARDS, ...SANCTUARY_CARDS]) {
    addAlias(cardLogLabel(card), card.id);
    if (card.biome === "Havens") {
      const oldLabel =
        card.type === "Sanctuary"
          ? `圣域 圣域${card.meteor ? " 流星" : ""}`
          : `${explorationLabel(card)} 圣域`;
      addAlias(oldLabel, card.id);
    }
  }
  logCardAliases.cache = [...byLabel.entries()]
    .map(([label, cardId]) => ({ label, cardId }))
    .sort((a, b) => b.label.length - a.label.length);
  return logCardAliases.cache;
}

function showLogCardPreview(cardId) {
  const card = CARD_BY_ID.get(cardId);
  if (!card) return;
  state.logPreviewCardId = card.id;
  renderLogCardPreview();
}

function hideLogCardPreview() {
  state.logPreviewCardId = null;
  renderLogCardPreview();
}

function renderLogCardPreview() {
  const preview = els.logCardPreview;
  if (!preview) return;
  preview.innerHTML = "";
  const card = CARD_BY_ID.get(state.logPreviewCardId);
  if (!card) {
    preview.classList.add("hidden");
    return;
  }
  preview.classList.remove("hidden");
  const frame = document.createElement("div");
  frame.className = "log-card-preview-frame";
  frame.appendChild(cardElement(card));
  preview.appendChild(frame);
}

function finalScoreBreakdown(scoring) {
  return `
    <section class="score-card">
      <h3><span>最终</span><strong>AI ${scoring.totals.ai} : 你 ${scoring.totals.human}</strong></h3>
      <div class="score-line"><span>AI 地区牌</span><strong>${scoring.regionTotals.ai}</strong></div>
      <div class="score-line"><span>AI 圣域</span><strong>${scoring.sanctuaryTotals.ai}</strong></div>
      <div class="score-line"><span>你的地区牌</span><strong>${scoring.regionTotals.human}</strong></div>
      <div class="score-line"><span>你的圣域</span><strong>${scoring.sanctuaryTotals.human}</strong></div>
    </section>
  `;
}

function decideWinner(humanTotal, aiTotal) {
  if (humanTotal > aiTotal) return { winner: "human", method: "points", humanLow: null, aiLow: null };
  if (aiTotal > humanTotal) return { winner: "ai", method: "points", humanLow: null, aiLow: null };
  const humanLow = lowestDuration(state.players.human);
  const aiLow = lowestDuration(state.players.ai);
  const comparison = compareExploration(humanLow, aiLow);
  if (comparison < 0) return { winner: "human", method: "low-duration", humanLow: explorationLabel(humanLow), aiLow: explorationLabel(aiLow) };
  if (comparison > 0) return { winner: "ai", method: "low-duration", humanLow: explorationLabel(humanLow), aiLow: explorationLabel(aiLow) };
  return { winner: "tie", method: "tie", humanLow: explorationLabel(humanLow), aiLow: explorationLabel(aiLow) };
}

function lowestDuration(player) {
  if (!player.tableau.length) return null;
  return player.tableau.reduce((lowest, card) => (compareExploration(card, lowest) < 0 ? card : lowest), player.tableau[0]);
}

function winnerTitle(result) {
  if (result.method === "low-duration") {
    return result.winner === "human" ? "同分决胜：你赢了" : "同分决胜：AI 获胜";
  }
  if (result.winner === "human") return "你赢了";
  if (result.winner === "ai") return "AI 获胜";
  return "平局";
}

function winnerMessage(result) {
  if (result.method === "low-duration") {
    return result.winner === "human" ? "同分决胜你赢了" : "同分决胜 AI 获胜";
  }
  if (result.winner === "human") return "你赢了";
  if (result.winner === "ai") return "AI 获胜";
  return "平局";
}

function tieBreakHtml(result) {
  if (result.method !== "low-duration" && result.method !== "tie") return "";
  const outcome =
    result.method === "tie"
      ? "双方最低探索时长也相同，保持平局。"
      : result.winner === "human"
        ? "你的最低探索时长更低，因此获胜。"
        : "AI 的最低探索时长更低，因此获胜。";
  return `<p>同分时比较双方路线中最低探索时长：你 ${result.humanLow}，AI ${result.aiLow}。${outcome}</p>`;
}

function scoreBlock(label, player, score) {
  const regionLines = score.lines
    .map(
      (line, idx) => `
        <div class="score-line">
          <span>${idx + 1}. ${line.card.duration} ${biomeToken(line.card.biome)}：${scoreReasonHtml(line.reason)}</span>
          <strong>${line.points}</strong>
        </div>`,
    )
    .join("");
  const sanctuaryLines =
    score.sanctuaryLines.length === 0
      ? `<div class="score-line"><span>圣域：无</span><strong>0</strong></div>`
      : score.sanctuaryLines
          .map(
            (line) => `
              <div class="score-line">
                <span>${biomeToken("Havens")} ${biomeToken(line.card.biome)}：${scoreReasonHtml(line.reason)}</span>
                <strong>${line.points}</strong>
              </div>`,
          )
          .join("");
  return `
    <article class="score-card">
      <h3><span>${label}</span><strong>${score.total}</strong></h3>
      ${regionLines}
      ${sanctuaryLines}
    </article>
  `;
}

$("restartBtn").addEventListener("click", startNewGame);
$("setupConfirmBtn").addEventListener("click", confirmSetupDraft);
$("aiConfirmBtn").addEventListener("click", confirmAiAction);
$("scoreNextBtn").addEventListener("click", advanceScoring);
$("minimizeScoreBtn").addEventListener("click", () => {
  if (!state.scoring) state.scoring = makeCompletedScoringState();
  state.scoring.minimized = !state.scoring.minimized;
  renderScorePanel();
  saveGame();
});
$("scoreRestartBtn").addEventListener("click", () => {
  els.scoreDialog.close();
  startNewGame();
});
$("rulesBtn").addEventListener("click", () => {
  state.rulesView = "rules";
  renderRulesDialog();
  els.rulesDialog.showModal();
});
$("closeRulesBtn").addEventListener("click", () => els.rulesDialog.close());
document.querySelectorAll("[data-rules-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.rulesView = button.dataset.rulesView || "rules";
    renderRulesDialog();
  });
});
$("logBtn").addEventListener("click", () => {
  renderLogDialog();
  els.logDialog.showModal();
});
$("closeLogBtn").addEventListener("click", () => {
  state.logPreviewCardId = null;
  els.logDialog.close();
});
els.logList.addEventListener("click", (event) => {
  const link = event.target.closest(".log-card-link");
  if (!link) return;
  event.preventDefault();
  showLogCardPreview(link.dataset.cardId);
});
els.logDialog.addEventListener("click", (event) => {
  if (!state.logPreviewCardId) return;
  if (event.target.closest(".log-card-link")) return;
  if (event.target.closest(".log-card-preview-frame")) return;
  hideLogCardPreview();
});
els.logCardPreview.addEventListener("click", (event) => {
  if (event.target === els.logCardPreview) hideLogCardPreview();
});
document.querySelectorAll("[data-log-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    state.logFilter = button.dataset.logFilter || "all";
    renderLogDialog();
  });
});

document.querySelectorAll("[data-jump-target]").forEach((button) => {
  button.addEventListener("click", (event) => {
    if (Date.now() < mobileJumpState.suppressClickUntil) {
      event.preventDefault();
      return;
    }
    const target = document.querySelector(button.dataset.jumpTarget || "");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const mobileJumpState = {
  pressTimer: null,
  pointerId: null,
  startY: 0,
  startTop: 0,
  dragging: false,
  suppressClickUntil: 0,
};

function isMobileJumpVisible() {
  return window.matchMedia("(max-width: 680px)").matches;
}

function mobileJumpBottomGap() {
  return 118;
}

function clampMobileJumpTop(top) {
  if (!els.mobileJumpNav) return top;
  const navHeight = els.mobileJumpNav.offsetHeight || 192;
  const minTop = 14;
  const maxTop = Math.max(minTop, window.innerHeight - navHeight - mobileJumpBottomGap());
  return Math.min(Math.max(top, minTop), maxTop);
}

function setMobileJumpTop(top, persist = false) {
  if (!els.mobileJumpNav) return;
  const nextTop = clampMobileJumpTop(top);
  els.mobileJumpNav.classList.add("is-positioned");
  els.mobileJumpNav.style.setProperty("--mobile-jump-top", `${Math.round(nextTop)}px`);
  if (persist) {
    try {
      localStorage.setItem(MOBILE_JUMP_OFFSET_KEY, String(Math.round(nextTop)));
    } catch (error) {
      // UI preference only; ignore storage failures.
    }
  }
}

function restoreMobileJumpTop() {
  if (!els.mobileJumpNav || !isMobileJumpVisible()) return;
  try {
    const raw = localStorage.getItem(MOBILE_JUMP_OFFSET_KEY);
    if (raw === null) return;
    const saved = Number(raw);
    if (Number.isFinite(saved)) setMobileJumpTop(saved, false);
  } catch (error) {
    // UI preference only; ignore storage failures.
  }
}

function beginMobileJumpDrag(event) {
  if (!els.mobileJumpNav || !isMobileJumpVisible()) return;
  mobileJumpState.dragging = true;
  mobileJumpState.startTop = els.mobileJumpNav.getBoundingClientRect().top;
  mobileJumpState.startY = event.clientY;
  els.mobileJumpNav.classList.add("is-dragging");
  els.mobileJumpNav.classList.add("is-positioned");
  try {
    els.mobileJumpNav.setPointerCapture(event.pointerId);
  } catch (error) {
    // Pointer capture is best-effort on older mobile browsers.
  }
}

function clearMobileJumpPressTimer() {
  if (!mobileJumpState.pressTimer) return;
  clearTimeout(mobileJumpState.pressTimer);
  mobileJumpState.pressTimer = null;
}

function endMobileJumpPointer(event) {
  if (!els.mobileJumpNav) return;
  clearMobileJumpPressTimer();
  if (mobileJumpState.dragging) {
    setMobileJumpTop(els.mobileJumpNav.getBoundingClientRect().top, true);
    mobileJumpState.suppressClickUntil = Date.now() + 350;
  }
  mobileJumpState.dragging = false;
  mobileJumpState.pointerId = null;
  els.mobileJumpNav.classList.remove("is-dragging");
  try {
    els.mobileJumpNav.releasePointerCapture(event.pointerId);
  } catch (error) {
    // Pointer capture is best-effort on older mobile browsers.
  }
}

function setupMobileJumpDrag() {
  if (!els.mobileJumpNav) return;
  restoreMobileJumpTop();
  els.mobileJumpNav.addEventListener("pointerdown", (event) => {
    if (!isMobileJumpVisible()) return;
    if (event.button !== undefined && event.button !== 0) return;
    clearMobileJumpPressTimer();
    mobileJumpState.pointerId = event.pointerId;
    mobileJumpState.startY = event.clientY;
    mobileJumpState.startTop = els.mobileJumpNav.getBoundingClientRect().top;
    mobileJumpState.pressTimer = window.setTimeout(() => beginMobileJumpDrag(event), 350);
  });
  els.mobileJumpNav.addEventListener("pointermove", (event) => {
    if (mobileJumpState.pointerId !== event.pointerId) return;
    if (!mobileJumpState.dragging) {
      if (Math.abs(event.clientY - mobileJumpState.startY) > 8) clearMobileJumpPressTimer();
      return;
    }
    event.preventDefault();
    const deltaY = event.clientY - mobileJumpState.startY;
    setMobileJumpTop(mobileJumpState.startTop + deltaY, false);
  });
  els.mobileJumpNav.addEventListener("pointerup", endMobileJumpPointer);
  els.mobileJumpNav.addEventListener("pointercancel", endMobileJumpPointer);
  window.addEventListener("resize", () => {
    if (!isMobileJumpVisible()) return;
    if (!els.mobileJumpNav.classList.contains("is-positioned")) {
      restoreMobileJumpTop();
      return;
    }
    setMobileJumpTop(els.mobileJumpNav.getBoundingClientRect().top, true);
  });
}

setupMobileJumpDrag();

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") saveGame();
});

window.addEventListener("beforeunload", saveGame);

window.render_game_to_text = () => {
  const humanScore = displayScore("human", state.players.human);
  const aiScore = displayScore("ai", state.players.ai);
  return JSON.stringify({
    phase: state.phase,
    round: state.round,
    scoring: state.scoring
      ? {
          step: state.scoring.step,
          regionStep: state.scoring.regionStep,
          sanctuaryStep: state.scoring.sanctuaryStep,
          minimized: state.scoring.minimized,
        }
      : null,
    market: state.market.map((card) => card.duration),
    human: {
      hand: state.players.human.hand.map((card) => card.duration),
      tableau: state.players.human.tableau.map((card) => card.duration),
      sanctuaries: state.players.human.sanctuaries.length,
      score: humanScore,
    },
    ai: {
      handCount: state.players.ai.hand.length,
      tableau: state.players.ai.tableau.map((card) => card.duration),
      sanctuaries: state.players.ai.sanctuaries.length,
      score: aiScore,
    },
    pendingAiAction: state.pendingAiAction
      ? {
          type: state.pendingAiAction.type,
          cardId: state.pendingAiAction.cardId,
          card: cardFromId(state.pendingAiAction.cardId)?.duration ?? null,
        }
      : null,
    logCount: state.logs.length,
  });
};

window.advanceTime = () => {
  render();
};

bootGame();
