---
item_id: 'te_tobacco_leaf_large'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '烘成大干烟草后在制烟机烟纸区放 1 片, 机器就改走雪茄流程: 配烟丝区 4 份烟丝, 耗 4 电, 不消耗卷烟纸、提取液和添加物。'
    source: '据 Machines.cs:311-315、434-493;Localization/zh.csv:64'
  - type: 'drag-target'
    text: '切丝产量最高: 大干烟叶一片用 xuxu 小刀出 8 份、普通刀具出 4 份, 切完的每份烟丝都继承它的干湿。'
    source: '据 Rules.cs:354-366;ToolActions.cs:293-306'
  - type: 'learn'
    text: '只有健康 ≥96% 的植株才会额外掉它: 96–99% 概率 20%, 100% 概率 40%, 每轮最多 1 片并占掉 1 份收成。'
    source: '据 TobaccoHydroponics.cs:134-139;Localization/zh.csv:462'
sources:
  - source: '水培收成'
    detail: '把植株养到几乎不掉健康才等得到大叶, 收到后其余收成仍按健康分普通与迷你。(据 TobaccoHydroponics.cs:134-142;Localization/zh.csv:461-462)'
    probability: '健康 100% 时 40%, 96–99% 时 20%, 每轮最多 1 片'
related:
  - 'te_dry_tobacco_large'
  - 'te_cigar'
  - 'te_tobacco_leaf'
  - 'te_tobacco_leaf_small'
  - 'te_xuxu_knife'
notes: '价格 25, 占 3×3 格；干制后价值 35, 是卷雪茄唯一的茄衣；茄衣或配的烟丝受潮都会让雪茄带瑕疵。(据 ItemDefinitions.cs:12、15;Machines.cs:438-470)'
---
