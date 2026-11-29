---
item_id: 'gf_sharp_slicing_knife'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '片肉用：带 blade 附物，按原版片鱼动作处理鱼获取得鱼肉；武器模板套的是原版剥皮刀 skinning_knife，处理鱼尸和普通片鱼都走这套动作'
    source: '据 Fishing.Items.food-weight-tools.json:319-337; Fishing.Gameplay.metadata.json:4240-4262'
  - type: 'limit'
    text: '尺寸被强制成 3×1：新建和读档时都会检查形状，不是 3×1 就重建形状并重设贴图，避免存档里的旧尺寸把刀卡进错误的格子'
    source: '据 TackleShop/SharpKnifeShapeRuntime.cs:7-54'
  - type: 'mod'
    text: '与「生锈的片肉刀」是同一档工具，mod 只给锋利版写了尺寸修复，没有发现额外的鱼获加成、耐久或特殊配方；两把刀同价 20、同用 skinning_knife 模板'
    source: '据 Fishing.Items.food-weight-tools.json:319-337; TackleShop/FilletMasteryRuntime.cs:7-13; TackleShop/SharpKnifeShapeRuntime.cs:19-54'
sources:
  - source: '交换物品（获取途径待补充）'
    detail: '定义里开着 ExchangeEnabled，交换意图是 2 与 6；但本 mod 的初始货架、剧情与赛事奖励、加工配方、打捞表和掉落里都查不到这把刀，实际换取条件待补充（据 Fishing.Gameplay.metadata.json:4294-4298; TackleShop/Runtime.cs:44-54）'
related:
  - 'gf_rusty_slicing_knife'
  - 'gf_great_white_shark'
  - 'gf_small_yellow_croaker'
  - 'gf_processing_station'
notes: '价格 20，占 3×1 格，类型 TOOL 与 WEAPON，附物 blade 与 restore_shape；同系列的初始货架只卖生锈版 1 把（据 Fishing.Items.food-weight-tools.json:319-337; TackleShop/Runtime.cs:44-47）'
---
