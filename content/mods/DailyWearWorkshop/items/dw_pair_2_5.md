---
item_id: 'dw_pair_2_5'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly'
    text: '已经装好白色连裤丝袜的布鞋,袜槽已满、代乳槽空着;把碳酸代乳(processed_milk)拖到它身上即可组装成 [[dw_spray_2_5]]。这组搭配匹配度 2.5,组装窗标题写着「先装袜子,再拖入代乳」,倒过代乳后不能拆回鞋袜'
    source: '据 Items.cs:245-253、527;据 Catalog.cs:194-196'
  - type: 'trade'
    text: '报价 437,同时挂了日用品与奢侈品两个类型,可以当奢侈品卖给顾客;成品价值由鞋价、袜价和匹配加成算出,匹配度 2.5 的加成是 15%'
    source: '据 Catalog.cs:84-92、167;据 Items.cs:168-176、557-560;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对,会以这件鞋袜为引子搓出碳酸代乳,被消耗的是纸而不是鞋袜;卷纸出 2 份、纸巾出 4 份,数量还会被神秘商品规则改写'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];按代码只消耗冰火两仪眼这一件材料,鞋袜作为引子留在原地'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '没沾过碳酸代乳时,这双鞋袜会带「原味」或「原味（伪）」标签,可用 [[dwk_original_perfume]] 调整;一旦倒过代乳,标签被移除且不会恢复'
    source: '据 ScentLabels.cs:35-55、95-113、219'
sources:
  - source: '玩家组装'
    detail: '布鞋(dw_shoe_2)与白色连裤丝袜(dw_sock_5)在鞋袜组装界面合成;商人、拾荒和大盗都不直接给成品,只给素件(据 使用说明.txt 合成列表; 据 Items.cs:230-281)'
  - source: '素件供给'
    detail: '日用品商人每个名额默认 12%、每次至多上架 2 件素鞋素袜;垃圾堆拾荒默认鞋 5%、短袜 0.5%、长袜与裤袜各 1.5%;丝袜大盗在周末供货池里同样只摆 12 件素件(据 Plugin.cs:107-110、540-575; 据 MerchantSupply.cs:10-14; 据 README)'
related:
  - 'dw_shoe_2'
  - 'dw_sock_5'
  - 'dw_spray_2_5'
  - 'dw_pair_2_0'
  - 'dw_pair_2_2'
  - 'dwk_icefire'
notes: '这件是「已穿好袜子、还没倒代乳」的中间态,也是唯一还能改命的阶段:倒上代乳就固定成喷雾并进入五次计数,不能再拆、不能改回鞋袜。想留原味标签就别倒奶。'
---
