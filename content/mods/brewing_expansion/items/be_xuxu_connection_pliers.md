---
item_id: 'be_xuxu_connection_pliers'
mod: 'brewing_expansion'
usage:
  - type: 'drag-target'
    text: '当连接工具用: 先点来源再点 xuxu酿造桶, 反过来点也行; 来源只认原浆浓缩器、酒瓶打印机和储水容器, 目标只认 xuxu酿造桶'
    source: '据 TransferCable.cs:60-96;MachineConnections.cs:61-79'
  - type: 'use'
    text: '连通后原浆按空位自动补进桶的原浆区、水容器自动给桶补水、桶内按「打印」时由相连打印机供电出瓶(每次 4 瓶 20kJ); 两端都得是持有中的物品才生效'
    source: '据 MachineConnections.cs:542-600;Localization/zh.csv:204,415'
  - type: 'use'
    text: '一个来源可以连多个桶, 桶名后面会标 (1)(2)…; 一个桶对每类来源只留一个, 接同类新的会顶掉旧的; 再选一次来源再点那个桶就是断开'
    source: '据 MachineConnections.cs:238-276,356-404;Localization/zh.csv:204'
  - type: 'limit'
    text: '选中的来源记在工具的 BE36_SELECTED_SOURCE 上, 那台设备卖掉或销毁后列表里找不到它, 得重新点一次来源'
    source: '据 TransferCable.cs:38-45,80-90;MachineConnections.cs:196-215'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(0,6)有一件, 基础价 200; 每次进店重新上货（据 FormalShopLayout.cs:40;FormalShop.cs:266-320）'
related:
  - 'be_large_brewing_barrel'
  - 'be_fruit_pulp_concentrator'
  - 'be_wine_printer'
  - 'be_clear_brew_water_bucket'
  - 'be_clear_water_tank'
notes: '价格 200, 占 3×1 格, 品类 TOOL; 物品 id 是 be_xuxu_connection_pliers, 贴图走 be_xuxu_transfer_line; 描述末尾实时显示当前选中的设备和已连上的桶。(据 TransferCable.cs:9,16-20,38-45)'
---
