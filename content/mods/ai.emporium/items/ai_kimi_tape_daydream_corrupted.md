---
item_id: 'ai_kimi_tape_daydream_corrupted'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '这盒是 Daydream 的损坏档: 进卡座照样播 3 分 49 秒原录音, 因为音频 id 是 ai.emporium/ai_kimi_tape_daydream, 与品相后缀无关.'
    source: '据 KimiTapes.cs:171-180;TapeAudio.cs:29-49,88-121'
  - type: 'use'
    text: '价格 35, 比完好版便宜 115; 只想在店里循环这一首而不介意标签, 它是最省钱的一盒.'
    source: '据 MiscItemDirectory.cs:1337-1349'
  - type: 'limit'
    text: '损坏档只剩 ART, 15 位 AI 访客都不收; Kimi 又拒收所有磁带, 原作主这条回购路一起断掉, 在 AI 生意里没有下家, 只能留着自己放.'
    source: '据 AiRegistry.cs:9-365;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 带货时按掷点决定品相, 一半的磁带会落到这一档; 买到手时物品已属于玩家, 卡座才肯收.(据 KimiTapes.cs:151-163;MachineCassettePlayer.cs:49-52)'
    probability: '约 50% (掷点 <50)'
related:
  - 'ai_kimi_tape_daydream'
  - 'ai_kimi_tape_daydream_damaged'
  - 'ai_card_kimi'
notes: '价格 35; 品类 ART; 五盒专属磁带里最常见的一档; 曲目、卡带图与完好版一致, 差价换来的只是一个损坏标签; 占地待补充.(据 MiscItemDirectory.cs:1333-1351;KimiTapes.cs:115-122)'
---
