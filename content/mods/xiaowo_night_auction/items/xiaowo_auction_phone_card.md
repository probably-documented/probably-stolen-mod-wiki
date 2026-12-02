---
item_id: 'xiaowo_auction_phone_card'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '在店铺里双击名片(槽位激活)打开纸页,点「拨打 4367」直接打开电话界面并自动拨号;店铺没就绪时打开动作会被跳过'
    source: '据 AuctionPhoneCardActivatePatch.cs:5-16;AuctionPhone.cs:549-576'
  - type: 'order'
    text: '通话里选「预约收货商人」,再从医疗 / 奢侈品 / 违禁品 / 工程里挑一类,确认后该采购员次日到店;一次只能挂一笔预约,再约间隔默认 3 天,该类别升到核心伙伴后缩到 2 天'
    source: '据 AuctionPhone.cs:275-292,324-353,393-465;AuctionPhoneRules.cs:5-31;AuctionMerchantRules.cs:53-60'
  - type: 'limit'
    text: '名片本身不算四类货物,也没有价格:赠礼检查明确把它排除,不能拿去换关系;四类采购员的收购标签都不匹配它,它也不进货池和藏品收集册'
    source: '据 AuctionMerchantRelations.cs:155-170;AuctionMerchants.cs:196-205;AuctionCatalog.cs:181-205,250-271;AuctionCollection.cs:26-36'
  - type: 'story'
    text: '拿到卡的同时会在电话簿里写入号码 4367 的联系人「夜间拍卖行」,显示名走本地化补丁;同一条线里还有采购委托、拍卖行顾问、藏品收集册与商人档案四个入口'
    source: '据 AuctionPhone.cs:222-260,303-322;AuctionPhoneNamePatch.cs:5-15;AuctionPhoneNativeNamePatch.cs:5-17;AuctionPhoneDialoguePatch.cs:5-17'
sources:
  - source: '第 8 天采购员上门'
    detail: '第 8 天起电话功能启用,没有名片时会有一位采购员当介绍人上门,对话一开始就把卡交给你;第 9 天起每次回到店铺还会补投一次,背包放不下就记为待发放,下次再试,不会丢(据 AuctionPhoneRules.cs:5-12;AuctionPhone.cs:88-93,171-213,393-411,531-542)'
related:
  - 'xiaowo_auction_organ_case'
  - 'xiaowo_auction_pocket_watch'
  - 'xiaowo_auction_outlaw_suppressor'
  - 'xiaowo_auction_precision_gears'
  - 'xiaowo_auction_container'
notes: '价格字段为空(数据里 price 为 null),占 2×1 格;沿用原版 card_pharma 名片模板,没有品类标签;号码 4367 被写死,若已被其他联系人占用会直接抛错(据 AuctionPhone.cs:10-16,127-139,249-252)。'
---
