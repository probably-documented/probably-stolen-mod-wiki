---
item_id: 'crisp_gourd_seed'
mod: agri_expansion
title: ''
usage:
  - type: 'plant'
    text: '放进水培装置的种子位后按 24 点生长进度成熟,单轮产量 5;每轮耗水 100、养分 150(范围 85)、矿物质 30,耗水量大,种的时候记得看水'
    source: '据 AgriNextCatalog.cs:79-97;AgriNextCatalog.cs:319-364;AgriNextItems.cs:21-24'
  - type: 'produce'
    text: '成熟后按健康度分出小、普通、大、巨大四档脆节瓜:可做脆瓜拌豆、家常三蔬、脆瓜鱼片、脆瓜谷物卷、脆瓜鱼排饭,可榨脆瓜清饮、参与田园青饮,也能酿脆瓜淡酒'
    source: '据 AgriNextCatalog.cs:355-364;AgriCookingRules.cs:22,25,31,34,38;AgriDrinkRules.cs:14,21;AgriWineCatalog.cs:46'
  - type: 'scent'
    text: '脆节瓜在香水线可做油膏或精华,没有粉末;按小/普通/大/巨大计 5/10/20/30 点,同一品种凑够 100 点出一份,三台机器都不接电'
    source: '据 AgriPerfumeCatalog.cs:15-16;AgriPerfumeManualText.cs:40'
sources:
  - source: '退休农夫直售'
    detail: '解锁水培(退休农夫)后,11 种新作物的种子一起进入商人的直售货单(据 AgriNextItems.cs:114-124)'
  - source: '埃诺莉来访货单'
    detail: '埃诺莉的货单从 23 种种子里按访问次数轮换,每次备 8 到 15 个(据 AgriEleanorStockRules.cs:10-15,50-53)'
  - source: '收获增殖'
    detail: '非多年生,每次收获固定返 1 颗种子;播种时抽一张 0 到 9999 的票,命中时改返 2 颗,仍受返种基因影响,不育时提示无法增殖(据 AgriSeedPropagation.cs:57-75,92;AgriSeedPropagationRules.cs:25,37-53)'
    probability: '16%'
related:
  - 'crisp_gourd'
  - 'crisp_gourd_s'
  - 'crisp_gourd_l'
  - 'crisp_gourd_xl'
  - 'agri_dish_cucumber_bean'
  - 'agri_dish_drink_crisp'
  - 'agri_scent_crisp_gourd_paste'
  - 'agri_scent_crisp_gourd_essence'
notes: '种子价格 40,占 1×1 格,带 SEED 类型。水培掉落表没有收录此种子。作物初始基因可食用Ⅰ、快速生长Ⅰ、丰产Ⅰ、耗水量大Ⅰ(据 AgriNextCatalog.cs:96-97)。'
---
