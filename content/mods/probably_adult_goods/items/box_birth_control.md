---
item_id: 'box_birth_control'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '拖进避孕药盒才能收纳:盒子是 2×5、共 10 格,只接受避孕药(birth_control_pill),任意纯度都行,其它物品会被拒绝。'
    source: '据 ContainerFactory.cs:99-122(准入判定在第 117 行)、15-21'
  - type: 'sell'
    text: '带成人用品类型,空盒基础价 8;装满后按容器价值规则整盒加价出售。'
    source: '据 ContainerFactory.cs:107-121、ItemSheet.cs 的类型表'
  - type: 'drag-target'
    text: '放进收藏柜收纳:柜子只收带成人用品类型的物品,药盒符合条件。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '拾荒者医疗进货'
    detail: '医疗档只抽计生用品标签,按 25+max(-15,下层声望/2) 的概率判定一次;生成时走 pill_box 预装路径,直接给满 10 颗。'
    probability: '据 MerchantStock.cs:28-31、89-99 与 ItemCatalog.cs:284-287'
  - source: '黑市医疗进货'
    detail: '黑市医疗档同样只抽计生用品,概率为 50+max(-25,黑市声望/2);货物带赃物标记,满盒预装 10 颗。'
    probability: '据 MerchantStock.cs:62-65、89-99 与 Prebuilt.cs:44-52'
related:
  - 'condom_001'
  - 'condom_002'
  - 'box_condom_002'
  - 'used_condom_002'
notes: '价格 8、2×3;内容物是原版避孕药,mod 只是把原版避孕药补上成人用品类型,好让买家认它(据 Patch_BirthControlPill.cs:8-13)。装箱不影响药本身的效果。'
---
