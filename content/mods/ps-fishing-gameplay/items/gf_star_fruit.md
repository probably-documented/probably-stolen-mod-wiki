---
item_id: 'gf_star_fruit'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，热量 500 千卡、不恢复水分；IsCanned=false，不能进罐装或腌制，只能整颗吃掉'
    source: '据 Fishing.Items.food-weight-tools.json:295-316; Fishing.Gameplay.metadata.json:4178-4238'
  - type: 'sell'
    text: '基础价值 1000 信用点，不按重量浮动；威利发放时直接放进店里的柜台直销位，不吃就可以原价卖掉'
    source: '据 Fishing.Items.food-weight-tools.json:301; TackleShop/StoryRuntime.cs:500-518'
  - type: 'story'
    text: '威利剧情第 5 阶段之后（交出鱼王满 5 天）他会讲冬日星的传说：选「想」听就拿到 1 颗；选「不用」剧情照样推进，但这次不发果实'
    source: '据 TackleShop/StoryRuntime.cs:1725-1770; TackleShop.Logic.Story/WillyVisitRules.cs:16'
sources:
  - source: '威利的冬日星事件'
    detail: '发放时先查 PSTackleShop.StarFruitGranted，成功发过一次就不再发；空间不足导致发放失败时他会提示「之后还会再来」，不写入已发标记（据 TackleShop/StoryRuntime.cs:1744-1758）'
related:
  - 'tackle_shop_willy_card'
  - 'gf_caviar'
  - 'gf_gilded_card'
  - 'gf_olivia_champagne'
notes: '价格 1000，占 2×2 格，类型 FOOD + LUXURY_ITEM；热量 500 千卡，固定价格不按重量；全 mod 数据里没有任何配方消耗它（据 Fishing.Items.food-weight-tools.json:295-316; Fishing.Gameplay.metadata.json:4178-4238）'
---
