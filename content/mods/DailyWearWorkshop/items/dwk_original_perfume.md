---
item_id: 'dwk_original_perfume'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '把香水拖到鞋、袜或已经组合好的鞋袜上，会给它加上「原味（伪）」标签；每次扣 1 次用量，整瓶 5 次'
    source: '据 DailyWearKitchen/MysteryGoods.cs:113-144、DailyWearKitchen/ScentLabels.cs:214-233'
  - type: 'limit'
    text: '只能对没有沾过乳汁的鞋袜使用；已经沾过乳汁（有 dwk_milk_touched 标记）的会被拒绝，标签也不会生效'
    source: '据 DailyWearKitchen/ScentLabels.cs:48-55、DailyWearKitchen/MysteryGoods.cs:113-122'
  - type: 'process'
    text: '鞋和袜组装成组合鞋袜时，袜子上的原味标签会跟着复制到成品上；沾过乳汁的组合则会把两边都标成沾过乳汁'
    source: '据 DailyWearKitchen/ScentLabels.cs:104-139'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时有一半概率上架 1 瓶原味香水，和蛇油各自独立判定'
    probability: '每次开店 50%，最多 1 瓶（random.Next(2)==0，据 DailyWearKitchen/QiluoShop.cs:189-192）'
  - source: '无其它进货渠道'
    detail: 'README 只写它和蛇油在夜间店铺随机出现，货单里没有别的生成点'
    probability: '夜间店铺之外没有发现生成点（据 README 第 54-55 行）'
related:
  - 'dw_sock_0'
  - 'dw_shoe_0'
  - 'dw_pair_0_0'
notes: '标签只有「无 / 原味（伪） / 原味」三档，香水写入的是中间那档；mod 只负责贴标签，标签具体怎么参与原版交易判定不在本 mod 源码里（据 DailyWearKitchen/ScentLabels.cs:214-233）。'
---
