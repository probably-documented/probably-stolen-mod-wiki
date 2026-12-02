---
item_id: 'te_partial_fruit_pulp'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '把还有抽取次数的针管拖到它上面，每次抽走四分之一，针管得到 1 份提取液，它的剩余份数减 1，名字带上 (n/4)。'
    source: '据 ToolActions.cs:222-271;Items.cs:600-606'
  - type: 'limit'
    text: '只剩 1 份时再抽会被整份消耗，物品直接消失；抽出来的口味由原浆决定，中途不能换别的味道。'
    source: '据 ToolActions.cs:242-255;Rules.cs:374-386'
  - type: 'limit'
    text: '它不再是完整原浆：酿造桶的完整原浆酿酒配方只收 be_brewing_fruit_pulp，这份只能拿去制烟。'
    source: '据 Localization/zh.csv:106;ToolActions.cs:262-271'
sources:
  - source: '抽取后的原浆'
    detail: '用空针管从一份完整原浆里抽走四分之一，剩下的原浆就地转成剩余原浆，并记下剩余份数与原浆价值；换第二支针管时可以接着抽。(据 ToolActions.cs:258-271;Items.cs:602-604)'
related:
  - 'te_extract_syringe'
  - 'be_brewing_fruit_pulp'
  - 'be_jasmine_fruit'
  - 'be_large_brewing_barrel'
  - 'te_cigarette_machine'
notes: '基础价 0，占 2×2 格；实际价值按原浆价值乘剩余份数再除以 4 改写，数据里的 0 只是空壳价。(据 ItemDefinitions.cs:20;Items.cs:602-606)'
---
