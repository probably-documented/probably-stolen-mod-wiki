# 自检清单与命令

写完先自检, 不合格自己修, 修完再交.

## 命令

```bash
node tools/workflow.js verify --repo {{SITE_ROOT}} --mod {{MOD_ID}} --batch {{BATCH_FILE}}
```

这是批级检查, 只查这一批, 不跑构建和测试. 它会检查:

- 输出文件存在;
- 文件名与 `item_id` 一致;
- 六键齐全;
- `usage` 和 `sources` 每条都有必填字段;
- `related` 引用的 id 在数据里;
- 正文没有图片.

## 人工检查

- 每件物品都写了, 没有漏.
- 数值能回源码; 推不出的写了"待补充".
- `related` 不是同一件物品的重复.
- 没有绝对路径, 没有 emoji, 没有群号.

## 交回

只返回 base 里约定的那一行. 不要把正文或命令输出贴回来.
