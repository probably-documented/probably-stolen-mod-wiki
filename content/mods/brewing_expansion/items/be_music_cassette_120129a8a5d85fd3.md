---
item_id: 'be_music_cassette_120129a8a5d85fd3'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放, 曲目随磁带一起登记在 mod 内, 播放的是 12 首里的第 5 首 酿酒有嘻哈'
    source: '据 FormalMusic.cs:10-26,39;Localization/zh.csv:407'
  - type: 'use'
    text: '本体占 2×2 格, 基础价 47; 12 盘共用同一套创建流程, 差别只在曲目与封面'
    source: '据 FormalMusic.cs:26,39-41,52'
  - type: 'limit'
    text: '单盘不单独出售: 只能从 xuxu 磁带捆绑包(700)一次拿全 12 盘, 或者开局选 xuxu 音乐直接领一包'
    source: '据 FormalShopLayout.cs:70;RemainingConsumables.cs:178;FormalTraits.cs:129-132'
sources:
  - source: 'xuxu 磁带捆绑包'
    detail: '在四十七的货架(6,13)卖 700, 开包一次给全套 12 盘; 每次进店重新上货 (据 FormalShopLayout.cs:70;RemainingItems.cs:92;RemainingConsumables.cs:178;FormalShop.cs:170-173)'
  - source: 'xuxu 音乐开局'
    detail: '选这个特质开局时, 新游戏直接发一个捆绑包 (据 FormalTraits.cs:59,129-132;Localization/zh.csv:469)'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_4b32ab41a9251d0e'
  - 'be_music_cassette_21db8823e50ae889'
  - 'be_music_cassette_9b23823d7fcbcfb2'
notes: '价格 47, 占 2×2 格; 12 盘里排第 5, 曲名固定后 id 由 曲名加 .mp3 的 SHA256 前 16 位决定. (据 FormalMusic.cs:16,26-33,41,52)'
---
