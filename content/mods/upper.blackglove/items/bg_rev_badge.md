---
item_id: 'bg_rev_badge'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '摆进展示柜后，展示柜每次抽顾客时有 30% 概率额外引来一位革命军买家（revolutionaryBuyer），顾客群体面板也会显示这条 30% 的提示.'
    source: '据 BadgeAttract.cs:7-18; ShowcaseBadgePatch.cs:12-21; ClienteleBadgePatch.cs:22-47'
  - type: 'sell'
    text: '价格 800、MISC 类，可以当普通杂项卖掉，不必留在展示柜里.'
    source: '据 OdinOps.cs:58-68'
  - type: 'story'
    text: '完成革命军三单后，奥丁再上门只道别，临走把徽章放到外柜台（没位置则塞进背包），并给革命军声望 +20.'
    source: '据 Odin.cs:124-136、255-292'
sources:
  - source: '奥丁的告别'
    detail: '革命军第 1-3 单全部完成后（OdinStage >= 3），奥丁下次上门只走告别对话，结束动作里生成徽章.(据 Odin.cs:124-136、255-292)'
  - source: '数据'
    detail: '价格 800、占 1×2 格、MISC 类；常规流程里只有奥丁支线会产出.(据 OdinOps.cs:58-68)'
related:
  - 'bg_rare_hat'
  - 'bg_cloth_fruit'
  - 'bg_golden_idol'
notes: '价格 800、占 1×2 格；招客判定看的是展示柜里有没有这件物品，和店里的其它存储位无关；30% 是追加一位买家，不会顶掉原本抽到的顾客。'
---
