---
item_id: 'ai_kimi_tape_my_blue_sky_home_damaged'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '8 分 53 秒的长录音一点没少: 卡座按 CASSETTE_CONTENT 找曲目, 受损版与完好版指向同一个音频 id, 只是名字多了受损二字.'
    source: '据 KimiTapes.cs:171-180;CassetteHelper.cs:15-22'
  - type: 'use'
    text: '价钱从 150 降到 70, 省 80; 想拿长曲填店里的背景音乐, 这一档的性价比比完好版高, 代价是只能自己听.'
    source: '据 MiscItemDirectory.cs:1337-1349'
  - type: 'limit'
    text: '买自 Kimi 的货会被打上 ai_emporium_original_seller 标记, 原卖家不再回购; 加上 Kimi 对 CASSETTE_TAG 的全拒收, 这盒在 AI 交易里没有买家.'
    source: '据 AiNoBuyback.cs:33-44;KimiTapeRefusal.cs:12-22;AiRegistry.cs:232-256'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 带货时按掷点把这首降成受损档; 她的货单只列 cassette1 到 cassette3, 实际换成本模组五首曲目.(据 KimiTapes.cs:151-163;AiRegistry.cs:242-243)'
    probability: '约 35% (掷点 50 到 84)'
related:
  - 'ai_kimi_tape_my_blue_sky_home'
  - 'ai_kimi_tape_my_blue_sky_home_corrupted'
  - 'ai_trade_guide'
notes: '价格 70; 品类 ART; 与完好版共用 8 分 53 秒录音和 cassette8 图; 少了 LUXURY_ITEM, 溢价全在品相标签上; 占地待补充.(据 MiscItemDirectory.cs:1333-1351;KimiTapes.cs:171-180)'
---
