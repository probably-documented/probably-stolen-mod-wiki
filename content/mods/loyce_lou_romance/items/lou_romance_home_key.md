---
item_id: 'lou_romance_home_key'
mod: 'loyce_lou_romance'
usage:
  - type: 'use'
    text: '婚礼之后, 打烊后的地点列表里多出「卢的家」; 想去的时候身上必须带着这张钥匙卡, 背包、打烊后的左右口袋任一处都算, 没带时入口会写「你需要卢的钥匙卡」.'
    source: '据 LouRomance/RomanceHome.cs:107-160,205-230; Localization/zh.csv:877-878'
  - type: 'story'
    text: 'R09 婚礼誓言说完后, 她又拿出那个熟悉的小盒子当新婚礼物; 盒里不是炸弹, 是住处的钥匙卡. 她说以后你想来随时都可以, 这也就是「卢的家」的解锁条件.'
    source: '据 LouRomance/RomanceDialogue.cs:898-907; Localization/zh.csv:446-454'
  - type: 'limit'
    text: '面板「补领钥匙卡」可以再补一张到前台, 同样不影响剧情进度; 去家里时只看身上有没有这枚 id 的卡, 钥匙卡本身不会被消耗.'
    source: '据 LouRomance/RomanceItems.cs:279-338; LouRomance/RomanceHome.cs:214-230; LouRomance/RomanceUi.cs:340-347'
sources:
  - source: 'R09 婚礼确认'
    detail: '婚礼流程收尾把 weddingCommitted 置真之后, 第 9 章叙事行 lr_r09_narr_key 对应的奖励入账并发到前台; 婚礼没确认就不会有这张卡.(据 LouRomance/RomanceItems.cs:185-188,394; LouRomance/Scheduler.cs:133-154; LouRomance/RomanceFlow.cs:340-370)'
  - source: '面板补领'
    detail: '补领名单三件之一, 每次补发落到前台并累加 reissueKey; 柜台忙或正在对话时提示稍后再来.(据 LouRomance/RomanceItems.cs:279-338,340-364; Localization/zh.csv:1422-1431)'
related:
  - 'lou_romance_rings'
  - 'lou_romance_flowers'
  - 'lou_romance_orders_copy'
notes: '价格 0; 占 2×2 格; 图标由 mod 内嵌的 lou_keycard.png 生成, 缩放时取整数倍以免卡片边缘糊掉. 属纪念品类型, 不是普通的 ACCESS_CARD, 也不会被当废品或赃物.(据 LouRomance/RomanceItems.cs:78-94,113-123,518-528,579-582)'
---
