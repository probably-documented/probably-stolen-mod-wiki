---
item_id: 'be_xuxu_badge'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '持有即生效: 四十七每次来店携带的种子数 +1, 判定只看持有物品里有没有它, 放进收纳容器也照样算'
    source: '据 FormalVisitors.cs:335-346'
  - type: 'limit'
    text: '多个徽章不叠加, 判据是「任意一件」而不是计数; 与证书档位、声望调整、种子厌恶特征一起算完再取最低 0'
    source: '据 FormalVisitors.cs:337-346;Localization/zh.csv:389'
  - type: 'limit'
    text: '本 mod 的 49 个货位、盲盒奖励表和全部配方里都没有它, 现有版本没有正常产出路径, 获取方式待补充'
    source: '据 FormalShopLayout.cs:27-75;RemainingConsumables.cs:169-179;RemainingItems.cs:108'
  - type: 'sell'
    text: '基础价只有 1, 当普通物品卖掉几乎换不到钱'
    source: '据 RemainingItems.cs:108,151-153'
sources:
  - source: '无产出路径（待补充）'
    detail: '源码里只有定义与被动效果: 它不在酿酒商店货架上, 不进任何盲盒, 也没有配方或挑战分支发放, 只能靠存档、调试或作者另行发放拿到（据 FormalShopLayout.cs:27-75;RemainingConsumables.cs:169-179;RemainingItems.cs:108）'
related:
  - 'be_basic_cert'
  - 'be_mid_cert'
  - 'be_high_cert'
  - 'be_top_cert'
  - 'be_incubator'
notes: '价格 1, 占 2×2 格; 类型是 Badge, 不挂标签也不设品类, 效果完全由 FormalVisitors 的商店扫描实现。(据 RemainingItems.cs:108,154-286)'
---
