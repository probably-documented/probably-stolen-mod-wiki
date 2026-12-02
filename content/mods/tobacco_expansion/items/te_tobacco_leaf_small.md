---
item_id: 'te_tobacco_leaf_small'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '送进烘干机原料区, 一件烘成一件迷你干烟草；占 1 格的小叶和占 9 格的大叶在同一批里地位相同, 整批仍是 6 电。'
    source: '据 Machines.cs:495-510、531-548;ItemDefinitions.cs:14'
  - type: 'drag-target'
    text: '迷你干烟叶只有 xuxu 小刀切得动, 一片出 1 份烟丝；普通刀具切它一份也出不了, 所以想用光它就得先买那把刀。'
    source: '据 Rules.cs:354-359;ToolActions.cs:99-105'
  - type: 'limit'
    text: '它是低健康植株的产物: 健康 ≤15% 时收成全为迷你, 16–30% 时占七成、31–50% 时占三成, 数量先按比例乘再向下取整。'
    source: '据 TobaccoHydroponics.cs:140-142;Localization/zh.csv:460-461'
sources:
  - source: '水培收成'
    detail: '烟草植株健康掉到 50% 以下才会大量出迷你烟叶, 基础收成 2 片时健康 16–30% 大约只剩 1 片普通叶, 其余都换成迷你。(据 TobaccoHydroponics.cs:34、140-142;Localization/zh.csv:461)'
related:
  - 'te_tobacco_leaf'
  - 'te_dry_tobacco_small'
  - 'te_xuxu_knife'
  - 'te_tobacco_dryer'
  - 'te_tobacco_hydroponic_guide'
notes: '价格 25, 占 1×1 格；与大烟叶同价却只切出 1 份烟丝, 是三种烟叶里单位产出最低的原料。(据 ItemDefinitions.cs:11;Rules.cs:354-359)'
---
