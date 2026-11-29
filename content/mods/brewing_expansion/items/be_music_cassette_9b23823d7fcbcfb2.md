---
item_id: 'be_music_cassette_9b23823d7fcbcfb2'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「弦间微风」: 曲目文件是 弦间微风.mp3, 索引 3, 播放条目由文件名哈希生成, 不是手写的固定 id'
    source: '据 FormalMusic.cs:15,26-33,39'
  - type: 'sell'
    text: '基础价值 47, 与整套磁带同价; 作为普通物品交易时按这个单位价值结算'
    source: '据 FormalMusic.cs:52'
  - type: 'limit'
    text: '单盘无独立来源: 12 盘由捆绑包的 Rewards 分支一次性全部给出, 没有随机或拆分发放'
    source: '据 RemainingConsumables.cs:178,231-243'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '开盒得到全套 12 盘, 弦间微风是其中一盘; 捆绑包描述里也写明「一次获得全套 12 盘磁带」.(据 RemainingConsumables.cs:178;zh.csv:357)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '夜间商店货架 (6,13) 有售, 捆绑包基础价 700.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '开局带 xuxu音乐 特征时, 新游戏直接得到捆绑包而不必去商店.(据 FormalTraits.cs:59,129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_7a93cb8719305ea0'
  - 'be_music_cassette_21db8823e50ae889'
  - 'be_music_cassette_120129a8a5d85fd3'
notes: '价格 47, 占 2×2 格; 曲目文件名 弦间微风.mp3, 物品 id 取哈希前 16 位; 索引 3 创建时直接给 cassette4 贴图, 载入后换成 be_cassette_string_breeze.(据 FormalMusic.cs:26-41,57)'
---
