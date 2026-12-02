---
item_id: 'be_music_cassette_c42b00acf22a1239'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「夜雨赋」: 词条名和曲目文件名不一致, 实际播放的是 雨夜枕风眠.mp3, track id 也按后者哈希'
    source: '据 FormalMusic.cs:23,31,39'
  - type: 'sell'
    text: '基础价值 47, 与其他 11 盘同价; 交易结算按这个单位价值走'
    source: '据 FormalMusic.cs:52'
  - type: 'limit'
    text: '不能单独获得: 捆绑包固定给出 FormalMusic.Ids 全部 12 项, 这一盘没有额外的随机判定'
    source: '据 RemainingConsumables.cs:178'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '开盒一次拿全套 12 盘, 夜雨赋在其中; 描述里的「夜雨」文案来自 zh.csv 的同名键.(据 RemainingConsumables.cs:178;zh.csv:746)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '夜晚在商店货架 (6,13) 买捆绑包, 基础价 700.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '带 xuxu音乐 特征开局时, 新游戏直接获得捆绑包.(据 FormalTraits.cs:59,129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_5df0e489eaba8042'
  - 'be_music_cassette_632070af08377956'
  - 'be_music_cassette_a3b9805a7a709a28'
notes: '价格 47, 占 2×2 格; 曲目文件名 雨夜枕风眠.mp3, 物品 id 由它哈希得出; 索引 11 创建时先用 cassette1 贴图, 载入后换成 be_cassette_rainy_night_sleep.(据 FormalMusic.cs:23,26-39,57)'
---
