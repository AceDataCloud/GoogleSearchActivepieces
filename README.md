# Google Search for Activepieces

<img src="https://raw.githubusercontent.com/AceDataCloud/GoogleSearchDify/3913b3526fead4bff285dfaf11a800f610dce53d/_assets/icon.png" alt="Google Search" width="72">

[简体中文](README.zh-CN.md)

Get structured web, image, news, map, place and video search results from the Google Search API through Ace Data Cloud. Use location, language, date range and pagination to narrow a query. [API documentation](https://platform.acedata.cloud/documents/serp-google)

## Install

In a self-hosted Activepieces 0.94.0 or later instance, open **Platform Admin → Catalogue → Pieces → Install Piece**. Use **Upload Archive** with a local package built from this repository. Run `npm ci`, `npm test` and `npm pack` to produce the archive. Once the package is published, select **NPM Registry** and enter `@acedatacloud/piece-google-search` and version `0.1.1`.

## Connect your application

Copy **API KEY** from the **General Application** card or create a dedicated key under **Manage Keys → Create**. If your key uses **Allowed APIs**, allow `/serp/google`. Enter the token in the Activepieces connection without a Bearer prefix. Check your application balance and current API pricing before running the flow. [Applications](https://platform.acedata.cloud/console/applications?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen) · [API pricing](https://platform.acedata.cloud/models?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen)

## Run the quickstart

Import [the example flow](examples/google-search-quickstart.json) and select your connection on **Search Google**. Set a query and run it once. The action returns structured search results directly, including fields such as `organic` for web search.

Ace Data Cloud independently maintains this integration.
