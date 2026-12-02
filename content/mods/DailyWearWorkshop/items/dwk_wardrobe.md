---
item_id: 'dwk_wardrobe'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键「使用」把折叠的 7×3 衣柜展开成 6×7，需要父容器里有完整的 6×7 空位；在交易台、商人界面里锁定或还没放进库存时会被拒绝'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-179；DailyWearKitchen/Wardrobes.cs:282-291、293-370'
  - type: 'process'
    text: '展开后右键变「切换」，点它折叠回 7×3；柜里有东西时不能折叠，必须清空'
    source: '据 DailyWearKitchen/PillowExpansion.cs:181-232；DailyWearKitchen/Wardrobes.cs:313-318'
  - type: 'process'
    text: '展开后是一个 25×20 格的容器窗口，标题「折叠衣柜」，把已拥有的衣物、枕头套乃至另一个衣柜拖进去收纳，衣柜可以嵌套'
    source: '据 DailyWearKitchen/Wardrobes.cs:245-280；DailyWearKitchen/WardrobeStorage.cs:5-17'
  - type: 'display'
    text: '柜内衣物允许互相重叠摆放，从左到右决定前后图层；覆盖格子数达到 135/270/400 时外观依次换成两件、三件、合拢的形态'
    source: '据 DailyWearKitchen/Wardrobes.cs:568-601、603-633、645-708；DailyWearKitchen/PillowRules.cs:29-48'
  - type: 'limit'
    text: '双击只会展开或打开柜内，不弹原版检查；放大镜对它同样无效'
    source: '据 DailyWearKitchen/PillowExpansion.cs:234-250；DailyWearKitchen/WardrobeExamine.cs；DailyWearKitchen/WardrobeInspection.cs'
sources:
  - source: '绮罗夜铺'
    detail: '沈绮罗的夜间店铺每次开店固定上架 1 个折叠衣柜，售价 750；丝袜大盗和枕头盲盒都不出衣柜'
    probability: '每次开店 1 件（据 DailyWearKitchen/QiluoShop.cs:183；DailyWearKitchen/PillowData.cs:105）'
related:
  - 'dwk_pillow_blind_box'
  - 'dwk_clothing_white'
  - 'dwk_pillow_plain'
  - 'dwk_pillow_red_cherry'
notes: '折叠 7×3、展开 6×7，展开状态记在物品上随存档保存；柜内衣物按覆盖格数换外观，与真实件数无关（据 DailyWearKitchen/Wardrobes.cs:282-291、603-633；DailyWearKitchen/PillowRules.cs:29-48）。'
---
