---
item_id: 'te_tobacco_dryer'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击打开。电池槽只收带蓄电标签的电池，原料区收三类东西：鲜烟草（迷你、普通、巨大都行）、受潮的干烟草、受潮的烟丝；其它物品一律放不进去。'
    source: '据 Machines.cs:78-89、594-596;Localization/zh.csv:62'
  - type: 'craft'
    text: '点「开始加工」一次烘完整批：鲜叶按种类变成普通、迷你、巨大的干烟草并把潮气清零, 受潮的干烟草和烟丝只去潮、不改品类；每批固定耗 6 电, 不按份数增加。'
    source: '据 Machines.cs:10、512-563'
  - type: 'process'
    text: '过夜自动烘 1 份, 只取原料区第一件可烘的物品, 同样耗 6 电；没有可烘物或电量不够就什么也不做。'
    source: '据 Machines.cs:33-39、515-517;NightProcessing.cs:38-48'
  - type: 'limit'
    text: '成品区 8×4 放不下整批就整次失败: 先把每件成品放进成品区, 再扣电和原料, 所以空间不足时原料和电量都不消耗。'
    source: '据 Machines.cs:531-553'
sources:
  - source: '辰子香烟商店'
    detail: '摆在辰子香烟商店的固定货位 (3,0), 标价 200, 与种子孵化器、制烟机同排售出。(据 TobaccoShopLayout.cs:72;Machines.cs:71)'
related:
  - 'te_tobacco_leaf'
  - 'te_dry_tobacco'
  - 'te_tobacco_shred'
  - 'te_tobacco_leaf_small'
  - 'te_tobacco_leaf_large'
  - 'te_cigarette_machine'
notes: '价格 200, 占 3×3 格, 品类 MACHINE；电池槽 1×2, 原料区与成品区各 8×4；右侧说明纸槽只收文档或机械手册。(据 Machines.cs:74-89、133-139)'
---
