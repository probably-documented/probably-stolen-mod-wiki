---
item_id: 'ai_kimi_tape_daydream'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '卡座第一格起播时绿色描边亮在这盒上; 录音长 3 分 49 秒, 想换到别的曲目按下一首, 卡座按格子顺序轮, 不看品相.'
    source: '据 MachineCassettePlayer.cs:131-142,143-170;CassetteHelper.cs:24-65'
  - type: 'use'
    text: '卡带图沿用原版 items_amenities 的 cassette9, 和原版第四盒 Stardust 同一张图, 并排摆只能靠名字区分; 播放中暂停会把描边压到 45% 透明度, 再按一次续播.'
    source: '据 MiscItemDirectory.cs:94,1333;MachineCassettePlayer.cs:143-170'
  - type: 'sell'
    text: '完好版的第二个品类是 LUXURY_ITEM, 收奢侈品的 AI 访客 (GPT、千问、Mistral、混元) 会把它当奢侈品谈价; Kimi 本人拒收磁带, 别指望卖回原主.'
    source: '据 MiscItemDirectory.cs:1342-1345;AiRegistry.cs:113,159,336,360;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 到店时把磁带摆上前台, 玩家可以买下; 曲目名字与作者来自 zh.csv 的 tape.daydream 两条, 掷点落在高档才给完好版.(据 KimiTapes.cs:118,179-180;AiStockIndex.cs:269-272;Localization/zh.csv:2011-2012)'
    probability: '约 15% (掷点 ≥85)'
related:
  - 'ai_kimi_tape_daydream_damaged'
  - 'ai_kimi_tape_daydream_corrupted'
  - 'ai_card_kimi'
notes: '价格 150; 品类 ART + LUXURY_ITEM; 五盒里第三短的一盒; 独占货, 只有 Kimi 的货单会把它带进店; 占地待补充.(据 MiscItemDirectory.cs:1337-1351;KimiTapes.cs:115-122;Localization/zh.csv:2011-2012)'
---
