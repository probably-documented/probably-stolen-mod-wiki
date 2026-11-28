---
item_id: 'dryland_thorn_s'
mod: agri_expansion
title: ''
usage:
  - type: 'eat'
    text: '根块可直接食用,这件小株基础热量 225(普通 450、大 675、巨大 900);带难以下咽Ⅱ、营养贫乏Ⅰ,口感差、热量和售价都偏低'
    source: '据 AgriNextItems.cs:50-54;AgriNextCatalog.cs:182-203;AgriCropHandbook.cs:39'
  - type: 'pack'
    text: '食品打包台把它算作菜类原料,也能直接喂给动物;料理机的菜谱类型表里没有它,不能当料理原料'
    source: '据 AgriFoodItems.cs:51-83;AgriCookingRules.cs:9-13;AgriCropHandbook.cs:39'
  - type: 'brew'
    text: '酿酒终端做旱藤根酒,每 3 L 投旱地荆藤×4;单瓶路线也能做,放 2 个同种作物加 1 份酵母或酒曲、瓶里装满水即可开始发酵'
    source: '据 AgriWineCatalog.cs:45,54;AgriWineBottleStartPatch.cs:42-53'
  - type: 'scent'
    text: '香水线里放进干燥机出旱地荆藤粉末、放进润化机出油膏,没有精华;这件小株记 5 点,凑够 100 点才出一份,余量留到下次'
    source: '据 AgriPerfumeCatalog.cs:36-37;AgriPerfumeManualText.cs:40'
sources:
  - source: '水培收获'
    detail: '由旱地荆藤种子在水培装置种出,单轮基础产量 5,每轮只耗水 40、养分 100(范围 125)、矿物质 30;收获按植株健康分档,健康越好越容易出大规格（据 AgriNextCatalog.cs:182-203,355-364）'
  - source: '种子'
    detail: '种子在解锁退休农夫后由商人直售,种子价 28;非多年生,收获固定返 1 颗,另有基础概率改返 2 颗（据 AgriNextItems.cs:114-124;AgriNextCatalog.cs:188;AgriSeedPropagation.cs:57-75;AgriSeedPropagationRules.cs:19）'
    probability: '20%'
related:
  - 'dryland_thorn'
  - 'dryland_thorn_l'
  - 'dryland_thorn_xl'
  - 'dryland_thorn_seed'
  - 'agri_scent_dryland_thorn_powder'
  - 'agri_scent_dryland_thorn_paste'
notes: '价格 7(普通 14、大 21、巨大 28),占 1×1 格。初始基因可食用Ⅰ、耐旱Ⅲ、强健Ⅱ、难以下咽Ⅱ、营养贫乏Ⅰ;植物定义另带 0.2 的污染参数,具体影响待补充。耐旱不等于不用供水。'
---
