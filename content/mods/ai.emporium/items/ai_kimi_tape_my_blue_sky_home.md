---
item_id: 'ai_kimi_tape_my_blue_sky_home'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '五盒里最长的一盒, 录音 8 分 53 秒; 进卡座后按播放键从头放, 播放中这盒在格子里亮绿色描边, 足够撑满一段营业时间不用换曲.'
    source: '据 TapeAudio.cs:29-49;MachineCassettePlayer.cs:143-170;CassetteHelper.cs:24-65'
  - type: 'use'
    text: '卡带图借的是原版 items_amenities 的 cassette8, 与原版第二盒 Datasphere 同图; 录音署名写在风味里, 是 Purple Magic 的 My Blue Sky Home.'
    source: '据 MiscItemDirectory.cs:92,1333;KimiTapes.cs:118,180;Localization/zh.csv:2013-2014'
  - type: 'sell'
    text: '完好版带 LUXURY_ITEM, GPT、千问、Mistral、混元都把它算进收购类型, 谈价基础是 150; Kimi 自己例外, 磁带一律拒收.'
    source: '据 MiscItemDirectory.cs:1342-1345;AiRegistry.cs:113,159,336,360;KimiTapeRefusal.cs:12-22'
sources:
  - source: 'Kimi 的旧磁带'
    detail: 'Kimi 到店带货时从前台买下; 磁带曲目固定为她那五首, 品相靠掷点, 完好版只在高档出现.(据 AiRegistry.cs:242-243;KimiTapes.cs:115-122;AiStockIndex.cs:269-272)'
    probability: '约 15% (掷点 ≥85)'
related:
  - 'ai_kimi_tape_my_blue_sky_home_damaged'
  - 'ai_kimi_tape_my_blue_sky_home_corrupted'
  - 'ai_card_kimi'
notes: '价格 150; 品类 ART + LUXURY_ITEM; 8 分 53 秒, 五盒里最长; 独占货, 别家访客的候选池会跳过它; 占地待补充.(据 MiscItemDirectory.cs:1337-1351;KimiTapes.cs:124-127,151-163)'
---
