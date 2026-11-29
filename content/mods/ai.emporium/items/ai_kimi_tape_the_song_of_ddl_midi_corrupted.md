---
item_id: 'ai_kimi_tape_the_song_of_ddl_midi_corrupted'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '损坏档照样能进卡座播 2 分 46 秒: 播放只看曲目 id ai.emporium/ai_kimi_tape_the_song_of_ddl_midi, 带不带 _corrupted 都不影响录音, 损坏只写在名字和 35 的价钱上.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22;TapeAudio.cs:88-121'
  - type: 'use'
    text: '比完好版便宜 115, 是这五盒里最省的一档听法; 代价是品类只剩 ART, 拿着它做不成奢侈品生意, 也进不了任何访客的收购篮.'
    source: '据 MiscItemDirectory.cs:1337-1349'
  - type: 'limit'
    text: 'id 以 ai_kimi_tape_ 开头, 属于 Kimi 的独占货: 非 Kimi 访客的候选池会跳过这类 id, 别家不会带进同款, 也没有第二个进货渠道.'
    source: '据 KimiTapes.cs:124-127;AiStockIndex.cs:380'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 到店带货时从前台买下; 她那五首曲目里有一半概率落进损坏档, 也是店里最常遇到的状态.(据 KimiTapes.cs:151-163;AiStockIndex.cs:269-272)'
    probability: '约 50% (掷点 <50)'
related:
  - 'ai_kimi_tape_the_song_of_ddl_midi'
  - 'ai_kimi_tape_the_song_of_ddl_midi_damaged'
  - 'ai_trade_guide'
notes: '价格 35; 品类 ART; 五盒磁带里最低的价位; 三档共用同一段 2 分 46 秒录音和 cassette10 图; 占地待补充.(据 MiscItemDirectory.cs:1333-1351;KimiTapes.cs:113-122)'
---
