---
item_id: 'agri_food_meal_fish_vegetable'
mod: agri_expansion
title: ''
usage:
  - type: 'eat'
    text: '直接食用；热量是投入食材热量之和，成品继承投入食材里最新鲜一份的新鲜度，原料带动物朊病毒标记时成品也会带上'
    source: '据 AgriFoodItems.cs:114,151-181;AgriFoodMachine.cs:164'
  - type: 'process'
    text: '在手动食品打包台选「鱼菜」配方，鱼料与菜料各要占格累计至少 6 格（堆叠按数量折算），点「立即打包」后两类一起消耗，输出一份 2×3 餐包；不耗电、不用过夜'
    source: '据 AgriFoodRules.cs:10-21,92-151;AgriFoodMachine.cs:164,275-284'
  - type: 'limit'
    text: '两类原料分开计数，只够一类的格数打不出来（会报「鱼类原料不足6格」或「菜类原料不足6格」）；装袋后带包装食品标记，不能再投回打包台，也不能当料理机的原料'
    source: '据 AgriFoodRules.cs:141-150;AgriFoodItems.cs:51-56,183-200;AgriFoodMachine.cs:164'
sources:
  - source: '手动食品打包台'
    detail: '打包台在博士柜台出售，价 300；放入食材、选配方、点「立即打包」即可。输出区要有 2×3 空位，否则原料不消耗（据 AgriFoodMachine.cs:158-164,172-178,275-284;AgriFoodProduction.cs:24-70）'
    probability: '两类原料各够 6 格且输出区放得下时必定出成品（据 AgriFoodRules.cs:141-150）'
  - source: '原料分类'
    detail: '鱼料是鱼肉、鳗鱼肉等切块或带鱼类肉质标记的食物，菜料是荧光莓、填料草、可食用菌、酿酒果实、倭瓜及本 mod 的可食用作物；活鱼、鱼苗、鱼卵与种子都不收（据 AgriFoodItems.cs:16-22,51-83;AgriFoodMachine.cs:164）'
    probability: '不涉及概率，类别只决定可投入的原料'
related:
  - 'agri_food_meal_fish'
  - 'agri_food_meal_vegetable'
  - 'agri_food_meal_mixed'
  - 'agri_food_packer'
notes: '数据里没有静态价格：成品价值按投入食材价值×1.3（双类）向下取整，含原料的美味或难吃特性加成，超过 500 时算奢侈品（据 AgriFoodRules.cs:46-66,79-90;AgriFoodItems.cs:183-197;AgriFoodMachine.cs:164）。'
---
