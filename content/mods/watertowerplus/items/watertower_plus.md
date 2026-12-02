---
item_id: 'watertower_plus'
mod: 'watertowerplus'
usage:
  - type: 'mod'
    text: '在王尔德人脉里买下「水塔」条目之后，塔会被装进店铺场景的固定槽位，不放进背包；已经进店的要重新进店才看得到。物品自带 16×18 工作区，把已拥有的集水器、净水器、能量阵列或充能器拖进去，夜结时由塔接管结算。'
    source: '据 NetworkUnlock.cs:43-50、TowerFixture.cs:417-514、WaterTowerWindow.cs:151-241、WaterTowerPlusConfig.cs:68'
  - type: 'process'
    text: '工作区里没有放储水容器的集水器，夜结时按原版产量往塔的蓄水箱补一次水；放了容器的那台交回原版结算。默认 IMBA=0 时按全场运行中的集水器台数做共享空气折算，IMBA=1 时每台全额产水。'
    source: '据 NightSettlement.cs:605-657、926-967、ModSettings.cs:11-21、47-57'
  - type: 'process'
    text: '3 个过滤器槽只收带 WATER_FILTER 标签的已拥有物品，夜结时按槽位顺序对箱里的液体成分逐支过滤；某一支耐久耗尽后该槽的水原样通过，换新滤芯即可恢复。工作区里的净水器则按正式版顺序净化箱里的水。'
    source: '据 WaterTowerWindow.cs:335-352、NightSettlement.cs:1063-1119、1121-1195、1295-1334'
  - type: 'use'
    text: '把容器放进「取水槽」再点「取水」，按容器剩余容量从蓄水箱往里搬水；箱空或容器满都会被拒绝。在设置里打开 FILL_FIRST 后，把已拥有的水瓶或水容器从世界直接拖到塔上也能接水，容器留在原处、不放进塔内。'
    source: '据 WaterTowerWindow.cs:1339-1439、TowerDragFill.cs:9-74、ModSettings.cs:23-33'
  - type: 'limit'
    text: '固定在店铺场景的槽里：场景槽锁住、又转移了不可移出的委托，拖不走也没有卸载入口，不能当商品卖掉；一座店只有一座，离店时窗口隐藏、回店恢复。塔体贴图按蓄水箱水位分 5 档。'
    source: '据 TowerFixture.cs:498-540、713-714、200-320、992-1037'
sources:
  - source: '王尔德人脉解锁'
    detail: '人脉条目 ID 为 WATERTOWER_PLUS，价格 1000，分组 Service，前置 WATER_TRADER；买下时执行的动作只有把塔装进店铺，不走商店货单，也不给背包物品。(据 NetworkUnlock.cs:43-50、WaterTowerPlusConfig.cs:130-136)'
    probability: '每个存档一条，解锁后装一次'
  - source: '进店安装与读档重建'
    detail: '解锁状态在每次进店时检查，场景里没有塔就重新安装；旧存档里条目状态为 0 会被修回 1，并把 WATER_TRADER 补回前置列表。(据 TowerFixture.cs:417-490、HarmonyPatches.cs:128-156、NetworkUnlock.cs:90-124)'
related:
  - 'watertower_plus_tank'
notes: '价格 1000、品类 STORAGE、占格 6×8（据 WaterTowerWindow.cs:230、248、1471-1503）；工作区 16×18、3 个过滤器槽、单轮最多 64 台机器、蓄水箱 600 L（据 WaterTowerPlusConfig.cs:34-46、116、128）；带 SYSTEM_TAG、SYSTEM_TAG_UTILITY、TOWER_FAMILY_TAG（据 WaterTowerWindow.cs:231-233）。工作区只放行已拥有的集水器、净水器、能量阵列与充能器（据 WaterTowerPlusConfig.cs:68、92-114；WaterTowerWindow.cs:1454-1468）。本 mod 只导出两件物品，related 只能引用蓄水箱。'
---
