---
item_id: 'agri_fabric_advanced'
mod: agri_expansion
title: ''
usage:
  - type: 'process'
    text: '在纤维加工机里投入韧棉纤维×5＋空气藻×3，选中「高级布料」开机过夜；每轮耗电 10，性能每 +50% 多处理一件，只消耗配方需要的数量，多余的空气藻留在原料区'
    source: '据 AgriFiberRules.cs:19-27,83-86;AgriFiberMachine.cs:204;AgriFiberProduction.cs:20-70'
  - type: 'craft'
    text: '园艺师、厨师、安保人员三套制服的主料，预处理一步各要 6 份；采购经理、化学家、枪匠三套奢侈制服的衬层也要用它，一步 3 份，与 3D 打印耗材×2 搭配'
    source: '据 UniformRecipe.cs:13-19;AgriTailoringRules.cs:90-103,111-118'
  - type: 'sell'
    text: '品质与基础布料同样分三档：普通 400、优秀 480、完美 600；点数只按这一轮实际消耗的韧棉纤维与空气藻大小累计，加工模组质量另外叠加'
    source: '据 AgriFiberItems.cs:140-150,184-186;AgriFiberRules.cs:56-63,88-101,103-119'
sources:
  - source: '纤维加工机纺制'
    detail: '与基础布料同一台纤维加工机，切到「高级布料」模式即可；机器在博士柜台出售，价 300，需要有电的电池与足够原料（据 AgriFiberRules.cs:19-27;AgriFiberMachine.cs:194,204,209-215）'
    probability: '条件齐备时每轮产出一件，性能每 +50% 追加一件（据 AgriFiberRules.cs:83-86）'
  - source: '原料'
    detail: '韧棉纤维与空气藻都按小型、普通、大、巨大四档规格各计 1 件消耗，规格只影响品质点数，不改变件数（据 AgriFiberRules.cs:19-27,56-63;AgriFiberItems.cs:86-99）'
    probability: '不涉及概率，只影响品质点数'
related:
  - 'agri_fabric_basic'
  - 'agri_fabric_luxury'
  - 'agri_uniform_gardener'
  - 'agri_uniform_chef'
  - 'agri_fiber_processor'
notes: '价格 400，占 2×3 格；比基础布料多了空气藻，柔软度与透气性来自它，但它本身仍只是一档材料，不带奢侈品标记（据 AgriFiberItems.cs:164-183,187-195）。'
---
