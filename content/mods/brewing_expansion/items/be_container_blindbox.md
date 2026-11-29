---
item_id: 'be_container_blindbox'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击打开, 随机得到一件容器: 牢力士 25%、电子幽灵 15%、樱雪囊 5%、猫又又小挎包 5%、xuxu 暖心杯 30%、xuxu 甜心杯 15%、四十七爱心杯 5%'
    source: '据 RemainingConsumables.cs:175'
  - type: 'limit'
    text: '盒子得放在自己的容器里才能开; 开出时若没有能放下的空位, 本次不生效, 盒子也不会被消耗'
    source: '据 RemainingConsumables.cs:202-207,226-304'
  - type: 'sell'
    text: '基础价 1000, 不开盒也能当奢侈品直接卖掉'
    source: '据 RemainingItems.cs:90,261-264'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(4,13)上有一件, 基础价 1000; 每次进店重新上货（据 FormalShopLayout.cs:69;FormalShop.cs:268-320）'
related:
  - 'be_laolishi_bag'
  - 'be_cyber_bag'
  - 'be_sakura_bag'
  - 'be_cat_yoyou_satchel'
  - 'be_xuxu_warm_cup'
  - 'be_xuxu_sweet_cup'
  - 'be_47_love_cup'
notes: '价格 1000, 占 2×2 格; 七件容器按 25/15/5/5/30/15/5 加权, 每盒只出一件, 与种子盲盒不同。(据 RemainingItems.cs:90;RemainingConsumables.cs:175)'
---
