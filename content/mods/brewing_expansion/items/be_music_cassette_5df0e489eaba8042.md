---
item_id: 'be_music_cassette_5df0e489eaba8042'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '放进磁带播放器播放「甜蜜敌人」: 曲目是 Sweet enemy.mp3, 它的 track id 也由这个英文文件名哈希得出, 与显示名无关'
    source: '据 FormalMusic.cs:20,31,39'
  - type: 'sell'
    text: '基础价值 47, 可以按这个价卖给商店或顾客; 磁带本身不带酒类标签, 卖出不计酿酒证书'
    source: '据 FormalMusic.cs:52;CertificateCustomerSale.cs:9-12'
  - type: 'limit'
    text: '单盘买不到: 捆绑包一次刷出 FormalMusic.Ids 里的全部 12 个 id, 没有只给这一盘的分支'
    source: '据 RemainingConsumables.cs:178,231-243'
sources:
  - source: 'xuxu磁带捆绑包'
    detail: '开一个捆绑包就拿到整套 12 盘, 甜蜜敌人是其中一盘; 库存不够会被开盒流程回滚.(据 RemainingConsumables.cs:178,231-243)'
    probability: '捆绑包内含全部 12 盘, 必定拿到'
  - source: '四十七酿酒商店货架'
    detail: '货架坐标 (6,13) 的捆绑包基础价 700, 夜晚营业时上架.(据 FormalShopLayout.cs:70;RemainingItems.cs:92)'
  - source: 'xuxu音乐特征'
    detail: '新游戏带 be_xuxu_music 特征时由 FormalTraits 直接 Grant 一个捆绑包.(据 FormalTraits.cs:129-132)'
    probability: '仅开局带该特征时'
related:
  - 'be_xuxu_cassette_bundle'
  - 'be_music_cassette_632070af08377956'
  - 'be_music_cassette_a3b9805a7a709a28'
  - 'be_music_cassette_c42b00acf22a1239'
notes: '价格 47, 占 2×2 格; 曲目文件名 Sweet enemy.mp3, id 为文件名加 .mp3 小写后 SHA256 前 16 位, 索引 8 创建时先用 cassette1 贴图, 载入后再换成 be_cassette_sweet_enemy.(据 FormalMusic.cs:26-39,57)'
---
