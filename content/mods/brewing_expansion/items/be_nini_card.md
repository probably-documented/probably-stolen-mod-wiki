---
item_id: 'be_nini_card'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击激活就算认识泥泥: 记下 nini_contact 并把他加进电话联系人(条目 4747), 之后的电话里能直接叫他的上门收购服务'
    source: '据 RemainingConsumables.cs:86-91;FormalVisitors.cs:143-196'
  - type: 'order'
    text: '在电话里选「呼叫上门收购烟酒服务」: 店里营业中、距上次呼叫满 5 天、名片还在手里才叫得来; 他上门只收 SUBSTANCE, 预算 12000 起, 声望掉档会按每档 20% 递减'
    source: '据 FormalVisitors.cs:199-276;FormalReputation.cs:134'
  - type: 'limit'
    text: '整局只卖一张: 已经持有一张时商店货架不再补这件; 货架上那件的价值被改成 200, 与数据里的 0 不是一回事'
    source: '据 FormalShop.cs:287,307-310;RemainingItems.cs:96'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚进店, 货架坐标 (0,15), 与酿酒灯牌同一排; 只有手里没有名片时才补货（据 FormalShopLayout.cs:74;FormalShop.cs:287）'
  - source: '电话联系人'
    detail: '名片进包后电话客户端 4747 固定指向泥泥, 别名 be_weekly_trader; 注册只加联系人, 真正上门还要过 5 天冷却与营业状态（据 FormalVisitors.cs:168-196,242-245）'
related:
  - 'be_brewery_sign'
  - 'be_wine_blindbox'
  - 'be_neon_dream_wine'
  - 'be_liunian_ager'
  - 'be_brewing_manual'
notes: '数据价 0, 占 2×1 格; 商店那件生成时被 SetValue(200) 改成 200; 类型只有 DOCUMENT, 可激活但不会被消耗。(据 RemainingItems.cs:96,152,265-267;FormalShop.cs:307-310)'
---
