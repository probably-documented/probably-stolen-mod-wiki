---
item_id: 'te_dry_tobacco_small'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '只能用 xuxu小刀切：每片出 1 份烟丝；普通刀具和原版的各种刀具都切不动它。'
    source: '据 Rules.cs:355-359;ToolActions.cs:95-105'
  - type: 'process'
    text: '放在外面过一晚会受潮，照样能切丝；湿烟丝卷出的烟带不可修复的瑕疵，价值降低 30%。'
    source: '据 NightProcessing.cs:82-86;Rules.cs:368-371'
  - type: 'process'
    text: '切丝前用烘干机去潮最省事，受潮的迷你干烟叶和受潮烟丝都收，不受普通刀具限制。'
    source: '据 Machines.cs:495-505,550-560'
sources:
  - source: '烘干机'
    detail: '迷你烟叶放进烘干机烘一晚得到迷你干烟叶，不带潮气；一次运行固定耗 6 点电。(据 Machines.cs:301-307,512-551;Rules.cs:342-352)'
  - source: '自然风干'
    detail: '迷你烟叶在外面放 2 晚也会变成迷你干烟叶，但带潮气，适合应急切丝。(据 NaturalDrying.cs:9,17-24)'
related:
  - 'te_tobacco_leaf_small'
  - 'te_dry_tobacco'
  - 'te_xuxu_knife'
  - 'te_tobacco_shred'
  - 'te_tobacco_dryer'
notes: '价格 35，占 1×1 格；每片只出 1 份烟丝，没有 xuxu小刀就完全用不了。(据 ItemDefinitions.cs:14;Rules.cs:355-359)'
---
