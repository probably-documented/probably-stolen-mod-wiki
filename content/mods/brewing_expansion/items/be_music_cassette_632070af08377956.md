---
item_id: 'be_music_cassette_632070af08377956'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「暗流」: 曲目文件是 undercurrent.mp3, 播放条目为 brewing_expansion:be_music_track_<哈希>'
    source: '据 FormalMusic.cs:21,39'
  - type: 'sell'
    text: '基础价值 47, 按普通物品结算; 和同批磁带一样, 价格与曲目长短、索引都无关'
    source: '据 FormalMusic.cs:52'
  - type: 'limit'
    text: '只能整套入手: 捆绑包开出的 12 盘里固定含这一盘, 但游戏里没有单卖或单独掉落的途径'
    source: '据 RemainingConsumables.cs:178'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '捆绑包一次把 12 盘全刷进库存, 暗流是其中一盘; 若库存空间不足, 开盒失败并回滚已生成的物品.(据 RemainingConsumables.cs:178,231-243)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '夜间货架坐标 (6,13), 捆绑包基础价 700.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '开局带 xuxu音乐 时, 新游戏赠送的正是这个捆绑包.(据 FormalTraits.cs:59,129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_5df0e489eaba8042'
  - 'be_music_cassette_a3b9805a7a709a28'
  - 'be_music_cassette_c42b00acf22a1239'
notes: '价格 47, 占 2×2 格; 曲目文件名 undercurrent.mp3, id 由它哈希得出; 索引 9 创建时临时套 cassette1 贴图, 载入后换成 be_cassette_undercurrent.(据 FormalMusic.cs:26-39,57)'
---
