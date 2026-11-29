---
item_id: 'be_music_cassette_4b9ee25abe36aafd'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「酒吧特调」: 创建时曲目绑到原生音乐磁带条目 brewing_expansion:be_music_track_<哈希>, 放的是 mod 自带的那一首, 不是通用背景乐'
    source: '据 FormalMusic.cs:39'
  - type: 'sell'
    text: '基础价值 47, 按普通物品定价交易; 整套 12 盘同价, 单盘不因为曲目不同而涨价'
    source: '据 FormalMusic.cs:52'
  - type: 'limit'
    text: '没有单独货源: 这一盘只随「xuxu磁带捆绑包」整套出现, 也没有配方或合成入口'
    source: '据 RemainingConsumables.cs:178,231-243'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '双击捆绑包一次获得全套 12 盘, 开盒前要留出足够库存空间; 酒吧特调就在这 12 盘里.(据 RemainingConsumables.cs:178,231-243;zh.csv:357)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '夜间商店货架坐标 (6,13) 摆着捆绑包, 基础价 700, 买下后开盒取磁带.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '开局带「xuxu音乐」(be_xuxu_music)时, 新游戏直接发一个捆绑包, 不用买.(据 FormalTraits.cs:59,129-132;zh.csv:469)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_4b32ab41a9251d0e'
  - 'be_music_cassette_f3dd66cd655b242a'
  - 'be_music_cassette_e7ac3f1a6f4a9e01'
notes: '价格 47, 占 2×2 格; 曲目文件名 酒吧特调.mp3, 物品 id 取文件名加 .mp3 转小写后的 SHA256 前 16 位.(据 FormalMusic.cs:26-33,41,52)'
---
