---
item_id: 'dw_pair_0_7'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'equip'
    text: '这是把[[dw_sock_7]]黑色连裤丝袜装进[[dw_shoe_0]]女式凉鞋后的组合件:袜子与鞋已经连成一体,袜子槽被锁住,不能单独取出袜子,只能整件使用或出售'
    source: '据 DailyWear/Items.cs:245-263'
  - type: 'drag-target'
    text: '往代乳槽拖入碳酸代乳:匹配度 1.0、没有价值加成,只会变成普通「粘稠黑色连裤丝袜与凉鞋」酸奶,没有喷雾效果,价值只加上代乳本身'
    source: '据 DailyWear/Items.cs:527 与 DailyWear/Catalog.cs:203-206'
  - type: 'craft'
    text: '酿酒扩展联动里算「任意鞋袜」:冰火两仪眼加本品可做出初雪(消耗本品),初雪让当前顾客的售卖收益 +100%;卷纸加本品可做出碳酸代乳,每次消耗 1 张卷纸,本品保留'
    source: '据 README 与 DailyWearKitchen/Guide.cs:5、NewRecipes.cs:60-130'
  - type: 'scent'
    text: '属于可带原味标签的鞋袜:原味香水能加上「原味(伪)」标签,蛇油能提高碳酸代乳与初雪的产量;倒过碳酸代乳之后原味标签会被清掉'
    source: '据 DailyWearKitchen/ScentLabels.cs:32-62、MysteryGoods.cs:29 与 README'
sources:
  - source: '组装'
    detail: '由女式凉鞋与黑色连裤丝袜组装而成:鞋先备好,再把袜子拖进鞋的袜子槽;装好后不可拆开'
  - source: '日用品商人'
    detail: '鞋、袜两种组件按原版奢侈品的方式随机上架,每次至多 2 件,鞋与袜共用同一刷新概率;组合件本身不在货单里'
    probability: '默认每个名额 12%,两个名额独立判定(据 DailyWear/Plugin.cs:112 与 MerchantSupply.cs:199-221)'
  - source: '丝袜大盗与垃圾堆'
    detail: '丝袜大盗每周六、周日来访时售卖鞋袜;垃圾倾倒场拾荒也能低概率获得鞋子和袜子'
related:
  - 'dw_shoe_0'
  - 'dw_sock_7'
  - 'dw_yogurt_0_7'
  - 'dw_pair_0_4'
  - 'dw_pair_0_6'
notes: '匹配度 1.0(无价值加成),数据价 220,虽用了单价 100 的连裤袜,总价仍低于同鞋的白色连裤袜组合;用放大镜查看时显示专用放大贴图(据 DailyWear/NativeMagnifier.cs)。'
---
