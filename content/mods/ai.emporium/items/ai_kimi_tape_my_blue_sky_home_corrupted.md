---
item_id: 'ai_kimi_tape_my_blue_sky_home_corrupted'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '录音仍是 8 分 53 秒那一条, 损坏档与完好档在卡座里听起来完全相同; 差别在价格 35 对 150, 以及品类从 ART + LUXURY_ITEM 掉回 ART.'
    source: '据 KimiTapes.cs:171-180;MiscItemDirectory.cs:1337-1349'
  - type: 'use'
    text: '想要一段最长的店内循环又不想花钱, 这一档最划算: 比完好版便宜 115, 曲目和卡带图 (cassette8) 都不打折.'
    source: '据 MiscItemDirectory.cs:1333;TapeAudio.cs:88-121'
  - type: 'limit'
    text: 'ART 品类没有 AI 访客收购, Kimi 又对磁带全拒收; 它只适合自己放或纯粹收着, 别当流通货囤.'
    source: '据 AiRegistry.cs:9-365;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 到店时磁带有一半概率落到损坏档; 想凑齐这一曲的三档, 最常先拿到的是这一盒.(据 KimiTapes.cs:151-163;AiStockIndex.cs:269-272)'
    probability: '约 50% (掷点 <50)'
related:
  - 'ai_kimi_tape_my_blue_sky_home'
  - 'ai_kimi_tape_my_blue_sky_home_damaged'
  - 'ai_card_kimi'
notes: '价格 35; 品类 ART; 五盒专属磁带里最便宜的档位; 独占进货线只有 Kimi, 物品 id 带 ai_kimi_tape_ 前缀; 占地待补充.(据 KimiTapes.cs:113,124-127;MiscItemDirectory.cs:1337-1351)'
---
