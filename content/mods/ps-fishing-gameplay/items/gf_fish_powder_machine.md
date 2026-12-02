---
item_id: 'gf_fish_powder_machine'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'limit'
    text: '当前版本已经停用：鱼杂输入槽锁死，不接受任何物品，面板显示「粉碎机已停用，请取出库存并改用原版搅拌机」；商店、剧情和赠品都不再发放它，药剂设备的「粉碎机」赠品已改发原版搅拌机'
    source: '据 TackleShop/PowderMachineView.cs:73,132,185; TackleShop/DeviceShopAvailability.cs:20-28; TackleShop/ChemicalGiftService.cs:127-132'
  - type: 'process'
    text: '旧存档里已经排队的批次还会在跨天或打开面板时结算：到期后把产物放进 10×6 输出格（只收 GF_POWDER_PRODUCT），每件带来源鱼与品质等级'
    source: '据 TackleShop/PowderMachineOperations.cs:33-78; TackleShop.Mod.ItemHooks/PowderDayPatch.cs:7-13; TackleShop/PowderMachineView.cs:44-46'
  - type: 'sell'
    text: '基础价值 800，可以当普通机械出售或销毁；正在结算批次时不能拆'
    source: '据 Fishing.Items.powder.json:2-47; TackleShop.Mod.Items.Lifecycle/DeviceDestructionOperations.cs:44-47'
sources:
  - source: '旧版设备（现存档遗留）'
    detail: '现在没有购买或赠送入口：威利终端设备价目表只列训练水槽、养殖生态和打印机，渔具铺初始库存也没有它；旧存档里的实例继续保留，可以领走已排队的鱼粉（据 TackleShop/DeviceShopAvailability.cs:20-28; TackleShop/Runtime.cs:44-60; TackleShop/ChemicalGiftService.cs:127-132）'
related:
  - 'gf_powder_ember'
  - 'gf_powder_tide'
  - 'gf_powder_nightmare'
  - 'gf_powder_blossom'
  - 'gf_reagent_synthesizer'
notes: '价格 800，占 3×3 格，类型 MACHINE，带 GF_POWDER_MACHINE；旧规则为普通鱼杂出粉率 25%（250 mg/克）、大白鲨鱼杂 1%（10 mg/克），每 1 公斤鱼杂耗 1 点电；铁氧体水母对应兴奋粉 gf_powder_ember（据 Fishing.Items.powder.json:2-47; TackleShop.Logic.Items/PowderMillRules.cs:9-37; TackleShop/PowderMachineView.cs:44-46）'
---
