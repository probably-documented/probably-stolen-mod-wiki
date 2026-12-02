---
item_id: 'be_wine_blindbox'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击打开, 等概率得到 12 款收藏酒中的一瓶: 霓虹残梦 999; 双清酿、南风旧酿、绯莓春酿、霓虹幻梦、理想的尽头、罗浮梦、神奇猪猪、海蓝幻梦、彩虹配方 各 666; 猫又又、遗忘的小窝 各 521'
    source: '据 RemainingConsumables.cs:14-16,173;RemainingItems.cs:73-84'
  - type: 'limit'
    text: '盒子得放在自己的容器里才能开; 开出时若没有能放下的空位, 本次不生效, 盒子也不会被消耗'
    source: '据 RemainingConsumables.cs:202-207,226-285'
  - type: 'sell'
    text: '基础价 1600, 不开盒也能当奢侈品直接卖掉'
    source: '据 RemainingItems.cs:89,261-264'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上就有一件(坐标 0,13), 基础价 1600; 每次进店补一次货（据 FormalShopLayout.cs:67;FormalShop.cs:283-320）'
related:
  - 'be_neon_dream_wine'
  - 'be_cat_yoyou_wine'
  - 'be_forgotten_xiaowo_wine'
  - 'be_afterglow_blindbox'
  - 'be_container_blindbox'
notes: '价格 1600, 占 2×2 格; 12 款各 1/12(约 8.3%), 平均基础价约 670, 明显低于盒价, 主要是给收藏凑图鉴的。(据 RemainingItems.cs:73-89;RemainingConsumables.cs:173)'
---
