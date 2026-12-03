# Google Search for Activepieces

<img src="https://raw.githubusercontent.com/AceDataCloud/GoogleSearchDify/3913b3526fead4bff285dfaf11a800f610dce53d/_assets/icon.png" alt="Google Search" width="72">

[English](README.md)

通过 Ace Data Cloud 的 Google Search API 获取网页、图片、新闻、地图、地点和视频搜索结果。可按国家、语言、时间范围和分页缩小搜索范围。 [API 文档](https://platform.acedata.cloud/documents/serp-google)

## 安装

在自托管 Activepieces 0.94.0 或更新版本中，打开 **Platform Admin → Catalogue → Pieces → Install Piece**。运行 `npm ci`、`npm test` 和 `npm pack` 生成安装包，通过 **Upload Archive** 上传。npm 包发布后，可通过 **NPM Registry** 输入 `@acedatacloud/piece-google-search` 和版本 `0.1.1` 安装。

## 连接应用

在 **General Application（通用应用）** 卡片复制 **API KEY**，或通过 **Manage Keys → Create** 创建单独的密钥。如果启用了 **Allowed APIs**，请允许 `/serp/google`。将密钥填入 Activepieces 连接，无需添加 Bearer 前缀。运行前核对余额和当前 API 价格。 [应用](https://platform.acedata.cloud/console/applications?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen) · [API 价格](https://platform.acedata.cloud/models?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen)

## 运行示例

导入[示例流程](examples/google-search-quickstart.json)，在 **Search Google** 选择连接，填入关键词后运行一次。该步骤直接返回结构化数据，例如网页结果位于 `organic`。

此集成由 Ace Data Cloud 独立维护。
