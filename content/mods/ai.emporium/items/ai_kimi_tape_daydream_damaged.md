---
item_id: 'ai_kimi_tape_daydream_damaged'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '卡座里放出来的是同一首 3 分 49 秒的 Daydream: 播放只看 CASSETTE_CONTENT 里的曲目 id, 受损写在名字里, 不影响录音本身.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22'
  - type: 'use'
    text: '除了品相, 它和完好版唯一的差别是少了 LUXURY_ITEM, 价钱从 150 掉到 70; 摆在一起时两者卡带图相同, 都是 cassette9.'
    source: '据 MiscItemDirectory.cs:1333,1337-1349'
  - type: 'limit'
    text: 'ART 不在任何一位 AI 访客的收购类型里, 这盒卖不进 AI 的生意; Kimi 见到 CASSETTE_TAG 一律拒收, 进她店里的货也带着她的卖出标记.'
    source: '据 AiRegistry.cs:9-365;KimiTapeRefusal.cs:12-22;AiNoBuyback.cs:33-44'
sources:
  - source: 'Kimi 的旧磁带'
    detail: '只能从 Kimi 到店时带来的货里买; 她那一步会把选定曲目按掷点降成受损档, 这一档占到三成半.(据 KimiTapes.cs:151-163;AiStockIndex.cs:269-272)'
    probability: '约 35% (掷点 50 到 84)'
related:
  - 'ai_kimi_tape_daydream'
  - 'ai_kimi_tape_daydream_corrupted'
  - 'ai_trade_guide'
notes: '价格 70; 品类 ART; 比完好版便宜 80, 但没有奢侈品标签; 录音、卡带图与完好版完全一致, 三条品相共用一个音频 id; 占地待补充.(据 KimiTapes.cs:171-180;MiscItemDirectory.cs:1333-1351)'
---
