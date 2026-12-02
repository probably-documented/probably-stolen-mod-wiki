---
item_id: 'gw_mag_9mm_high_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 9mm 枪：火力 +20%、人机工效 −4，可靠性基础值 3；一匣 30 发，比标准满匣多 5 个百分点火力，也多 4 点人机工效代价。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:129、GunsContent.cs:232'
  - type: 'process'
    text: '空加长匣 1 只加废金属 4，普通模式工作量 20，出本件；材料与工量都是标准档的两倍，给的是两盒共 30 发。'
    source: '据 MachineController.cs:681-757、MagContent.cs:172-175、MagContent.cs:216-221、MagContent.cs:245-253'
  - type: 'sell'
    text: '物品类型是 AMMUNITION，代理人按 WEAPON/FIREARM/AMMUNITION 等标签整套收购，预算 800 + 天数×20；铁血建筑师也收弹药，预算 500 + 天数×10，折算率都是 100%。'
    source: '据 MagItems.cs:33-34、Suppliers.cs:532-554、Suppliers.cs:1225-1237'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '进料格放一只 9mm 加长空匣与两盒份的废金属，普通模式工作量 20；空匣可以混放，机器按各自工作量累加后再开工。（据 MachineController.cs:681-757、MagContent.cs:216-221、MagContent.cs:109-112）'
related:
  - 'gw_mag_9mm_high'
  - 'gw_mag_9mm_high_ap'
  - 'gw_mag_9mm_full'
  - 'gw_gun_uzi'
  - 'gw_machine_ammo'
notes: '价格 170（40 加 65×2）、占 2×3，不能叠放；违禁等级 1，I 级枪证可转受限 1 类；弹药类型 NORMAL_AMMO（据 MagContent.cs:216-221、MagItems.cs:30-40、ArmoryPermits.cs:43-51）。'
---
