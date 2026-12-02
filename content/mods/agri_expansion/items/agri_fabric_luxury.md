---
item_id: 'agri_fabric_luxury'
mod: agri_expansion
title: ''
usage:
  - type: 'process'
    text: '在纤维加工机里投入韧棉纤维×5＋空气藻×3＋电浆草叶×3，选中「奢侈布料」开机过夜；每轮耗电 10，电浆草叶是这一档独有的原料，缺一份都开不了工'
    source: '据 AgriFiberRules.cs:19-27;AgriFiberMachine.cs:204;AgriFiberProduction.cs:20-70'
  - type: 'craft'
    text: '采购经理、化学家、枪匠三套奢侈制服的主料，预处理一步各要 6 份，还要配纯水 2 升、酒精 500mL，耗 10 电并浸一夜；三套制服的衬层另用高级布料×3'
    source: '据 UniformRecipe.cs:13-19;AgriTailoringRules.cs:90-103;AgriTailoringManualText.cs:30-36'
  - type: 'sell'
    text: '三档布料里最贵的一档：普通 600、优秀 720、完美 900；它同时带奢侈品标记，交给收奢侈品的商人比当普通材料划算'
    source: '据 AgriFiberItems.cs:164-186;AgriFiberRules.cs:103-119'
sources:
  - source: '纤维加工机纺制'
    detail: '与另两档布料共用纤维加工机，机器价 300，在博士柜台出售；电浆草叶取自本 mod 的电浆草，按大小规格计品质点数（据 AgriFiberRules.cs:19-27;AgriFiberMachine.cs:194,204,209-215）'
    probability: '条件齐备时每轮产出一件，性能每 +50% 追加一件（据 AgriFiberRules.cs:83-86）'
  - source: '品质掷点'
    detail: '品质点数由加工模组质量与原料大小累计，200 点封顶为完美；小型原料每件 −20、大型 +20、巨大 +50（据 AgriFiberRules.cs:88-101,160-166）'
    probability: '点数每满 100 定一级，余数部分按 0—99 的随机数决定是否再补一级（据 AgriFiberRules.cs:93-101）'
related:
  - 'agri_fabric_basic'
  - 'agri_fabric_advanced'
  - 'agri_uniform_buyer'
  - 'agri_uniform_chemist'
  - 'agri_uniform_gunsmith'
  - 'agri_fiber_processor'
notes: '价格 600，占 2×3 格；描述里提到上层区拿它做贴身衣物，但游戏里它只用于制衣配方，没有额外的穿戴效果（据 AgriFiberItems.cs:176-183,187-195）。'
---
