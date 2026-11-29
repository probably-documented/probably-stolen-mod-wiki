---
item_id: 'ai_kimi_tape_bleeding'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '放进店里磁带机的卡座: 卡座只收自己名下的 CASSETTE_TAG 物品, 按播放键从卡座第一格开始放, 正在放的这盒会在格子里亮起绿色描边, 暂停时描边透明度降到 45%.'
    source: '据 MachineCassettePlayer.cs:49-52,143-170;CassetteHelper.cs:24-65'
  - type: 'use'
    text: '整盒录音是 DLL 里嵌的 mp3, 长 4 分 25 秒; 上一首与下一首在卡座格子之间循环, 停止键把播放状态归零, 音量键每次加减 5%; 一曲放完会自动按下一首, 卡座里只有这一盒时就从头重放同一曲.'
    source: '据 TapeAudio.cs:29-49,88-121;MachineCassettePlayer.cs:119-130,303-345;AudioManager.cs:71-75'
  - type: 'sell'
    text: '完好版额外带 LUXURY_ITEM, GPT、千问、Mistral、混元的收购类型里都有这一项, 预算够就会按货价收; Kimi 自己反而拒收任何 CASSETTE_TAG, 卖回给她不成.'
    source: '据 MiscItemDirectory.cs:1342-1345;AiRegistry.cs:113,159,336,360;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: '在 Kimi 到店时摆上前台的货里出现; 她货单里的 cassette1 到 cassette3 会被换成这五首专属曲目, 每盒再按掷点定品相.(据 AiRegistry.cs:242-243;KimiTapes.cs:115-122;AiStockIndex.cs:269-272)'
    probability: '约 15% (掷点 ≥85)'
related:
  - 'ai_kimi_tape_bleeding_damaged'
  - 'ai_kimi_tape_bleeding_corrupted'
  - 'ai_card_kimi'
notes: '价格 150; 品类 ART + LUXURY_ITEM; 五盒专属磁带只有 Kimi 会带, 同一曲的三档共用一条 4 分 25 秒录音, 差别只在价格与品类; 占地待补充.(据 MiscItemDirectory.cs:1337-1351;KimiTapes.cs:171-180;Localization/zh.csv:2009-2010)'
---
