---
item_id: 'ai_kimi_tape_rain_on_brick'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '五盒里最短的一盒, 只有 1 分 14 秒; 放进卡座按播放从头走一遍, 放完会自动按下一首切到卡座里的下一盒, 卡座里只有它时就自己重放一遍.'
    source: '据 TapeAudio.cs:29-49;MachineCassettePlayer.cs:143-170,194-212;AudioManager.cs:71-75'
  - type: 'use'
    text: '卡带图用原版 items_amenities 的 cassette5, 与原版第一盒 Perseverance 同图; 署名是 Katana ZERO 的 rain on brick, 曲名小写是作者原样.'
    source: '据 MiscItemDirectory.cs:91,1333;KimiTapes.cs:117,180;Localization/zh.csv:2015-2016'
  - type: 'sell'
    text: '完好版是 ART + LUXURY_ITEM, 收购奢侈品的那几位 AI 访客会按 150 的底价谈; 同一盒落到受损或损坏档时, 这条销路就没了.'
    source: '据 MiscItemDirectory.cs:1342-1345;AiRegistry.cs:113,159,336,360'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 到店带货时从前台买下; 她货单里的 cassette1 到 cassette3 会被换成这五首曲目, 这一首在曲目表里排第一.(据 KimiTapes.cs:115-122;AiRegistry.cs:242-243;AiStockIndex.cs:269-272)'
    probability: '约 15% (掷点 ≥85)'
related:
  - 'ai_kimi_tape_rain_on_brick_damaged'
  - 'ai_kimi_tape_rain_on_brick_corrupted'
  - 'ai_trade_guide'
notes: '价格 150; 品类 ART + LUXURY_ITEM; 1 分 14 秒, 五盒里最短; 独占货, 只有 Kimi 会带, 且她不收磁带; 占地待补充.(据 MiscItemDirectory.cs:1337-1351;KimiTapeRefusal.cs:12-22;KimiTapes.cs:113-122)'
---
