---
item_id: 'be_music_cassette_a3b9805a7a709a28'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「夜爱」: 曲目文件是 Night of Love.mp3, 播放条目为 brewing_expansion:be_music_track_<哈希>, 显示名走 zh.csv 的 _name 键'
    source: '据 FormalMusic.cs:22,39,53'
  - type: 'sell'
    text: '基础价值 47; 卖给非周行商人的客人也不会记入酿酒证书, 证书只认 ALCOHOL 类型成交'
    source: '据 FormalMusic.cs:52;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '唯一入手方式是开捆绑包, 而捆绑包一次给全部 12 盘, 不能只取这一盘'
    source: '据 RemainingConsumables.cs:178'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '双击捆绑包, 12 盘磁带一起进背包, 夜爱是最后几张之一; 需要留出库存空间才能开.(据 RemainingConsumables.cs:178,231-243;zh.csv:357)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '货架坐标 (6,13), 捆绑包基础价 700.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '开局带 be_xuxu_music 时由 FormalTraits.NewGame 发放捆绑包.(据 FormalTraits.cs:59,129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_5df0e489eaba8042'
  - 'be_music_cassette_632070af08377956'
  - 'be_music_cassette_c42b00acf22a1239'
notes: '价格 47, 占 2×2 格; 曲目文件名 Night of Love.mp3; 索引 10 创建时先用 cassette1 占位贴图, 载入后换成 be_cassette_night_of_love.(据 FormalMusic.cs:26-39,57)'
---
