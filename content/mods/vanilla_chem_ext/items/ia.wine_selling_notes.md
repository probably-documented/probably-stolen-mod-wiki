---
item_id: 'ia.wine_selling_notes'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '前半篇是勾兑酒的品质评分:基础 +1 分;酒精占液体总量 25% 以上 +2 分,20%-25% +3 分,5%-20% +2 分,不足 5% -3 分;不含乙酸乙酯 -2 分;每 1000 毫升液体乙酸乙酯少于 0.5 毫升 -1 分、多于 4 毫升 -1 分、1-2 毫升 +1 分;杂质(水、酒精、乙酸乙酯以外的液体)超过总量 2% -1 分、少于 1% +1 分。'
    source: '据 zh.csv:57-58(selling_notes_name, selling_1)'
  - type: 'learn'
    text: '分数分五级:6 分及以上大师年份、5 分珍藏级、3-4 分量产酒、2 分自酿酒、1 分桶装酒。'
    source: '据 zh.csv:59(selling_2)'
  - type: 'learn'
    text: '勾兑酒有两个能用标签打印机修改的标签:葡萄酒品质、酿造方式(纯酿/勾兑)。标注勾兑时售价 -15%,上层区客人不会购买勾兑酒。'
    source: '据 zh.csv:60(selling_3)'
  - type: 'learn'
    text: '后半篇讲识破:品质比实际高 2 级以上任何客人都能识破,高 1 级只有上层区客人、游客和懂化验的客人能识破;标成纯酿但品质如实只有懂化验的客人能识破;实际 4 级以上且标低 1 级没人能识破;交易板的订单会识破任何不实的标签。被识破按实际品质结算,没被识破的假标签会累积欺诈罪名。'
    source: '据 zh.csv:61-64(selling_4..selling_7)'
sources:
  - source: '进阶化学手册'
    detail: '手册的「勾兑酒销售须知」一章收录同一篇正文,共用 selling_* 键;手册价 200,化学家开局自带,没有手册时卡特尔小贩来店会先摆一本。(据 GuideBook.cs:443-447;GuideBook.cs:2304-2322;CartelVendor.cs:113)'
  - source: '调试菜单 / 展示台'
    detail: '独立笔记物品只在调试菜单的葡萄酒工具和展示台出现,正常玩法不流通;读手册即可看到同样的正文。(据 IaDebugKit.cs:93-94;ShowcaseKit.cs:408-421)'
related:
  - 'ia.blended_wine'
  - 'ia.wine_making_notes'
  - 'ia.beer_quality_notes'
  - 'vce.advanced_chem_guide'
notes: '价格 400,DOCUMENT 品类;克隆原版 handnote,独立物品显示时去掉排版标记,正文与手册同名章节共用 selling_* 键。(据 HandNote.cs:15,17-26,36-38;Notes.cs:38-45)'
---
