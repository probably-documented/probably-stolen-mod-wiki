---
item_id: 'gsx_vex_cat_3'
mod: 'gunsmith_expansion'
usage:
  - type: 'showcase'
    text: '摆进展示柜才有用：预测里加一行 III 级黑市买家，基础 35%，是三级里最低的起点；漏来一天就按 (2+漏来天数)/2 往上乘，封顶 100%，再乘当天行情。'
    source: '据 VexCatShowcasePatch.cs:25-45、Progression.cs:41、Progression.cs:361-366、VexCats.cs:299-318'
  - type: 'order'
    text: '她的账本里算你持有时，第 III 级的黑市资格也算齐了：声望差这一级那条线时，III 级货依然上板。'
    source: '据 Progression.cs:65-76、Progression.cs:202-209、Progression.cs:280-287、VexCats.cs:27-39'
  - type: 'sell'
    text: 'III 级黑市买家对应 III 级枪，成交按 125% 结算（四舍五入），面板显示 +25 %。'
    source: '据 ShadyPremiumPatch.cs:14-27、GunOrderRowsPatch.cs:49-58、Progression.cs:255-278'
  - type: 'limit'
    text: 'III 级许可证一到手，这条黑市渠道连同猫一起作废：预测行不再生成，发猫时也只会记成已发。'
    source: '据 Progression.cs:342-349、VexCats.cs:113-126'
  - type: 'limit'
    text: '声望跌破 40 就收回，三级里最严：I 级线是 0、II 级线是 20，只有它要求 40 以上才留得住。'
    source: '据 VexCats.cs:9、VexCats.cs:202-297'
sources:
  - source: '维克丝寄放'
    detail: '合同 III（800 信用点）加 60 点黑市声望、且没有 III 级武器许可证才寄来；收回线是 40，发放线 60、收回线 40，中间这段声望掉下去时猫还在，但线一到就派快递员。（据 Progression.cs:9-11、Progression.cs:184-200、VexCats.cs:9、VexCats.cs:103-148）'
related:
  - 'gsx_vex_cat_1'
  - 'gsx_vex_cat_2'
  - 'gsx_vex_card'
  - 'gsx_commission_slip'
notes: '价格 0、占 2×2；无品类，IMPORTANT 标记生成时被关掉（据 VexCats.cs:75-84）。只在展示柜里生效，且当天至少有一级走黑市渠道（据 VexCats.cs:299-318、Progression.cs:368-383）。'
---
