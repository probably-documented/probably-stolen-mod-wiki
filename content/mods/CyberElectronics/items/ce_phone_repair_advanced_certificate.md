---
item_id: 'ce_phone_repair_advanced_certificate'
mod: 'CyberElectronics'
usage:
  - type: 'learn'
    text: '持有高级证书并且已经验收交付 10 单普通维修后，资质记为高级；高级单会额外要求性能、拍摄像素、容量、续航或外观中的若干项达标，接单时按证书档位抽目标，旧单不会因后续晋升重抽。'
    source: '据 CyberElectronics.decompiled.cs:52705-52730、51979、CyberElectronics.Content.manual-v8.json:2'
  - type: 'showcase'
    text: '放进展示柜后，维修客户按高级证书档位抽取（同时摆着初级证书也只按高级档）；高级档对客户手机开出的属性目标更高，证书拿走或收进仓库后就不再按证书招客。'
    source: '据 CyberElectronics.decompiled.cs:51488-51499、52674-52690、53843-53847'
sources:
  - source: '上层区电子产品商人（协会备案）'
    detail: '游戏内手册写明：完整修好并通过验收交付 10 单普通维修后，可向来店的上层区电子产品商人购买，价格按当次交易。但反编译代码里两本证书都被 RepairOrders.CanSupply 与 BeforePurchase 挡在货架和普通购买之外（提示走协会备案），实际交付入口找不到，待补充。 (据 CyberElectronics.Content.manual-v8.json:2、CyberElectronics.decompiled.cs:21978-21983、22490-22498、52642-52660)'
related:
  - 'ce_phone_repair_certificate'
  - 'ce_repair_kit_t2'
  - 'ce_phone_mainboard_brand'
notes: '数据价 600、占 3×2，类型 DOCUMENT；对应授权档位第 3 档（初级为第 1 档，中级、大师证书只有贴图、没有独立物品）。没有持有高级证书时，完成 10 单也不会自动记高级。 (据 catalog.json:383-392、CyberElectronics.decompiled.cs:53843-53847、52713-52718)'
---
