---
item_id: 'vbe_wine_case'
mod: 'vanilla.brewing.expansion'
usage:
  - type: 'use'
    text: '打开后是 4 行 × 6 列共 24 格的储藏窗口, 酒瓶和其他小件都能放进去; 箱子本身占 4×4 格, 不再是液体容器'
    source: '据 WineCase.cs:129-134,136-150'
  - type: 'process'
    text: '6L 水桶酿造完成时桶会被直接改造成这只箱子: 清掉全部酿造状态标签, 换名字、贴图和占地, 再把本次产出的 6 瓶成品装进去'
    source: '据 WineCase.cs:64-94,152-163'
  - type: 'limit'
    text: '箱里的最后一件物品被取走后整只箱子自动销毁; 中途取几瓶不会触发, 箱子会一直留到清空为止'
    source: '据 WineCase.cs:96-127'
sources:
  - source: '6L 水桶酿完生成'
    detail: '6L 水桶酿造完成时默认在原槽位把桶改造成酒箱, 6 瓶成品直接进箱; 在模组菜单里关掉该开关后桶被销毁, 6 瓶落回原容器或货架, 不返还空桶（据 WineCase.cs:34-62;WineCaseOption.cs:7;BucketBrew.cs:248-265）'
related:
  - 'vbe_super_bioreactor'
  - 'vbe_synth_bioreactor'
  - 'vbe_recipe_book'
notes: '价格 5, 占地 4×4, 4 行 × 6 列; 带重要物品与容器标签, 并移除液体容器标签; 取空后自动销毁（据 WineCase.cs:107-114,144-149）'
---
