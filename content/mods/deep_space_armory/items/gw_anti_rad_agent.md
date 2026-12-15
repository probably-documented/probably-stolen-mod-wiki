---
item_id: 'gw_anti_rad_agent'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '在便携数控机床（gw_machine_cnc）里插任意带系列的芯片（本 mod 六种芯片都算）就能在配方表里看到本件：工作量 40，消耗坍塌结晶 1 颗；实际产量由晶种大小决定，CountFor(size)=2+size/25（至少 2、最多 6），标准大小 50 的晶体出 4 支；档位由晶体纯度决定：低于 25 为Ⅰ级、25 到 49 为Ⅱ级、50 到 74 为Ⅲ级、75 以上为Ⅳ级，并把纯度写进物品标签。'
    source: '据 MachineRecipes.cs:23-55、MachineRecipes.cs:104-115、MachineController.cs:632-648、MachineController.cs:1093-1096、AntiRadAgent.cs:13、AntiRadAgent.cs:47-81'
  - type: 'limit'
    text: '当前源码没有服用或消耗入口，也没有坍塌辐射系统，只挂了 ITEM_MEDICAL_TAG、GW_ANTIRAD_TIER_INT 与 GW_ANTIRAD_PURITY_INT 并让 tooltip 显示档位和纯度；实际服用效果待补充。'
    source: '据 AntiRadAgent.cs:24-45、AntiRadAgent.cs:66-81、CollapseCrystalTooltipPatch.cs:29-50'
  - type: 'sell'
    text: '按档位定价：Ⅰ级 200、Ⅱ级 400、Ⅲ级 800、Ⅳ级 1600；目录默认注册的是Ⅰ级 200，可当普通化学品出售或计资产。'
    source: '据 AntiRadAgent.cs:11-13、AntiRadAgent.cs:21、AntiRadAgent.cs:24-45'
sources:
  - source: '便携数控机床（gw_machine_cnc）'
    detail: '任意带系列的芯片都开放这条配方：投入 gw_collapse_crystal 1 颗、工作量 40，完工按晶体大小给 2 到 6 支、按纯度定档并写纯度标签；晶体越小给得越少，纯度 75 以上才到Ⅳ级价 1600（据 MachineRecipes.cs:39-55、MachineRecipes.cs:104-115、MachineController.cs:632-648、MachineController.cs:1093-1096、AntiRadAgent.cs:47-81）。'
related:
  - 'gw_collapse_crystal'
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_filter'
  - 'gw_machine_cnc'
  - 'gw_collapse_seed_crystal'
notes: '价格按档位 200 到 1600 浮动（数据里的 200 是Ⅰ级默认值）、占 1×2；物品类型 CHEMICAL_SUPPLIES，带 ITEM_MEDICAL_TAG、GW_ANTIRAD_TIER_INT 与 GW_ANTIRAD_PURITY_INT；创建即设为已拥有，没有违禁等级（据 AntiRadAgent.cs:24-45、AntiRadAgent.cs:66-81）。'
---
