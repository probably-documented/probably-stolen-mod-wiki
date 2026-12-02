---
item_id: 'dwk_doll_001'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'showcase'
    text: '双击打开完整立绘，按住左键可以拖动画面看细节，右上角的原版关闭叉关掉；这是娃娃唯一会响应的查看方式'
    source: '据 DailyWearKitchen/DollInteraction.cs:137-166；DailyWearKitchen/DollViewer.cs:98-180、281-410'
  - type: 'display'
    text: '用展览厅钥匙双击进入手办展览厅，把娃娃放进展示位；每个展示位只放 1 件，取出时要库存留得下。展厅初始 1 面墙、每面 15 位，最多扩到 5 面，每扩一面花 5000'
    source: '据 DailyWearKitchen/ExhibitionContent.cs:7-70；DailyWearKitchen/ExhibitionStore.cs:252-379'
  - type: 'sell'
    text: '娃娃商贩带来的三款在买下之前不算你的，展示和出售都以已拥有、可移动为前提；本件基础价 1000，可以正常摆上柜台卖掉'
    source: '据 DailyWearKitchen/DollMerchant.cs:221-276；DailyWearKitchen/DollLibrary.cs:281-299'
  - type: 'limit'
    text: '放大镜拖到娃娃身上不会触发原版检查，游戏把娃娃从放大镜检查里排除了，只能用双击看'
    source: '据 DailyWearKitchen/DollInput.cs:130-154'
sources:
  - source: '娃娃商贩'
    detail: '周末到访的黑市商人，每次从全部娃娃里随机挑 3 款带上柜台，本件是其中之一'
    probability: '每次到访 3 款；50 种预设时某一件约 6%（据 DailyWearKitchen/DollMerchant.cs:162-173、175-219、221-236；DailyWearKitchen/Rules.cs:177-184）'
related:
  - 'dwk_exhibition_key'
  - 'dwk_pillow_blind_box'
  - 'dwk_pillow_pearl'
notes: '另有 49 种只是立绘不同的收藏娃娃, 数据相同。50 种预设娃娃都是 3×4 占格、基础价 1000 的普通级，不带违禁标签；把自制立绘放进 娃娃立绘 下的 2000_低级违禁 或 2500_高级违禁 文件夹，生成的娃娃会分别带低级/高级违禁状态，价格提到 2000/2500（据 DailyWearKitchen/DollContent.cs:10-59；DailyWearKitchen/DollLibrary.cs:99-107、149-181、281-299）。'
---
