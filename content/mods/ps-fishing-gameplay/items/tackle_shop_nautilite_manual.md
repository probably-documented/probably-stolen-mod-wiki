---
item_id: 'tackle_shop_nautilite_manual'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后翻开 4 页手册：螺石类别（原生 300 基础报价，开皮后才揭晓品种与品级）、如何加工（放大镜开皮、拖动打磨机压住切口满 2 秒、精磨后不能切）、宝石价格（重盐螺的绿莹芯/蓝晶芯、沉毒螺的赤霞芯、虹蚀螺的星紫芯/蓝晶芯加成）、辨认切口矿物（30%/65%/100% 显露层次的对比图）'
    source: '据 TackleShop/NautiliteManualView.cs:34-60,127-175; TackleShop.localization.zh.json:2992-3014; TackleShop/NautiliteManualRuntime.cs:9'
  - type: 'story'
    text: '第一次买下螺石后，威利会从第二天起专门到店送书，台词是「听说你买了螺石，这是之前朋友留给我的，或许你会需要。」；放不下时他下次到店继续交付'
    source: '据 TackleShop/NautiliteManualStory.cs:11-45; TackleShop/StoryRuntime.cs:949-968,155-160; TackleShop.localization.zh.json:2986'
  - type: 'limit'
    text: '只发一次：发放回执 nautilite.manualGranted 写入 1 后，之后再买螺石也不会重复赠送；物品尺寸在数据里是 0×0，沿用 ShapeSource 的原版 tutorial_page，具体占格待补充'
    source: '据 TackleShop/NautiliteManualStory.cs:11-45; Fishing.Items.documents.json:76-101'
sources:
  - source: '威利赠书'
    detail: '在螺石商人处第一次买下任意螺石（开皮或未开皮都算）时记录购买日，第二天起的威利到店排期会把《前辈的经验》交给你；台面/仓库放不下则保留到下一次威利到店（据 TackleShop/NautiliteManualStory.cs:11-45; TackleShop/StoryRuntime.cs:954-968,1062-1070; TackleShop.Logic.Story/WillyVisitRules.cs:35-42）'
    probability: '不随机：购买日次日起的第一次威利到店'
related:
  - 'gofishing_nautilite'
  - 'gf_nautilite_grinder'
  - 'tackle_shop_canning_manual'
  - 'tackle_shop_processing_manual'
notes: '价格 50，类型 DOCUMENT，带 IMPORTANT_TAG、TUTORIAL_PAPER_TAG；封面是 32×32 的 nautilite_manual_cover，书页内容按语言切换重建（据 Fishing.Items.documents.json:76-101; TackleShop/NautiliteManualRuntime.cs:9-38）'
---
