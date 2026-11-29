---
item_id: 'ai_kimi_tape_rain_on_brick_damaged'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '受损版进卡座放的还是那条 1 分 14 秒的 rain on brick: 卡座只读 CASSETTE_CONTENT 里的曲目 id, 品相后缀不参与选曲, 名字里的受损只改价格和品类.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22;MachineCassettePlayer.cs:131-142'
  - type: 'sell'
    text: '价格 70, 比完好版少 80; 但 LUXURY_ITEM 被去掉后, 收奢侈品的 GPT、千问、Mistral、混元 都不再认它, 只剩 ART, 而 ART 不在任何一位访客的收购类型里.'
    source: '据 MiscItemDirectory.cs:1337-1349;AiRegistry.cs:113,159,336,360'
  - type: 'limit'
    text: '独占货: id 以 ai_kimi_tape_ 开头, 非 Kimi 访客的候选池会直接跳过; Kimi 本人又固定拒收磁带, 到手后没有第二条进货或出货渠道.'
    source: '据 KimiTapes.cs:124-127;AiStockIndex.cs:272-275;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: '只有 Kimi 到店带货时能买到; 她挑中磁带后按掷点换档, 掷点落在 50 到 84 就是这一档.(据 KimiTapes.cs:151-163;AiStockIndex.cs:269-272)'
    probability: '约 35% (掷点 50 到 84)'
related:
  - 'ai_kimi_tape_rain_on_brick'
  - 'ai_kimi_tape_rain_on_brick_corrupted'
  - 'ai_card_kimi'
notes: '价格 70; 品类 ART; 与完好版、损坏版共用 1 分 14 秒录音和 cassette5 卡带图; 五盒里最短; 独占货, 占地待补充.(据 MiscItemDirectory.cs:1333-1351;KimiTapes.cs:113-122,171-180)'
---
