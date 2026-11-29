---
item_id: 'ms_item_032'
mod: 'baishe.metalslug'
usage:
  - type: 'process'
    text: '军需箱的钥匙上游: 给密码解序器通电, 把勋章插进芯片槽, 它带 100 点进度源, 解完产出黄宝石(ms_item_019); 黄宝石接着去开 S.V.W 蛞蝓载具箱'
    source: '据 MsCards.cs:11-21,48;BaiSheMetalSlug.Manual.pages.json:820'
  - type: 'sell'
    text: '托勒密收 CONTRABAND, 预算 6000, 是少数会为它开价的来客; 火星人(射线枪)的 ALL_TYPE 也收, 但开场白写明出价不高'
    source: '据 MsTradePolicy.cs:160-181,336-347'
  - type: 'showcase'
    text: '900 的违禁品一件就过 145 线: 摆进展示柜能把普通来客定向成托勒密士兵或托勒密(60% 概率); 托勒密士兵还要黑市声望 20 以上才进池'
    source: '据 MsVisits.cs:584-626,649-682;MsVisitPolicy.cs:25-35'
  - type: 'limit'
    text: '带 CONTRABAND, 违禁等级 2; 任何商人的出售货单里都没有勋章, 只能靠自己找, 同名低价的 ms_medal 也不是这件'
    source: '据 MsContraband.cs:47-56;MsTradePolicy.cs:342-347;MsItemCatalog.cs:15,30'
sources:
  - source: '原版军械掉落表'
    detail: '以 0.8 权重登记进 makeshiftWeaponTable, 手册页也写勋章在军械类随机战利品里找 (据 MsSupply.cs:50-70,165-183,194-209;BaiSheMetalSlug.Manual.pages.json:820)'
related:
  - 'ms_item_033'
  - 'ms_item_019'
  - 'ms_medal'
  - 'ms_item_102'
notes: '价格 900, 占 2×2; 只带 CONTRABAND 与 MS 类型; 解序器目标 id 写在 DESEQUENCER_TARGET_ID_TAG 里, 读档后由 onLoaded 重新补写 (据 MsCards.cs:15-21,50-54)。'
---
