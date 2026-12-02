---
item_id: 'ai_kimi_tape_the_song_of_ddl_midi'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '完好版录音 2 分 46 秒, 只比最短的 rain on brick 长, 在五盒里排第四; 卡座按格子顺序轮播, 按下一首切到下一盒, 播放中这盒亮绿色描边, 暂停时描边压到 45% 透明度.'
    source: '据 TapeAudio.cs:29-49;MachineCassettePlayer.cs:143-170;CassetteHelper.cs:24-65'
  - type: 'sell'
    text: '带着 LUXURY_ITEM, 收奢侈品的 GPT、千问、Mistral、混元 会按 150 的底价谈; Kimi 自己反而拒收磁带, 别指望卖回原主.'
    source: '据 MiscItemDirectory.cs:1342-1345;AiRegistry.cs:113,159,336,360;KimiTapeRefusal.cs:12-22'
  - type: 'use'
    text: '卡带图借原版 items_amenities 的 cassette10, 与原版第五盒 Afterglow 同图; 曲名里的 midi版 是名字的一部分, 风味署名 Splay.'
    source: '据 MiscItemDirectory.cs:95,1333;KimiTapes.cs:121,180;Localization/zh.csv:2017-2018'
sources:
  - source: 'Kimi 的旧磁带'
    detail: '她到店时把磁带摆上前台, 掷点落在 85 以上才给完好版; 曲目表里这一首排在第五, 也是五盒里最后一盒.(据 KimiTapes.cs:115-122,151-163;AiStockIndex.cs:269-272)'
    probability: '约 15% (掷点 ≥85)'
related:
  - 'ai_kimi_tape_the_song_of_ddl_midi_damaged'
  - 'ai_kimi_tape_the_song_of_ddl_midi_corrupted'
  - 'ai_card_kimi'
notes: '价格 150; 品类 ART + LUXURY_ITEM; 2 分 46 秒; 独占货, 别家访客不进这一款; 占地待补充.(据 MiscItemDirectory.cs:1333-1351;KimiTapes.cs:113-122,124-127)'
---
