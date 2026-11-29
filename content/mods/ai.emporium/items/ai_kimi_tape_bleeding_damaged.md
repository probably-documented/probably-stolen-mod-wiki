---
item_id: 'ai_kimi_tape_bleeding_damaged'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '品相不参与播放: 卡座读的是 CASSETTE_CONTENT, 受损版放的仍是 Bleeding 那条 4 分 25 秒录音, 连卡带图也还是原版 items_amenities 的 cassette6.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22;MiscItemDirectory.cs:1333'
  - type: 'use'
    text: '价格从完好版的 150 降到 70, 省 80; 想听同一首歌又不想付整价时这一档是折中, 但 LUXURY_ITEM 被去掉, 只剩 ART.'
    source: '据 MiscItemDirectory.cs:1337-1349'
  - type: 'limit'
    text: '15 位 AI 访客的收购类型表里没有 ART, 它换不成钱; Kimi 又固定拒收磁带, 连原卖家这条线也不通, 只能留着听或摆出来当陈列.'
    source: '据 AiRegistry.cs:9-365;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: '只有 Kimi 到店带货时能买到; 她挑磁带那一刻会按掷点把完好曲目换成受损档.(据 KimiTapes.cs:151-163;AiStockIndex.cs:269-272)'
    probability: '约 35% (掷点 50 到 84)'
related:
  - 'ai_kimi_tape_bleeding'
  - 'ai_kimi_tape_bleeding_corrupted'
  - 'ai_trade_guide'
notes: '价格 70; 品类 ART; 与完好版、损坏版共用同一条录音和同一张卡带图, 只是少了 LUXURY_ITEM; 品相只写在名字和价钱上; 占地待补充.(据 MiscItemDirectory.cs:1337-1351;KimiTapes.cs:171-180)'
---
