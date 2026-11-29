---
item_id: 'be_xuxu_cassette_bundle'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击打开, 一次拿到全套 12 盘磁带(酒吧特调、霓虹街道到雨夜枕风眠), 每盘占 2×2, 打开前得先腾出 12 件的位置'
    source: '据 RemainingConsumables.cs:178,202-285;FormalMusic.cs:11-26,36-43'
  - type: 'use'
    text: '拿到的磁带放进磁带播放器就能播; 曲目 id 由文件名哈希固定生成, 全套 12 盘既不随机也不重复'
    source: '据 FormalMusic.cs:26-41;Localization/zh.csv:357'
  - type: 'limit'
    text: '盒子要放在自己的容器里才能开; 12 件里任意一件放不下就整次回滚, 盒子和磁带都不变; 堆叠时一次只消耗 1 个'
    source: '据 RemainingConsumables.cs:202-207,226-285'
  - type: 'sell'
    text: '基础价 700; 不开盒也能当奢侈品直接卖, 但 12 盘按每盘 47 计共 564, 开出来再卖反而更值'
    source: '据 RemainingItems.cs:92,261-264;FormalMusic.cs:52'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(6,13)摆一件, 基础价 700; 每次进店重新上货（据 FormalShopLayout.cs:70;FormalShop.cs:266-320）'
  - source: 'xuxu音乐特征'
    detail: '开局带 be_xuxu_music 特征时, 新游戏直接发一个捆绑包, 不用去商店买（据 FormalTraits.cs:11,59,129-132;Localization/zh.csv:469）'
    probability: '仅开局带该特征时'
related:
  - 'be_music_cassette_9b23823d7fcbcfb2'
  - 'be_music_cassette_7a93cb8719305ea0'
  - 'be_music_cassette_120129a8a5d85fd3'
  - 'be_music_cassette_21db8823e50ae889'
notes: '价格 700, 占 2×2 格, 类型 Box; 全套 12 盘共需 48 格空间, 盒子开完即消失, 没有第二次开出。(据 RemainingItems.cs:92,261-263;RemainingConsumables.cs:178,265-274)'
---
