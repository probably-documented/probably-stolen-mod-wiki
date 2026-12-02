---
item_id: 'pcrepair.component_scanner'
mod: 'pcexpansion'
usage:
  - type: 'learn'
    text: '摆进工作间当当前设备，把零件样品放进储存箱后从扫描口选入；每轮 100 点加品质加成工作量，T1–T5 图纸分别要 50/80/110/150/200 点，研究费按图纸价四分之一向上取整；完成后图纸进已知列表，样品原样退回储存箱。'
    source: '据 ProductionCycleMachine.cs:303-306、ProductionRecipe.cs:60-69、ProductionRuntime.cs:1280-1303'
  - type: 'learn'
    text: '只认未装配的单件子件和 CPU：内存颗粒、风扇转子、导热模组这类叶子件能扫，整条内存、整块显卡、整台机箱这类已装成 Composition 的成品不能扫；主板与机箱图纸本来就不在可扫描名单里。'
    source: '据 ProductionRecipe.cs:46-56、ProductionRuntime.cs:637-644、WorkroomItemCodec.cs:755-775'
  - type: 'limit'
    text: '破损样品要先过机器品质线，T1–T5 分别要求 16/24/40/56/72，品质不够只能停在等待；藏品和盲盒奖励件也不能当样品。'
    source: '据 ProductionRecipe.cs:71-78、ProductionRuntime.cs:614-644'
  - type: 'limit'
    text: '没有电源开关：不像成型机、封装机那样能关机，摆进工作间就一直吃 12 W；外壳占 3×3，只收通用模组。'
    source: '据 ProductionCycleMachine.cs:216-229、ProductionCycleMachine.cs:291-315'
sources:
  - source: '洛夕硬件预订'
    detail: '机房设备目录固定列 6 台设备，扫描仪参考价 1200 C；预订不扣款，次日送到柜台，议价成交后才归店（据 ServerOrderCatalog.cs:24-42、ServerOrderRules.cs:211-242、zh.csv:1244）。'
related:
  - 'pcrepair.case_former'
  - 'pcrepair.parts_mill'
  - 'pcrepair.chip_packager'
  - 'pcrepair.batch_service_tool'
  - 'pcrepair.assembly_handbook'
  - 'pcrepair.fan_rotor_t1'
notes: '价值 1200 C、占 3×3；常开 12 W，没有关机档；只挂 PCREPAIR_COMPUTER_SUPPLIES，不算 MACHINE。带电池槽与通用模组仓，品质加成来自模组（据 ProductionCycleMachine.cs:205-229、ProductionCycleMachine.cs:291-315）。'
---
