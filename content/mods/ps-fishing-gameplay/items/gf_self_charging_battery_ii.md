---
item_id: 'gf_self_charging_battery_ii'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '装进机器的电池槽供电：满电 200 点、带宽 8；渔场打印机每印一件扣 4 点，试剂合成机按本批所需数量扣电，电量不够时机器直接拒绝开工'
    source: '据 Fishing.Items.special-devices.json:95-117; TackleShop/FisheryDeviceRuntime.cs:320-330; TackleShop/ReagentBatchService.cs:284,349'
  - type: 'use'
    text: '自充电：所在槽位每走完一轮循环就补 8 点电量，最多回到 200；贴图随电量比例换成 0/10/20/40/60/80/100 七档，90% 以上才显示满电图'
    source: '据 TackleShop/SelfChargingBatteryRuntime.cs:62-80,98-126; TackleShop/Mod.Items.Setup.Attachments/SelfChargingBatteryAttachment.cs:9-12'
  - type: 'sell'
    text: '当打捞战利品结算：鱼舱记录的价值是物品基础价 700 加上当前剩余电量，所以带回时电量越满越值钱，而不是按物品面板上的 0 价卖'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:7587; Fishing.Items.special-devices.json:112-117'
sources:
  - source: '远洋打捞（平台、幽灵船、隐藏出口）'
    detail: '打捞目录把它列为 Power 类、价值上限 1000，平台、幽灵船、隐藏出口三类节点的战利品池里都会出现；它是固定粉色货，价值档单独按 5 级处理（据 TackleShop/TidalExpeditionRuntime.cs:4475-4481,4593,23423-23424）'
  - source: '电站检修（1%）'
    detail: '在机械地图检修电站节点时抽 0–99：只有 99 出这件电池，95–98 出能量信用点育成器，85–94 出扩展电池，0–84 出普通能量信用点；检修同时造成 5 点船体伤害（据 TackleShop/TidalExpeditionRuntime.cs:14863,14902,14922-14931,15035-15050）'
related:
  - 'gf_fishery_printer'
  - 'gf_reagent_synthesizer'
  - 'gf_fishery_terminal'
notes: '物品定义里价格写 0，实际价值按 BaseValue 700 加当前电量算；本体 200 电、带宽 8、每轮回充 8；类型与占格沿用原版 EnergyBreeder，因此面板上没有单独的品类（据 Fishing.Items.special-devices.json:95-117; TackleShop/SelfChargingBatteryRuntime.cs:33-35,72-80; TackleShop/TidalExpeditionRuntime.cs:7587）'
---
