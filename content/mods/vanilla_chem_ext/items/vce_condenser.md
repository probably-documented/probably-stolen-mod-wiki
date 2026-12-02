---
item_id: 'vce_condenser'
mod: 'vanilla_chem_ext'
usage:
  - type: 'drag-target'
    text: '把任意液体容器拖到冷凝器上,就能把容器里的液体倒进冷凝器当冷凝液,最多 5 升;冷凝倍率按水纯度的平方折算,纯水的效果最好。'
    source: '据 zh.csv:560;Condenser.cs:42-56,185-207,610-614'
  - type: 'craft'
    text: '冷凝器和加热板都归自己所有时,把冷凝器拖到加热板上会合成为一台蒸馏装置(价值 850),冷凝液、冷凝模式、蒸汽和加热板上的容器一起转过去;之后右键可以把冷凝器拆下来,加热板与冷凝器都还回来。'
    source: '据 Condenser.cs:238-256,300-315,766-840;zh.csv:582,610-612'
  - type: 'use'
    text: '装在加热板上当蒸馏装置用时,把要蒸的容器放在加热板上:蒸汽先进 5 升蒸汽室(先进先出,满了最早的蒸汽会散掉),再选中一种模式冷凝进收集容器,收集容器必须是液体容器。盘管冷凝每晚用 8 毫升冷凝液换 1 毫升且不耗液;蒸发冷凝每秒冷凝蒸汽室 5%(至少 1 毫升),每毫升耗 4 毫升冷凝液,且冷凝液须达到基础水以上(纯度 98%);闭式循环每秒同样 5%,每 1 kJ 电冷凝 5 毫升。'
    source: '据 zh.csv:586-609;Condenser.cs:56-58,616-710,716-763'
sources:
  - source: '卡特尔小贩'
    detail: '小贩摆货时对冷凝器抽一次,70% 上架,售价 600;已经拥有冷凝器或蒸馏装置的玩家不会再见到它上架。(据 CartelVendor.cs:120-130,200-211;Condenser.cs:190-207)'
    probability: '每次摆货 70%'
  - source: '展示台'
    detail: '调试用的展示柜里摆着一台空冷凝器和一台装好的蒸馏装置,只用于陈列,正常玩法不流通。(据 ShowcaseKit.cs:227-245)'
related:
  - 'vce_still'
  - 'vce_electrolyzer'
  - 'vce_gas_canister'
  - 'vce.advanced_chem_guide'
notes: '价格 600,占 3×3;CHEMICAL_SUPPLIES/TOOL;容量 5000 毫升;与加热板合成后价值 850、类型变成 MACHINE,蒸汽室同为 5 升。(据 Condenser.cs:42-56,300-315)'
---
