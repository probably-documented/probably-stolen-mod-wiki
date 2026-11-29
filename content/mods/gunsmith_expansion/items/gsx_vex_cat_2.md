---
item_id: 'gsx_vex_cat_2'
mod: 'gunsmith_expansion'
usage:
  - type: 'showcase'
    text: '摆进展示柜，展示柜预测按 II 级加一行她的黑市买家，起点 40%；每漏掉一天，下一次的概率乘 (2+漏来天数)/2，封顶 100%，再乘行情修正。'
    source: '据 VexCatShowcasePatch.cs:25-45、Progression.cs:41、Progression.cs:361-366、VexCats.cs:299-318'
  - type: 'order'
    text: '账本里算你持有它时，第 II 级也算有黑市资格：声望不够这一级那条线，她的 II 级货照样挂上板子。'
    source: '据 Progression.cs:65-76、Progression.cs:202-209、Progression.cs:280-287、VexCats.cs:27-39'
  - type: 'sell'
    text: 'II 级买家无证收枪时结算是 125%（四舍五入），订单面板上单列一行 +25 %。'
    source: '据 ShadyPremiumPatch.cs:14-27、GunOrderRowsPatch.cs:49-58'
  - type: 'limit'
    text: 'II 级许可证到手后这一行不再出现；发猫时若已持证，她只把猫记成已发，猫不会进店。'
    source: '据 Progression.cs:342-349、VexCats.cs:113-126'
  - type: 'limit'
    text: '声望掉到 20 以下，快递员上门收回并销毁；注意寄来的线比收回线高（见来源），别把 20 当成领猫线。'
    source: '据 VexCats.cs:9、VexCats.cs:113、VexCats.cs:202-297'
sources:
  - source: '维克丝寄放'
    detail: '要合同 II（500 信用点）加 40 点黑市声望才寄来，且手上不能有 II 级武器许可证；收回线是 REVOKE_BELOW 的 20，与发放线差一级。猫丢了下次开门补发。（据 Progression.cs:9-11、Progression.cs:184-200、VexCats.cs:9、VexCats.cs:103-148）'
related:
  - 'gsx_vex_cat_1'
  - 'gsx_vex_cat_3'
  - 'gsx_vex_card'
  - 'gsx_commission_slip'
notes: '价格 0、占 2×2；无品类，IMPORTANT 标记在生成时关掉（据 VexCats.cs:75-84）。只在展示柜里生效，且当天得有至少一级走黑市渠道（据 VexCats.cs:299-318、Progression.cs:368-383）。'
---
