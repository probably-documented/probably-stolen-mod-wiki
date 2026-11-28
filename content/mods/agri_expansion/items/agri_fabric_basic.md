---
item_id: 'agri_fabric_basic'
mod: agri_expansion
title: ''
usage:
  - type: 'process'
    text: '在纤维加工机里装一块有电的电池、投入韧棉纤维×3，选中「基础布料」开机，过夜后从成品区取货；每轮耗电 10，成功生产才扣电，性能每 +50% 多处理一件，同轮多件也只扣一次电'
    source: '据 AgriFiberRules.cs:19-27,83-86;AgriFiberMachine.cs:204;AgriFiberProduction.cs:20-70'
  - type: 'craft'
    text: '三档布料里最低的一档，是拾荒者、维修工、畜牧者三套制服的指定主料：裁剪一步要备 6 份；高级与奢侈制服只在预处理或衬层里用到另两档布料，不能用基础布料顶替'
    source: '据 UniformRecipe.cs:13-19;AgriTailoringRules.cs:90-107,129-148'
  - type: 'sell'
    text: '品质分普通、优秀、完美，售价分别是基础价的 100%、120%、150%，即 150、180、225；品质点数由加工模组质量与这一轮实际消耗的韧棉纤维规格累计，200 点封顶为完美'
    source: '据 AgriFiberItems.cs:140-150,184-186;AgriFiberRules.cs:56-63,88-101,103-119'
sources:
  - source: '纤维加工机纺制'
    detail: '纤维加工机在博士柜台出售，价 300；放入电池与原料、开启机器过夜即可。原料不足、缺电、关机或成品区放不下时这一轮不执行，只消耗配方需要的数量（据 AgriFiberMachine.cs:194,204,209-215;AgriFiberProduction.cs:20-70）'
    probability: '条件齐备时每轮产出一件，性能每 +50% 追加一件（据 AgriFiberRules.cs:83-86）'
  - source: '品质掷点'
    detail: '品质点数除以 100 定级，余数部分再按随机数补一级；加工模组质量与原料大小都算进点数，小型原料每件 −20、大型 +20、巨大 +50，普通不变（据 AgriFiberRules.cs:88-101,160-166）'
    probability: '点数每满 100 定一级，余数部分按 0—99 的随机数决定是否再补一级（据 AgriFiberRules.cs:93-101）'
related:
  - 'agri_fabric_advanced'
  - 'agri_fabric_luxury'
  - 'agri_uniform_scavenger'
  - 'agri_uniform_mechanic'
  - 'agri_fiber_processor'
notes: '价格 150，占 2×3 格；同时是材料与家居用品，不带奢侈品标记。纤维加工机还能把带塑脂基因的收获物压成原版 3D 打印耗材，与布料共用一台机器（据 AgriFiberItems.cs:106-113,164-183;AgriFiberMachine.cs:204）。'
---
