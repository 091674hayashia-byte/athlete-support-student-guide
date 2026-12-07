# アスリートサポートコース 学生ガイド

東海学園大学 スポーツ健康科学部 アスリートサポートコースの学生向けガイドです。時間割、シラバス、資格の説明を、1枚の静的HTMLとして公開します。

公開URL: https://091674hayashia-byte.github.io/athlete-support-student-guide/

学生がいま使っている Cloudflare 版（`orange-band-0570.091674hayashia.workers.dev`）と同じ内容を、このリポジトリの `main` から配信します。

## 更新の流れ

1. 下の表のファイルを編集する。
2. ビルドする。Node.js があれば、依存パッケージのインストールは不要です。

   ```sh
   npm run build
   ```

3. ソースと、生成された `index.html`・`docs/index.html` を一緒にコミットする。
4. `main` にマージすると、GitHub Pages が公開する。反映まで1分ほどかかることがあります。

`npm run dev` は、データを埋め込む前の `src/page.html` を http://localhost:4173 で開きます。時間割やシラバスは表示されません。確認はビルド後の `index.html` をブラウザで開いてください。

プルリクエストでは GitHub Actions が `npm run build` を実行し、コミット済みの HTML がビルド結果と一致するか確認します。一致しないときは、ビルドし直してからコミットしてください。

## どのファイルを直すか

| ファイル | 内容 |
| --- | --- |
| `src/page.html` | 画面の文章、レイアウト、動き。`__TIMETABLE_DATA__` などの印の位置に、ビルド時にデータが入ります。この印は消さないでください。 |
| `src/timetable.json` | 参考用の秋学期時間割 |
| `src/kyomu_timetable.json` | 教務課データをもとにした時間割マップ |
| `src/seminar_rosters.json` | 秋学期の担当ゼミ。配列の先頭が学籍番号の下3桁 001、次が 002 です。値は担当教員の姓です。 |
| `src/syllabus_summaries.json` | シラバスの概要 |
| `src/syllabus_details.json` | シラバス全文 |
| `src/sports_teachers.json` | 専任教員の一覧 |
| `src/timetable-before-260831.json` | 2026-08-31 より前の時間割の控え。ページには埋め込まれません。 |

`dist/` は以前の Cloudflare Workers 用の出力です。`node_modules/` とともにコミットしません。

## 公開設定

リポジトリの Settings > Pages は、次のままで動作します。変更は不要です。

- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

ビルドは同じHTMLを2か所に書きます。

- `index.html` … いまの設定が配信するファイル
- `docs/index.html` … 同じ内容。Folder を `/docs` に変えても同じページになります

ルートと `docs/` に `.nojekyll` を置いているので、Pages は Jekyll を通さずファイルをそのまま配信します。

## 公開されている情報

このリポジトリは公開です。学生の氏名は入っていません。`src/seminar_rosters.json` は、学籍番号の下3桁ごとに担当教員の姓を並べたものです。ページではその番号から、1年は `S126`、2年は `S125` で始まる学籍番号と、クラス、担当ゼミを表示します。教員の氏名は時間割とシラバスにも含まれます。メールアドレスや電話番号はありません。
