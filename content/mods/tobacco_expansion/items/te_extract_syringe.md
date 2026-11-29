---
item_id: 'te_extract_syringe'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '拖到果实上：消耗 1 颗果实，针管得到 1 份该口味的提取液；直接抽果实只算 1 次用量，抽完不能再换第二种口味。'
    source: '据 ToolActions.cs:111-118,146-153;State.cs:25-32'
  - type: 'drag-target'
    text: '拖到完整原浆上抽走四分之一，原浆随之变成剩余原浆；同一支针管最多抽 2 次，每次 1 份，余液留在原浆里不能混味。'
    source: '据 ToolActions.cs:120-133,222-282;Rules.cs:374-386'
  - type: 'craft'
    text: '放进制烟机的提取液区，每包香烟消耗 1 份提取液；份数用尽且已经用满次数时，针管跟着这一包一起消失。'
    source: '据 Machines.cs:256-275,355,406-420'
sources:
  - source: '辰子香烟商店'
    detail: '摆在辰子香烟商店货架，与烟草种子同批补货：基础各 4 件，外环区声望每 20 点加 1 件，负声望每 20 点减 2 件。(据 TobaccoShopLayout.cs:218-228;OuterTobaccoReputation.cs:40)'
related:
  - 'te_partial_fruit_pulp'
  - 'te_cigarette_machine'
  - 'be_brewing_fruit_pulp'
  - 'be_lemon_fruit'
  - 'be_jasmine_fruit'
notes: '空管价格 20，占 1×2 格；装满后价值改为 20 加果实档位价值乘份数，直接抽果实的按那颗果实的价值算。(据 ItemDefinitions.cs:19;Items.cs:576-586)'
---
