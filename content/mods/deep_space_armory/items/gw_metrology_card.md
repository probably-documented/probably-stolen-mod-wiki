---
item_id: 'gw_metrology_card'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '先把它从柜台收进自己的物品（启用条件要求物品已被拥有），再放进物品格启用，会打开一张便签：标题「计量官的号码」、正文「铁血工造 · 计量官 / 7714」、署名「计量官」。'
    source: '据 MetrologyCard.cs:26-51、Localization/zh.csv:1268-1270'
  - type: 'story'
    text: '第 5 天起她会被排进铁血上门队列，第一次到访的对白结尾同时把号码 7714 写进电话簿并给出这张便签；一个存档只给一次，便签会在店里找个位置放下，找不到空位就销毁并记一条警告。'
    source: '据 MetrologyPhone.cs:550-574、Suppliers.cs:1863-1878、MetrologyCard.cs:55-74'
  - type: 'story'
    text: '号码解锁后能在电话里向她订补给、医疗用品或盲盒，订货当天记下交付日，第二天她自己把货送到柜台；盲盒一单只给一件，从黑白小箱或大箱、革命军箱、治安箱里随机。'
    source: '据 MetrologyPhone.cs:391-451、MetrologyPhone.cs:473-487、MetrologyPhone.cs:361-364'
  - type: 'limit'
    text: '价格 0、类型 DOCUMENT，带 IMPORTANT_TAG；出售不生钱，也不参与任何制造或加工配方，拿号之后便签仍留在手里。'
    source: '据 MetrologyCard.cs:22-26'
sources:
  - source: '计量官首次上门'
    detail: '第 5 天起，若还没拿过号码，计量官会被加进铁血上门队列一次；对白结算时 MetrologyPhone.GiveNumber() 与 MetrologyCard.Give() 一起执行，后者用 Delivery.PlaceSpot 落位。（据 MetrologyPhone.cs:550-574、Suppliers.cs:1863-1878、MetrologyCard.cs:55-74）'
related:
  - 'gw_crate_black_small'
  - 'gw_crate_black_large'
  - 'gw_crate_rev'
  - 'gw_crate_sec'
notes: '价格 0；DOCUMENT，带 IMPORTANT_TAG 与四个 HANDNOTE_* 标签（标题、正文、署名、字体）。数据里没有记录占地，图标沿用原版 Items/items_misc 的 handnote（据 MetrologyCard.cs:17-42）。'
---
