---
item_id: 'be_music_cassette_7a93cb8719305ea0'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「山风为证」: 曲目排在曲目表第 6 位(索引 5), 播放条目仍是 brewing_expansion:be_music_track_<哈希>'
    source: '据 FormalMusic.cs:17,39'
  - type: 'sell'
    text: '基础价值 47, 可卖给商店或顾客; 磁带不是酒, 卖出不会推进酿酒证书'
    source: '据 FormalMusic.cs:52;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '没有单盘货: 需要先拿到「xuxu磁带捆绑包」开盒, 一次得到全部 12 盘'
    source: '据 RemainingConsumables.cs:178,231-243'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '双击捆绑包, 12 盘磁带一起进库存, 山风为证在其中; 描述与名字都来自 zh.csv 的同名键.(据 RemainingConsumables.cs:178;FormalMusic.cs:53-54)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '商店货架坐标 (6,13) 出售捆绑包, 基础价 700, 是磁带的唯一常规货源.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '新游戏带 be_xuxu_music 时由 FormalTraits.NewGame 直接发放捆绑包.(据 FormalTraits.cs:59,129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_9b23823d7fcbcfb2'
  - 'be_music_cassette_21db8823e50ae889'
  - 'be_music_cassette_120129a8a5d85fd3'
notes: '价格 47, 占 2×2 格; 曲目文件名 山风为证.mp3; 索引 5 起创建时先用 cassette1 占位, 载入后按曲目换成 be_cassette_mountain_wind.(据 FormalMusic.cs:26-39,41,57)'
---
