---
item_id: 'ai_kimi_tape_rain_on_brick_corrupted'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '损坏档是这五盒里最便宜的听法: 35 买到的仍是同一条 1 分 14 秒录音, 因为音频 id 按曲目定, 不带 _corrupted; 卡座里只有这一盒时, 放完会自动从头重放.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22;MachineCassettePlayer.cs:143-170'
  - type: 'sell'
    text: '卖不掉: 品类只有 ART, 十五位访客的收购类型里没有 ART, 也没有 LUXURY_ITEM 可以拿去和收奢侈品的四位谈价.'
    source: '据 MiscItemDirectory.cs:1337-1349;AiRegistry.cs:9-365'
  - type: 'use'
    text: '外观借原版 items_amenities 的 cassette5, 与原版第一盒 Perseverance 同图; 风味是 Katana ZERO · rain on brick, 品相只写在名字和 35 的价钱上.'
    source: '据 MiscItemDirectory.cs:91,1333;KimiTapes.cs:117,180;Localization/zh.csv:2015-2016'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 到店带货时把磁带摆上前台, 玩家可以买; 掷点低于 50 时完好曲目被换成损坏档, 也是她那五首里出现最多的一档.(据 KimiTapes.cs:151-163,171-180;AiStockIndex.cs:269-272)'
    probability: '约 50% (掷点 <50)'
related:
  - 'ai_kimi_tape_rain_on_brick'
  - 'ai_kimi_tape_rain_on_brick_damaged'
  - 'ai_card_kimi'
notes: '价格 35; 品类 ART; 与另外两档共用 1 分 14 秒录音和 cassette5 图; 五盒磁带的最低档; 独占货, 只有 Kimi 会带, 占地待补充.(据 MiscItemDirectory.cs:1333-1351;KimiTapes.cs:124-127)'
---
