---
item_id: 'watertower_plus_tank'
mod: 'watertowerplus'
usage:
  - type: 'use'
    text: '随固定水塔生成并锁进塔的水箱槽，是塔唯一的蓄水容器（600 L）；夜结时集水器补进来的水直接落在这里，净水器也从这里取水净化。玩家不需要自己造或自己放。'
    source: '据 WaterTowerItemFactory.cs:165-190、WaterTowerWindow.cs:377-414、NightSettlement.cs:288-334'
  - type: 'process'
    text: '在取水槽点「取水」时，按当前水量往容器搬；夜结的过滤环节按 3 个过滤器槽的顺序处理箱里的液体成分，成分值与水质随之改变。'
    source: '据 WaterTowerWindow.cs:1339-1439、NightSettlement.cs:1063-1195'
  - type: 'limit'
    text: '水箱槽建好就锁上，箱取不出来；箱不在槽里时夜结会按「塔内其他位置、玩家物品、存档边车、新建空箱」的顺序修复，新建的空箱没有旧水量。槽被别的物品占着时只临时解锁，不移动也不销毁那件物品。'
    source: '据 WaterTowerWindow.cs:405-411、TowerTankRepair.cs:36-131、298-311'
  - type: 'limit'
    text: '塔上便签第 4 条「右键蓄水箱进行装备，可快捷倒水」是沿用旧文案；固定塔的水箱槽一直锁着，箱拿不出来，这条在本 mod 上实际用不到。'
    source: '据 WaterTowerPlusConfig.cs:206、WaterTowerWindow.cs:405-411、TowerTankRepair.cs:298-311'
sources:
  - source: '随固定水塔生成'
    detail: '玩家不能通过购买或合成获得：塔装进店铺时，EnsureTank 用 SpawnWaterTank 直造一只 600 L 水箱，再 LockInv 锁进塔的水箱槽。(据 WaterTowerWindow.cs:377-414、WaterTowerItemFactory.cs:142-190)'
    probability: '每座固定塔一只'
  - source: '夜结自愈重建'
    detail: '每轮夜结开始前检查水箱槽，缺箱就进修复流程；找回的箱保留原水量，走到最后一步新建的箱是空的。(据 NightSettlement.cs:183-188、TowerTankRepair.cs:10-131)'
related:
  - 'watertower_plus'
notes: '容量 600000 ml（600 L）、数据价格 0；液体容器（LIQUID_CONTAINER_TAG），贴图沿用原版 Items/water_container4/xl，占格由该图集运行时决定，不单独出售（据 WaterTowerPlusConfig.cs:34、WaterTowerItemFactory.cs:181-188）。本 mod 只导出两件物品，related 只能引用水塔。'
---
