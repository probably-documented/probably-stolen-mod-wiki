---
item_id: 'te_cigarette_inspection_guide'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击翻阅, 底部箭头翻页, 右上角按钮放大; 共 14 页, 七款果味烟各占两页, 一页包装、一页商标'
    source: '据 InspectionGuide.cs:63-72、74-90;zh.csv:66;BookActivation.cs:33-40'
  - type: 'use'
    text: '先拿放大镜拖到待鉴定的香烟上, 再翻手册对比盒型、字样、商标、封条、颜色五项; 五项全对是正品, 任一异常就是赝品'
    source: '据 Packaging.cs:21-62;Items.cs:280-293;zh.csv:40'
  - type: 'limit'
    text: '只覆盖远来及以上的七款果味烟(荔枝、茉莉、青提、桂花、杨梅、星尘莓、虚空李); 凡间三款没有独立包装, 恒为正品, 手册里查不到它们'
    source: '据 InspectionGuide.cs:34-43;Flavor.cs:14;Items.cs:260-264'
  - type: 'limit'
    text: '它只判断真伪; 烟况用香烟的「检查烟况」, 一次性公司贴牌用「检查贴牌」, 三件事不能互相替代'
    source: '据 ConditionMenu.cs:35-75;zh.csv:66'
sources:
  - source: '每日补发'
    detail: '醒来或开店时, 身上与所选背包里都没有这本手册就免费发一份到前柜台, 价格 0; 三本手册(香烟手册、水培手册、鉴定手册)各查各的（据 TobaccoManualDelivery.cs:105-174;TobaccoMod.cs:136-137;InspectionGuide.cs:10）'
related:
  - 'te_cigarette_lychee'
  - 'te_cigarette_jasmine'
  - 'te_cigarette_green_grape'
  - 'te_cigarette_bayberry'
  - 'te_cigarette_osmanthus'
  - 'te_tobacco_manual'
  - 'te_tobacco_hydroponic_guide'
notes: '价格 0, 占 2×3 格, 品类 DOCUMENT; 页图按当前语言加载, 缺译文的语种沿用英文图版。(据 InspectionGuide.cs:10、92-96、225;README.md:15-17)'
---
