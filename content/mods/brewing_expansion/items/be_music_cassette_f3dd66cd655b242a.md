---
item_id: 'be_music_cassette_f3dd66cd655b242a'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「霓虹街道」: 曲目表第 2 位(索引 1), 对应文件 霓虹街道.mp3, 播放走原生音乐磁带系统'
    source: '据 FormalMusic.cs:13,39'
  - type: 'sell'
    text: '基础价值 47, 与整套磁带一致; 作为普通物品可以按此价卖出'
    source: '据 FormalMusic.cs:52'
  - type: 'limit'
    text: '单盘不可单独获取: 12 盘只在捆绑包的 Rewards 里一起出现'
    source: '据 RemainingConsumables.cs:178'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '开盒一次得到全套 12 盘, 霓虹街道是其中之一; 捆绑包描述写的是「一次获得全套 12 盘磁带」.(据 RemainingConsumables.cs:178;zh.csv:357)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '夜晚货架坐标 (6,13) 出售捆绑包, 基础价 700.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '新游戏带 xuxu音乐 特征时由 FormalTraits 直接发放捆绑包.(据 FormalTraits.cs:59,129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_4b9ee25abe36aafd'
  - 'be_music_cassette_4b32ab41a9251d0e'
  - 'be_music_cassette_e7ac3f1a6f4a9e01'
notes: '价格 47, 占 2×2 格; 曲目文件名 霓虹街道.mp3, id 由文件名哈希得出; 索引 1 创建时给的铁盒外观是 cassette2, 载入后换成 be_cassette_neon_street.(据 FormalMusic.cs:26-41,57)'
---
