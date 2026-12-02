---
item_id: 'ai_kimi_tape_bleeding_corrupted'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '照样能进卡座播: 音频 id 由曲目而定, 不带品相后缀, 所以损坏版放出来的还是那条 4 分 25 秒录音; 损坏只写在名字和 35 的价钱上.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22;TapeAudio.cs:88-121'
  - type: 'use'
    text: '比完好版便宜 115, 是这五盒里最省的一档听法; 代价是品类只剩 ART, 拿着它做不成奢侈品生意.'
    source: '据 MiscItemDirectory.cs:1337-1349'
  - type: 'limit'
    text: 'id 以 ai_kimi_tape_ 开头, 属于 Kimi 的独占货: 非 Kimi 访客的候选池会直接跳过这类 id, 别家不会带进同款, 也没有第二个进货渠道.'
    source: '据 KimiTapes.cs:124-127;AiStockIndex.cs:380'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 到店带货时从前台买下; 磁带在她手里有一半概率是这一档, 也是五盒里最常见到的状态.(据 KimiTapes.cs:151-163;AiStockIndex.cs:269-272)'
    probability: '约 50% (掷点 <50)'
related:
  - 'ai_kimi_tape_bleeding'
  - 'ai_kimi_tape_bleeding_damaged'
  - 'ai_card_kimi'
notes: '价格 35; 品类 ART; 五盒磁带里最便宜的档位; 三条品相共用同一段录音, 买它等于只买播放权; 占地待补充.(据 MiscItemDirectory.cs:1337-1351;AiRegistry.cs:232-247)'
---
