---
item_id: 'gw_chip_civil'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '插进便携数控机床或配件制造机的芯片格：数控机床能造民用系两把枪（92 式自动手枪、格洛克 18 冲锋手枪）以及不分系列的全部零件；配件制造机做民用系配件；插进灌装机可做与装 9mm、.45 弹匣。加工期间芯片被锁住，完工后取回，不消耗。'
    source: '据 MachineRecipes.cs:23-103、MachineRecipes.cs:108-170、MachineController.cs:255-269、MachineController.cs:639'
  - type: 'limit'
    text: '违禁等级 1；拿到枪械许可 I 后，ArmoryPermits 会把它从违禁品改成受限物品，黑市、革命军与铁血芯片没有这类豁免。'
    source: '据 ChipsContent.cs:15-22、ArmoryPermits.cs:22-30'
  - type: 'sell'
    text: '基准价 200，可以当普通商品出售；铁血工造前哨站对它的标价是 300，比数据价格高 100。'
    source: '据 ChipsContent.cs:19、IronbloodOutpostLocation.cs:81-99'
sources:
  - source: '退休枪匠'
    detail: '退休枪匠到店时，在原有对白结束后追加一件民用芯片进货；补丁挂在 CreateRetiredGunsmith 的收尾动作上，每次到店都会加（据 RetiredGunsmithPatch.cs:5-14、Suppliers.cs:195-198）。'
  - source: '铁血工造前哨站'
    detail: '货架常售民用芯片，标价 300，每次购买直接扣资金、不限当日件数；数据里的价格是 200（据 IronbloodOutpostLocation.cs:15、81-99、344-390）。'
  - source: '任务板「爱与和平 I」'
    detail: '第一章任务，出售 3 把违禁武器后给 1 枚民用芯片；第二档 5 把给黑市芯片，第三档 10 把给大型黑市武器箱（据 JobBoard.cs:383-410、Localization/zh.csv:531-539）。'
related:
  - 'gw_chip_blackmarket'
  - 'gw_chip_ironblood_1'
  - 'gw_machine_cnc'
  - 'gw_gun_type92'
notes: '价格 200、占 1×1；系列为 civil，带 GW_CHIP_TAG、GW_CHIP_SERIES 与 PRINTER_CHIP_TAG。黑市芯片的系列是 blackmarket，但按代码也能制造民用系枪械（据 ChipItems.cs:24-53、MachineRecipes.cs:39-44）。'
---
