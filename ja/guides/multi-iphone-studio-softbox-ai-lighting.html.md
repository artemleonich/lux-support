# 複数の画面で作るスタジオ

<https://artemleonich.github.io/lux-support/ja/guides/multi-iphone-studio-softbox-ai-lighting.html>

オフラインの照明コーチで配置を決め、複数のiPhoneやiPadの光を1台から操作します。

1. カメラの位置から写真を撮るか、質問に答えます。使える画面の数を指定します。
2. 番号付きの図に合わせて配置します。各端末のスタジオからリモコンを開き、ローカルネットワークを許可して照明側を選びます。
3. 操作する端末でコントローラーを選び、各照明の6桁のコードを入力します。スタジオは開いたままにします。操作対象は光だけです。

[番号付きの画面3台を上から見た配置図](https://artemleonich.github.io/lux-support/assets/ja-coach.webp) · プレビュー · Lux 3.5.0 (29) · シミュレータ · iPhone 17 Pro Max · iOS 27.2 · ja · 配置例

## カメラの位置から配置図を読む

上から見た図で各画面の番号を確認します。主光源から始め、影がやわらぐまで2台目を明るくします。Duoの画面は配置の一例です。一般的な端末2台でも使えます。

### 写真のスライダーはどう使いますか？

プレビュー · Lux 3.5.0 (29)

写真から光の状態を推定できた場合は、スライダーを「現在」から「おすすめ」に動かし、光源のマークを確認します。枠が2つある場合は、実線の枠に向かって移動してください。配置図は目安です。カメラで仕上がりを確認しましょう。

[内側の画面に表示された照明の配置例](https://artemleonich.github.io/lux-support/assets/ja-duo.webp) · プレビュー · Lux 3.5.0 (29) · シミュレータ · iPhone Duo · iOS 27.2 · ja · 配置例

## よくある質問

### 写真なしでも配置図を作れますか？

はい。質問に答え、画面の台数を入力します。写真の解析は端末内で行います。Qwen3.5-2Bによる追加解析には8 GB以上のRAMと十分な空きメモリが必要です。

### リモコンにライトが表示されないときは？

両方の端末でLuxを開いたままにし、ローカルネットワークを許可します。役割を確認し、ライト側の6桁のコードを入力します。リモコンで操作できるのは光だけです。録画は撮影端末で開始します。

[Lux](https://artemleonich.github.io/lux-support/ja/) · [サポート](https://artemleonich.github.io/lux-support/ja/support.html) · [プライバシー](https://artemleonich.github.io/lux-support/ja/privacy.html) · [App Store](https://apps.apple.com/app/id6759823028)
