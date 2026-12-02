---
item_id: 'gsx_vex_card'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '在格子里激活就打开名片大图：借用原版的卡片面板、换成维克丝的名片贴图，并把模板上的文字全部隐藏，点卡片或任意按钮关闭。'
    source: '据 VexPhone.cs:349-365、VexCardView.cs:20-48、VexCardView.cs:68-155'
  - type: 'story'
    text: '第一次见维克丝时她随对话递过来：普通开局第 3 天起她会上门，地下枪匠开局当天就来；讲到第 14 句结束时名片进前柜台。'
    source: '据 VexIntro.cs:48-65、VexIntro.cs:82-94；zh.csv:125'
  - type: 'order'
    text: '漏掉那次见面也能补：第一次打开夜间军械库、她发现还没给过名片时，直接把名片放进后柜台。整局只发一次。'
    source: '据 NightShop.cs:763-767、VexPhone.cs:109-136'
  - type: 'use'
    text: '拿到后手机里 8390 这个联系人的状态从 1 推到 4；拨通可花 25／50／90 叫对应等级的买家，或叫快递员次日送材料，每用一次占线 4 天。'
    source: '据 VexPhone.cs:9、VexPhone.cs:19-25、VexPhone.cs:101-106、VexPhone.cs:152-236、VexPhone.cs:273-304'
sources:
  - source: '维克丝的初见'
    detail: '普通开局第 3 天起她上门兜售合同，地下枪匠开局在第一天就到；对话走完递名片。（据 VexIntro.cs:48-65、VexIntro.cs:86-91；zh.csv:125）'
  - source: '军械库补发'
    detail: '还没拿过名片时，打开夜间军械库的状态面板会直接补一张到后柜台。（据 NightShop.cs:763-767）'
related:
  - 'gsx_vex_cat_1'
  - 'gsx_vex_cat_3'
  - 'gsx_commission_slip'
  - 'gsx_gunsmith_guide'
notes: '价格 0、占 2×1；DOCUMENT，可激活（据 VexPhone.cs:353-363）。卡片大图是 gsx_vex_card_view，缺这张图时只打警告、不弹窗（据 VexCardView.cs:88-95）。'
---
