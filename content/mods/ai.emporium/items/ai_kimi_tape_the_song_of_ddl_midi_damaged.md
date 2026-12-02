---
item_id: 'ai_kimi_tape_the_song_of_ddl_midi_damaged'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '品相不参与播放: 卡座按 CASSETTE_CONTENT 找曲目, 受损版放的仍是完整的 2 分 46 秒 The Song of DDL, 连卡带图也还是原版 cassette10.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22;MiscItemDirectory.cs:1333'
  - type: 'sell'
    text: '价格从完好版的 150 降到 70, 省 80; 代价是 LUXURY_ITEM 掉了, 只剩 ART, 四位收奢侈品的访客都不再收它.'
    source: '据 MiscItemDirectory.cs:1337-1349;AiRegistry.cs:113,159,336,360'
  - type: 'limit'
    text: 'ART 不在十五位 AI 访客的收购类型里, 它换不成钱; Kimi 又固定拒收磁带, 连原卖家这条线也不通, 只能留着听或摆作陈列.'
    source: '据 AiRegistry.cs:9-365;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: '只有 Kimi 到店带货时能买到; 她挑磁带时按掷点把完好曲目换成受损档, 这一档在五盒里居中.(据 KimiTapes.cs:151-163;AiStockIndex.cs:269-272)'
    probability: '约 35% (掷点 50 到 84)'
related:
  - 'ai_kimi_tape_the_song_of_ddl_midi'
  - 'ai_kimi_tape_the_song_of_ddl_midi_corrupted'
  - 'ai_card_kimi'
notes: '价格 70; 品类 ART; 与完好版、损坏版共用 2 分 46 秒录音和 cassette10 图; 品相只写在名字和价钱上; 占地待补充.(据 MiscItemDirectory.cs:1333-1351;KimiTapes.cs:171-180)'
---
