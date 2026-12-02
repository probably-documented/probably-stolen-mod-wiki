---
item_id: 'gsx_ammo_10_steel'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '装进 10 毫米口径的枪，弹种标成 ARMOR_PIERCING_AMMO：哨兵10、远瞻、Malorian、极光、斗牛犬、炸鸡、守卫10 都能压进去，作用在穿甲上。'
    source: '据 Ammo.cs:21、Ammo.cs:39-42；Guns.cs:111、Guns.cs:114-118、Guns.cs:120'
  - type: 'sell'
    text: '同样能塞进弹药盒整盒出售；违禁品等级 2，比普通复装弹高一级。'
    source: '据 Ammo.cs:21、AmmoCase.cs:182、AmmoCase.cs:195-220'
  - type: 'limit'
    text: '没有对应的复装机芯片：四张复装机芯片只做 .22、10 毫米、.45 与 12 号普通弹，钢芯弹只能靠进货和开箱，不能自己造。'
    source: '据 Workshop.cs:751-754；Production.cs:42-107'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，要合同 II 与对应资格才上板，标价 44（据 NightShop.cs:82、NightShop.cs:580-586）。'
  - source: '弹药箱'
    detail: 'gsx_crate_ammo 每箱随机出 4 到 6 发，每一抽只有 10% 是这件（据 Crates.cs:22、Crates.cs:307-315）。'
    probability: '每次抽取 10%'
related:
  - 'gsx_ammo_10_reload'
  - 'gsx_ammo_45'
  - 'gsx_crate_ammo'
  - 'gsx_service_10'
  - 'gsx_carbine'
notes: '单价 34、占 1×1；AMMUNITION，违禁等级 2（比普通弹高一级），口径 10、弹种 ARMOR_PIERCING_AMMO（据 Ammo.cs:21、Ammo.cs:31-42）。'
---
