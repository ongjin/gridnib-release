<h1 align="center"><img src="media/gridnib.png" alt="" width="40" align="center"> GridNib<br>Free SQL Editor</h1>

<p align="center">
  <strong>Writing an UPDATE just to fix one cell?</strong><br>
  Edit it right in your query results. Review the old and new values side by side before you commit.
</p>

<p align="center">
  26 SQL connection profiles including PostgreSQL, MySQL and Oracle<br>
  <strong>Unlimited saved connections · No signup, payment or time limit</strong>
</p>

<p align="center">
  <strong><a href="https://github.com/ongjin/gridnib-release/releases/latest">Free Windows x64 download</a></strong> ·
  <a href="https://grid-nib.zerry.co.kr/assets/demo-en.mp4?v=0.15.0">▶ 22-second demo</a><br>
  <a href="https://grid-nib.zerry.co.kr/?lang=en">Website</a> ·
  <a href="README.md">한국어</a>
</p>

[![Querying releases and editing a note in the result grid. Click to watch the 22-second demo.](media/demo-en.jpg)](https://grid-nib.zerry.co.kr/assets/demo-en.mp4?v=0.15.0)

## Try one edit before connecting your own database

Install the file ending in `Windows-x64-Setup.exe` from the [latest release](https://github.com/ongjin/gridnib-release/releases/latest) and choose **Open sample**. The built-in SQLite database disappears when you disconnect.

1. In the `releases` table, double-click the `note` cell in the row with `id` 3. Type `Stability release` and press Enter.
2. Select **Review changes**. Check that only the `note` in row 3 changed. Choose **Preview SQL** to verify the UPDATE statement and its parameters.
3. Choose **Apply to transaction → Rollback**. Watch the cell return to `NULL`.

![Reviewing the note for row 3 in releases before changing NULL to Stability release](media/shot-review-en.png)

**[▶ Watch the same edit through review and commit](https://grid-nib.zerry.co.kr/assets/demo-en.mp4?v=0.15.0#t=14.280)**

## What you can do for free on your own database

Free includes commercial use. Under **Saved connections → Import connections**, import basic PostgreSQL, MySQL and MariaDB endpoints from DataGrip `dataSources.xml` or DBeaver `data-sources.json`. Passwords stay behind. Configure TLS and tunnels separately. [Compare tools](https://grid-nib.zerry.co.kr/?lang=en#compare)

**Run SQL, edit cells, commit and roll back** on PostgreSQL, MySQL, MariaDB, Oracle, SQL Server and more. Free includes direct edits in tables and editable query results.

- **Find the customer behind an order.** Right-click the `customer_id` foreign key in `orders` and choose **Open referenced row**. The customer opens in a new tab. Your order filters and pending edits stay in place.
- **Catch a conflicting edit.** If someone changes the row after you load it, GridNib stops the update and shows you which columns changed.
- **Double-check writes in production.** Turn on confirmation prompts for writes on production connections and for `UPDATE` or `DELETE` statements without a `WHERE` clause.
- **Share a slow query's results.** Export the full result set to CSV, JSON or SQL INSERT statements without running the query again.

![Selecting orders in the schema diagram highlights its links to customers, order_items and payments.](media/shot-erd-en.png)

**[Download GridNib for free](https://github.com/ongjin/gridnib-release/releases/latest)** and choose **New connection** to open your own database. Free includes SSH and AWS SSM tunnels.

Use the **JDBC** tab for TiDB, YugabyteDB, SingleStore, Firebird, CUBRID, Vertica, Exasol, Informix and Ignite. **Custom JDBC** uses a driver you supply. Cell editing depends on the table’s keys and your permissions. In Ignite, **Apply one row now** cannot be rolled back. [Guide to editing cells](https://grid-nib.zerry.co.kr/edit-cells.html?lang=en)

## Free and Pro

| Plan | US | South Korea | Usage |
| --- | --- | --- | --- |
| **Free** | **$0** | **₩0** | **No registration or time limit** |
| Pro Annual | $49 per year | ₩59,900 per year | One device |
| Pro Lifetime | $99 once | ₩129,000 once | Two devices, one in use at a time |

Pro adds eight NoSQL engines, including Redis, MongoDB and Elasticsearch, plus the tools below.

### Trace a stale order status with Pro

A payment went through, but the app still shows the order as pending. In the **Repeatable lookups** demo, enter `A-1024` once. The SQL order and Elasticsearch document both say `paid`. Only the Redis cache still says `pending`.

**[▶ Pro tools in 27 seconds](https://grid-nib.zerry.co.kr/assets/tools-en.mp4?v=0.15.0)** · [0:00 Compare environments](https://grid-nib.zerry.co.kr/assets/tools-en.mp4?v=0.15.0#t=0) · [0:11 Repeatable lookups](https://grid-nib.zerry.co.kr/assets/tools-en.mp4?v=0.15.0#t=11.484) · [0:21 Change history](https://grid-nib.zerry.co.kr/assets/tools-en.mp4?v=0.15.0#t=20.539)

<a href="https://grid-nib.zerry.co.kr/assets/tools-en.mp4?v=0.15.0"><img src="media/tools-en.jpg" width="560" alt="Comparing free shipping thresholds in staging and production. Click to watch the Pro tools demo."></a>

- **Compare schemas** · Check columns, primary keys, foreign keys and indexes across open SQL connections.
- **Environment comparison and change history** · Find the free shipping rule that differs between staging and production. After editing it, check the before and after values in your local history.
- **PostgreSQL query plans** · Save a baseline before adding an index, then [compare the plans for the same order lookup](media/shot-plan-en.png).
- **[Local MCP](https://grid-nib.zerry.co.kr/mcp.html?lang=en)** · AI access is blocked by default. If you upgrade from 0.13.0 or earlier, choose the connections each client may read under **Settings → AI connection (MCP) → Allowed for this grant**. Ask it to compare data across databases, then review and run the SQL it suggests.

<details>
<summary>Pro trial, purchase and activation</summary>

[Pro Annual](https://grid-nib.zerry.co.kr/?lang=en#pricing) starts with a **14-day free trial** and requires a payment method. It renews yearly unless you cancel. Cancel before the trial ends to avoid the first charge. Lifetime is a one-time purchase without a trial. Paddle Checkout shows the final price in your currency, including applicable taxes.

Enter the registration code and purchase email under **Settings → License**. Pro activation on Windows requires TPM 2.0. [Manage your subscription](https://grid-nib.zerry.co.kr/license.html?lang=en#manage) to change your payment method or cancel.

</details>

## Installation and support

Drivers are included for 31 of the 34 profiles. For Db2 and Informix, choose **Install driver** and review the IBM terms. For Vertica, use **Install from file** with the vendor JAR.

**Windows integrated authentication** for SQL Server and LocalDB requires `mssql-jdbc_auth-13.6.3.x64.dll` from Microsoft JDBC Driver 13.6.3 in `%APPDATA%\dev.ongjin.gridnib\drivers`. SQL Server logins with a username and password do not require this DLL.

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
