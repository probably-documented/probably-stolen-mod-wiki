---
item_id: 'gsx_refurb_bench'
mod: 'gunsmith_expansion'
usage:
  - type: 'process'
    text: '把一把枪放进「枪械」格、把金属锭和枪械零件放进「零件和金属锭」格，装上电池过夜：每晚把枪的状态提升一级（一般 → 良好 → 极佳 → 全新），不会失败，也不会损坏枪；客人送来做服务订单的枪不能放进这个台子。'
    source: '据 GunsmithExpansion/Bench.cs:169、Bench.cs:190-200、Bench.cs:239-264、Bench.cs:267-279'
  - type: 'process'
    text: '每级的消耗按枪的价值算：需求 = 2 × 向上取整（价值 ÷ 280），把枪升到「全新」的那一晚再加 4，封顶 18；1 个金属锭顶 2 点，不够的部分每个点用 1 个枪械零件补，所以最贵的一级要 9 个金属锭，便宜的小枪一级只要 1 个金属锭或 2 个零件。'
    source: '据 GunsmithExpansion/Bench.cs:10-22、Bench.cs:32-37、Bench.cs:39-51'
  - type: 'craft'
    text: '同一晚也可以改口径：零件格里放一枚 10 毫米口径改装套件、枪格里放一把可改的 22 口径枪，过夜后套件被吃掉、枪改成 10 毫米；台子同一晚只做一件事，放着套件就不会翻新。'
    source: '据 GunsmithExpansion/Bench.cs:224-237'
  - type: 'limit'
    text: '枪格只收一把已拥有、带 ADV_GUN 标记的枪，且不能是 ServiceGun（客人订单里的枪）；零件格只认枪械零件、金属锭和 10 毫米口径改装套件，别的东西放不进去。整机功耗 8，电池槽空着就不工作。'
    source: '据 GunsmithExpansion/Bench.cs:114-121、Bench.cs:169-170、Bench.cs:189、Bench.cs:215-218'
sources:
  - source: '维克丝的军械库'
    detail: '1 级货，签下合同 I 并持有一级资格后挂板，标价 420；她的板子只卖不收，买下来会跟回店里。（据 NightShop.cs:110、NightShop.cs:577-609）'
related:
  - 'gsx_caliber_kit_10'
  - 'gsx_gun_rack'
  - 'gsx_gunsmith_guide'
  - 'gsx_crate_parts'
notes: '价值 300、占 3×3；无品类、无违禁；枪格 12×6、零件格 9×6，因此也能当一排枪的临时仓库；客人送来做服务的枪既不能进枪格，也不吃翻新（据 Bench.cs:160-189、GunsmithExpansion/Bench.cs:169、zh.csv:554）。'
---
