---
item_id: 'be_music_cassette_e7ac3f1a6f4a9e01'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「霓虹雨窗」: 曲目文件 霓虹雨窗.mp3, 索引 7, 播放条目是 brewing_expansion:be_music_track_<哈希>'
    source: '据 FormalMusic.cs:19,39'
  - type: 'sell'
    text: '基础价值 47; 磁带不挂 ALCOHOL 等酒类类型, 卖给客人也不计入酿酒证书进度'
    source: '据 FormalMusic.cs:52;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '没有单卖: 只能通过捆绑包一次性拿走全部 12 盘, 单盘不能指定'
    source: '据 RemainingConsumables.cs:178,231-243'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '双击捆绑包把 12 盘磁带全部放进库存, 霓虹雨窗是其中一盘; 空间不足时整次开盒回滚.(据 RemainingConsumables.cs:178,231-243)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '商店夜间货架坐标 (6,13), 捆绑包基础价 700.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '开局带 be_xuxu_music 时新游戏发放捆绑包, 不必等商店营业.(据 FormalTraits.cs:129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_4b9ee25abe36aafd'
  - 'be_music_cassette_4b32ab41a9251d0e'
  - 'be_music_cassette_f3dd66cd655b242a'
notes: '价格 47, 占 2×2 格; 曲目文件名 霓虹雨窗.mp3; 索引 7 创建时先用 cassette1 占位, 载入后换成 be_cassette_neon_rain.(据 FormalMusic.cs:26-39,41,57)'
---
