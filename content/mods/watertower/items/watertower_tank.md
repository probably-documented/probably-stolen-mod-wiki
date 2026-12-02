---
item_id: 'watertower_tank'
mod: 'watertower'
usage:
  - type: 'use'
    text: '建塔时自动生成并锁进蓄水箱槽，容量 600000（游戏里显示 600 L）；塔从工作区收来的水都进这只箱子，塔的物品说明「蓄水箱：X L / Y L」读的就是它'
    source: '据 WaterTowerItemFactory.cs:108-124;WaterTowerWindow.cs:269-306;WaterTowerConfig.cs:15,261-266'
  - type: 'process'
    text: '「取水」按钮以它为源：取水槽里放一只已拥有、带液体容器标签且还有余量的容器，就按箱内水量和容器剩余容量中小的那份搬；0.35 秒内的重复点击只算一次'
    source: '据 WaterTowerWindow.cs:1464-1475,1497-1566'
  - type: 'drag-target'
    text: '从塔上把它拖到排水口可以整箱倒掉；拖到水龙头则按当天水龙头的水质加水，前提是 RUSTWATER_TAP 或 GUTTERFLOW_TAP 已解锁，否则不加水、只记一条原因'
    source: '据 TowerDragPour.cs:250-270,342-375;WaterTowerConfig.cs:117-119'
  - type: 'limit'
    text: '它同时是一只普通液体容器（LIQUID_CONTAINER_TAG），离槽后能当随身水容器用；但只要它不在蓄水箱槽里，那一晚这座塔就跳过不结算，放回去才恢复'
    source: '据 NightSettlement.cs:242-247;TowerRegistry.cs:231-266;WaterTowerItemFactory.cs:116-122'
sources:
  - source: '水塔自带'
    detail: '不单独出售也不合成：建塔时由塔自己造一只塞进蓄水箱槽；槽空时上架或扫描会补造，已登记的则复用同一只。(据 WaterTowerItemFactory.cs:90-124;WaterTowerWindow.cs:269-306;JacksonSell.cs:54-62)'
related:
  - 'watertower'
  - 'watertower_plus'
  - 'watertower_plus_tank'
notes: '容量 600000（600 L），初始 0 L；贴图借原版 Items/water_container4/xl，占格按原版图集矩形切，数据里记 null 待补充；BuildWaterTankItem 没有 SetValue，价值沿用运行时默认，所以数据里价格为空。(据 WaterTowerItemFactory.cs:110-123;WaterTowerConfig.cs:141-143)'
---
