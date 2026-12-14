<h1 align="center"><img src="media/gridnib.png" alt="" width="40" align="center"> GridNib</h1>

<p align="center">
  <strong>Edit query results in a grid and review each change before you commit.</strong><br>
  A desktop database editor for 25 SQL and NoSQL engines
</p>

<p align="center">
  <strong><a href="https://github.com/ongjin/gridnib-release/releases/latest">Download for Windows x64</a></strong> ·
  <a href="https://grid-nib.zerry.co.kr/assets/demo-en.mp4">▶ 21-second demo</a> ·
  <a href="https://grid-nib.zerry.co.kr/?lang=en#pricing">Try Pro free</a> ·
  <a href="https://grid-nib.zerry.co.kr/?lang=en">Website</a> ·
  <a href="README.md">한국어</a>
</p>

[![Querying releases and editing a note in the result grid. Click to watch the 21-second demo.](media/demo-en.jpg)](https://grid-nib.zerry.co.kr/assets/demo-en.mp4)

## Make your first edit in the sample database

Choose **Open sample** to start with the built-in SQLite database. You can try the full editing workflow without an account or a database connection of your own.

1. In the `releases` table, double-click the `note` cell in the row with `id` 3. Type `Stability release` and press Enter.
2. Choose **Review changes** to see the row, the original value and your edit.
3. Select **Apply to transaction**, then commit or roll back. The sample data disappears when you close the connection.

![Reviewing the note for row 3 in releases before changing NULL to Stability release](media/shot-review-en.png)

## Use Free with your own SQL databases

- **Connect** · Save unlimited SQL connections, including PostgreSQL, MySQL, MariaDB and Oracle. GridNib closes SSH and AWS SSM tunnels when you disconnect.
- **Query** · Complete table and column names as you type, [follow foreign keys in a diagram](media/shot-erd-en.png) and inspect query plans for index usage.
- **Edit** · Change cells in tables and editable query results. Pending edits stay in their tabs as you switch between them.
- **Export** · Save results as CSV, JSON or SQL INSERT statements without rerunning the query.

## Trace an order across databases with GridNib Pro

A payment went through, but the app still shows the order as pending. In the **Repeatable lookups** demo, enter `A-1024` once. The SQL order and Elasticsearch document both say `paid`. Only the Redis cache still says `pending`.

**[▶ Pro tools in 28 seconds](https://grid-nib.zerry.co.kr/assets/tools-en.mp4)** · [0:00 Compare environments](https://grid-nib.zerry.co.kr/assets/tools-en.mp4#t=0) · [0:12 Repeatable lookups](https://grid-nib.zerry.co.kr/assets/tools-en.mp4#t=12) · [0:21 Change history](https://grid-nib.zerry.co.kr/assets/tools-en.mp4#t=21)

[![Comparing free shipping thresholds in staging and production. Click to watch the Pro tools demo.](media/tools-en.jpg)](https://grid-nib.zerry.co.kr/assets/tools-en.mp4)

- **Environment comparison and change history** · Find the free shipping rule that differs between staging and production. After editing it, check the before and after values in your local history.
- **PostgreSQL query plans** · Save a baseline before adding an index, then [compare the plans for the same order lookup](media/shot-plan-en.png).
- **[Local MCP](https://grid-nib.zerry.co.kr/mcp.html?lang=en)** · Choose which connections each AI client can read. Ask it to compare data across databases, then review and run the SQL it suggests.

## [Choose a Pro plan](https://grid-nib.zerry.co.kr/?lang=en#pricing)

| Plan | US | South Korea | Devices |
| --- | --- | --- | --- |
| Annual | $49 per year | ₩59,900 per year | One |
| Lifetime | $99 once | ₩129,000 once | Two, one in use at a time |

Annual starts with a **14-day free trial** and requires a payment method. It renews yearly unless you cancel. Cancel before the trial ends to avoid the first charge. Lifetime is a one-time purchase without a trial. Paddle Checkout shows the final price in your currency, including applicable taxes.

Enter the registration code and purchase email under **Settings → License**. Pro activation on Windows requires TPM 2.0. [Manage your subscription](https://grid-nib.zerry.co.kr/license.html?lang=en#manage) to change your payment method or cancel.

## Installation and support

[Latest installer and SHA-256 checksums](https://github.com/ongjin/gridnib-release/releases/latest) · [Release notes](https://github.com/ongjin/gridnib-release/releases) · [macOS availability](https://grid-nib.zerry.co.kr/?lang=en#download)

<details>
<summary>Read a remote SQLite database over SSH</summary>

The server needs a POSIX shell and Java 21 or later. Download the `GridNib-<version>-SQLite-SSH-worker.tar.gz` archive matching your app from [Releases](https://github.com/ongjin/gridnib-release/releases) and check it against `SHA256SUMS.txt`. Rename the archive to `sqlite-worker.tar.gz`, copy it to the server and run these commands as the SSH user.

```sh
mkdir -p "$HOME/.local/share/gridnib"
tar -xzf sqlite-worker.tar.gz -C "$HOME/.local/share/gridnib"
```

In the SQLite connection form, select the read-only remote file option and enter the SSH host and the absolute path to the database on the server.

</details>

[Feature requests and bugs](https://github.com/ongjin/gridnib-release/issues) · [Purchase and refund support](mailto:me@zerry.co.kr) · [Terms](https://grid-nib.zerry.co.kr/terms.html?lang=en) · [Refund policy](https://grid-nib.zerry.co.kr/refund.html?lang=en) · [Privacy](https://grid-nib.zerry.co.kr/privacy.html?lang=en)
