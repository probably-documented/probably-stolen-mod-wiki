---
item_id: 'gw_dreamer_note'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '已拥有时双击激活会打开手记面板：标题写「给店主」，正文写着号码 67123 和让对方别挑半夜打的嘱咐，署名「梦想家」，字体编号 1；未拥有时不能激活。'
    source: '据 DreamerPhone.cs:47-80、Localization/zh.csv:1485-1488、Localization/zh.csv:1533'
  - type: 'order'
    text: '纸条到手时同时把号码 67123 登记进电话簿（客户端逻辑 id 为 GwDreamer，冷却时长 2）；拨通后选「订一批含坍塌液的水（100）」：现金不足 100 会被拒绝，够 100 就当场扣款并把送达日设为次日，次日开门送来 4 瓶 750 毫升、含坍塌液 15% 到 20% 的瓶装水；处在冷却中只能挂断。'
    source: '据 DreamerPhone.cs:83-104、DreamerPhone.cs:118-175、DreamerPhone.cs:220-264、Localization/zh.csv:1495-1497'
  - type: 'limit'
    text: '价格 0、占 2×2，类型 DOCUMENT，带 IMPORTANT_TAG；没有制造或加工配方，也没有饮食或使用消耗逻辑。'
    source: '据 DreamerPhone.cs:47-57'
sources:
  - source: '梦想家首次到店'
    detail: '梦想家在自然到访池里基础概率 5，且 dayCounter > 6 后才参与抽取；dayCounter 到 6 时若还没见过她会被强制排入一次。首次见面结束对话时回调执行 GiveNoteAndNumber：把纸条尝试放进后仓、失败再放前台，写 gw_dreamer_phone_given 标记并登记电话号码 67123，同一回调还会给坍塌手册（据 NaturalVisits.cs:65、NaturalVisits.cs:70-119、Suppliers.cs:2995-3002、Suppliers.cs:496-527、DreamerPhone.cs:83-104）。'
related:
  - 'gw_collapse_seed_crystal'
  - 'gw_collapse_compressor'
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_pure'
notes: '价格 0、占 2×2；DOCUMENT，带 IMPORTANT_TAG。手记正文存放在 zh.csv 的 gw.dreamer.note.body，源码把其中的竖线 | 替换成换行；拨打号码的能力来自 GiveNoteAndNumber 写入的电话簿条目与 PhoneClientDict，不来自纸条本身（据 DreamerPhone.cs:47-80、DreamerPhone.cs:83-104、Localization/zh.csv:1485-1488、Localization/zh.csv:1533）。'
---
