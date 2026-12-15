const LESSONS_JS = [
  {
    id: 1,
    reviewVideo: { number: "01", title: "出力・型・文字列", url: "video-01.html", duration: "2分15秒" },
    title: "【レクチャー】プログラミングと JavaScript",
    description: "プログラムとは何か",
    content: "<p><strong>プログラミング</strong>とは、コンピュータにやらせたいことを手順として書き下すことです。その手順が<strong>プログラム</strong>です。</p>\n<p>プログラムは上から下へ順番に実行されます。</p>\n<h3>JavaScript とは</h3>\n<p>Web を動かす言語です。ブラウザに入っているので追加インストールなしで動かせます（参考: <a href=\"https://www.w3schools.com/js/\" target=\"_blank\">W3Schools JavaScript</a>）。</p>\n<ul><li>HTML … 内容</li><li>CSS … 見た目</li><li>JavaScript … 動きと計算</li></ul>\n<p>右のエディターに書いて「実行」→ Console に結果が出ます。</p>\n<div class=\"challenge-box\"><strong>問1</strong> // コメントで「はじめてのプログラム」<br><strong>問2</strong> console.log(\"Hello\");</div>",
    starterCode: "// 問1\n\n// 問2\n",
    solution: "// はじめてのプログラム\nconsole.log(\"Hello\");\n",
    explanation: "<p><strong>解説</strong></p><p>コメントは無視されます。console.log が表示の基本です。</p>",
    tests: [
      {
        description: "問1: コメントがある",
        run: function(code) {return /\/\//.test(code);
        }
      },
      {
        description: "問2: Hello を出力",
        run: function(code) {
          var ok = false;
          var o = console.log;
          console.log = function () {
            if (String(arguments[0]).indexOf("Hello") !== -1) ok = true;
          };
          try { new Function(code)(); } catch (e) {}
          console.log = o;
          return ok;
        }
      }
    ],
    hints: ["// はじめてのプログラム", "console.log(\"Hello\");"]
  },
  {
    id: 2,
    title: "【レクチャー】出力（console.log）",
    description: "結果を表示する",
    content: "<p>プログラムが正しく動いているか確認するには、<strong>出力</strong>が必要です。</p>\n<p>ブラウザやこの学習サイトでは <code>console.log()</code> が一番よく使われます（W3Schools: JS Output）。「コンソールに値を書き出す」命令です。</p>\n<h3>基本の使い方</h3>\n<pre>console.log(\"Hello World\");  // 文字列\nconsole.log(3 + 4);            // 計算結果 7\nconsole.log(\"合計\", 10);       // 複数の値を並べて出せる</pre>\n<p>このサイトでは、エディターに書くと <strong>Console</strong> に結果が出ます（入力中も自動更新）。「判定」ボタンはテスト用です。</p>\n<div class=\"bad-example\">\n<strong>よくある間違い</strong>\n<pre>console.log Hello;   // 括弧がない\nconsole.log(Hello);  // 引用符がない → 変数を探しにいく</pre>\n<p>文字列は必ず引用符で囲み、命令のあとに () が必要です。</p>\n</div>\n<h3>なぜ log するのか</h3>\n<ul>\n<li>変数に今何が入っているか確認する</li>\n<li>計算の途中経過を見る</li>\n<li>どこまで正しく動いているか切り分ける（デバッグ）</li>\n</ul>\n<div class=\"challenge-box\"><strong>問1</strong> \"JS\" を log<br><strong>問2</strong> 2+3 の結果を log<br><strong>問3</strong> <code>console.log(\"合計\", 5);</code> を書く</div>",
    starterCode: "// 問1\n\n// 問2\n\n// 問3\n",
    solution: "console.log(\"JS\");\nconsole.log(2 + 3);\nconsole.log(\"合計\", 5);\n",
    explanation: "<p><strong>解説</strong></p><p>Console タブで確認してください。</p>",
    tests: [
      {
        description: "問1: JS",
        run: function(code) {
          var ok = false;
          var o = console.log;
          console.log = function () { if (String(arguments[0]) === "JS") ok = true; };
          try { new Function(code)(); } catch (e) {}
          console.log = o;
          return ok;
        }
      },
      {
        description: "問2: 5",
        run: function(code) {
          var ok = false;
          var o = console.log;
          console.log = function () { if (arguments[0] === 5) ok = true; };
          try { new Function(code)(); } catch (e) {}
          console.log = o;
          return ok;
        }
      },
      {
        description: "問3: 合計 と 5 を一緒に出力",
        run: function(code) {
          var ok = false;
          var o = console.log;
          console.log = function () {
            if (String(arguments[0]) === "合計" && arguments[1] === 5) ok = true;
          };
          try { new Function(code)(); } catch (e) {}
          console.log = o;
          return ok;
        }
      }
    ],
    hints: ["console.log(\"JS\");", "console.log(2 + 3);", "console.log(\"合計\", 5);"]
  },
  {
    id: 3,
    displayNumber: "3-1",
    title: "【レクチャー】変数（Variables）",
    description: "変数の値を console.log で表示しよう",
    content: `
      <div class="challenge-box">
        <strong>問1</strong> すでにある <code>greeting</code> を <code>console.log()</code> で表示する<br>
        <strong>問2</strong> すでにある <code>message</code> を <code>console.log()</code> で表示する<br>
        <strong>問3</strong> <code>name</code> の中に好きな名前を入れて、<code>console.log()</code> で表示する
      </div>

      <section class="js-study-card js-study-card-blue">
        <div class="js-study-kicker">VARIABLES</div>
        <h3>変数とは — データを入れる「箱」</h3>
        <p>変数は、データを入れておく「箱」に名前を付けたものです。今回は変数の宣言はすでに書いてあります。変数名を <code>console.log()</code> に入れて、中の値を表示してみましょう。</p>
        <pre><code>const message = "Hello";
console.log(message);   // Hello</code></pre>
      </section>

      <section class="js-study-card">
        <h3>変数名を書くと、中の値が表示される</h3>
        <pre><code>const greeting = "Hello";
console.log(greeting);  // Hello</code></pre>
        <p><code>console.log(greeting)</code> のように、引用符なしで変数名を書くと、その変数に入っている値が表示されます。</p>
      </section>

      <section class="js-study-card">
        <h3>問3は好きな名前でOK</h3>
        <p><code>name</code> の <code>""</code> の中に、自分の好きな名前を入れてください。</p>
        <pre><code>const name = "Masa";
console.log(name);</code></pre>
        <p>名前は <strong>Masa以外でもOK</strong> です。空欄でなければ合格できます。</p>
      </section>

      <aside class="js-summary">
        <strong>まとめ</strong>
        <span><code>console.log(変数名)</code> と書くと、変数に入っている値を表示できる。</span>
      </aside>
    `,
    starterCode: `// 問1
const greeting = "Hello";
console.log();

// 問2
const message = "こんにちは、今日は晴れてます";
console.log();

// 問3："" の中に好きな名前を入れる
const name = "";
console.log();
`,
    solution: `const greeting = "Hello";
console.log(greeting);

const message = "こんにちは、今日は晴れてます";
console.log(message);

const name = "Masa";
console.log(name);`,
    explanation: `<p><strong>解説:</strong> <code>console.log(greeting)</code> のように変数名を入れると、その変数の値が表示されます。問3の名前は好きな名前でOKです。</p>`,
    tests: [
      {
        description: "問1: greeting の値 Hello を表示",
        run: function(code) {
          var values = [];
          var old = console.log;
          console.log = function(v) { values.push(String(v)); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.indexOf("Hello") !== -1;
        }
      },
      {
        description: "問2: message の文章を表示",
        run: function(code) {
          var values = [];
          var old = console.log;
          console.log = function(v) { values.push(String(v)); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.indexOf("こんにちは、今日は晴れてます") !== -1;
        }
      },
      {
        description: "問3: name に好きな名前を入れて表示",
        run: function(code) {
          try {
            var fn = new Function(code + '; return typeof name === "string" ? name.trim() : "";');
            var chosenName = fn();
            if (!chosenName) return false;

            var values = [];
            var old = console.log;
            console.log = function(v) { values.push(String(v)); };
            try { new Function(code)(); } catch (e) {}
            console.log = old;
            return values.indexOf(chosenName) !== -1;
          } catch (e) {
            return false;
          }
        }
      }
    ],
    hints: [
      "問1は console.log(greeting);",
      "問2は console.log(message);",
      "問3は name の空欄に好きな名前を入れて console.log(name);"
    ]
  },

  {
    id: 202,
    displayNumber: "3-2",
    title: "【レクチャー】typeof と + で文字列をつなごう",
    description: "typeof・+ を使う",
    content: `
      <div class="challenge-box">
        <strong>問1</strong> <code>typeof studentName</code> を使って、<code>studentName</code> の型を表示する<br>
        <strong>問2</strong> <code>+</code> を使って「私の名前は〇〇です」と表示する<br>
        <strong>問3</strong> <code>+</code> を使って「好きな食べ物は〇〇です」と表示する<br>
        <strong>問4</strong> <code>+</code> を使って「好きな色は〇〇です」と表示する
      </div>

      <section class="js-study-card js-study-card-blue">
        <div class="js-study-kicker">TYPEOF</div>
        <h3>typeof — 値の「型」を調べる</h3>
        <p><code>typeof</code> を使うと、変数に入っている値の種類を確認できます。</p>
        <pre><code>const city = "つくば";
console.log(typeof city); // string</code></pre>
        <p>文字は <code>string</code>、数字は <code>number</code> と表示されます。</p>
      </section>

      <section class="js-study-card">
        <div class="js-study-kicker">CONCATENATION</div>
        <h3>+ で文字列と変数をつなぐ</h3>
        <p><code>+</code> を使うと、文字と変数の値を順番につなげて1つの文章にできます。</p>
        <pre><code>const animal = "ねこ";
console.log("好きな動物は" + animal + "です");</code></pre>
        <p>出力は「好きな動物はねこです」になります。</p>
      </section>

      <section class="js-study-card">
        <h3>例題</h3>
        <p>例題では「場所」と「気温」を使います。実際の問題では別の変数を使います。</p>
        <pre><code>const city = "つくば";
const temperature = 18;

console.log(typeof city);
console.log("私は" + city + "に住んでいます");
console.log("今日の気温は" + temperature + "度です");</code></pre>
      </section>

      <aside class="js-summary">
        <strong>まとめ</strong>
        <span><code>typeof</code> は型を調べる。文章の中に変数の値を入れるときは <code>+</code> でつなぐ。</span>
      </aside>
    `,
    starterCode: `const studentName = "";
const favoriteFood = "カレー";
const favoriteColor = "青";

// 問1：studentName の型を表示する

// 問2：studentName に好きな名前を入れて「私の名前は〇〇です」と表示する

// 問3：「好きな食べ物はカレーです」と表示する

// 問4：「好きな色は青です」と表示する
`,
    solution: `const studentName = "Hanako";
const favoriteFood = "カレー";
const favoriteColor = "青";

console.log(typeof studentName);
console.log("私の名前は" + studentName + "です");
console.log("好きな食べ物は" + favoriteFood + "です");
console.log("好きな色は" + favoriteColor + "です");`,
    explanation: `<p><strong>解説:</strong> <code>typeof</code> で型を確認できます。文章に変数の値を入れるときは、<code>+</code> で文字列と変数をつなぎます。</p>`,
    tests: [
      {
        description: "問1: typeof studentName を使って string を表示",
        run: function(code) {
          if (!/console\.log\s*\(\s*typeof\s+studentName\s*\)/.test(code)) return false;
          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.includes("string");
        }
      },
      {
        description: "問2: 好きな名前を入れて + で文章に表示",
        run: function(code) {
          if (!/["']私の名前は["']\s*\+\s*studentName\s*\+\s*["']です["']/.test(code)) return false;

          var studentNameValue = "";
          var quietLog = console.log;
          console.log = function() {};
          try {
            studentNameValue = new Function(code + "; return studentName;")();
          } catch (e) {
            console.log = quietLog;
            return false;
          }
          console.log = quietLog;

          if (typeof studentNameValue !== "string" || !studentNameValue.trim()) return false;

          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.includes("私の名前は" + studentNameValue + "です");
        }
      },
      {
        description: "問3: + を使って好きな食べ物を表示",
        run: function(code) {
          if (!/["']好きな食べ物は["']\s*\+\s*favoriteFood\s*\+\s*["']です["']/.test(code)) return false;
          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.includes("好きな食べ物はカレーです");
        }
      },
      {
        description: "問4: + を使って好きな色を表示",
        run: function(code) {
          if (!/["']好きな色は["']\s*\+\s*favoriteColor\s*\+\s*["']です["']/.test(code)) return false;
          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.includes("好きな色は青です");
        }
      }
    ],
    hints: [
      "studentName の引用符の中には好きな名前を入れてOK",
      "型は console.log(typeof studentName);",
      "+ でつなぐときは \"私の名前は\" + studentName + \"です\" の形",
      "favoriteFood と favoriteColor も同じように + でつなぐ"
    ]
  },

  {
    id: 305,
    title: "PROJECT 1　かんたん買い物レシートを作ろう",
    description: "const と + を使って商品名と値段を表示する",
    content: `
      <div class="challenge-box">
        <strong>1.</strong> <code>item</code> に <code>"ノート"</code> を入れる（<code>const</code>）<br>
        <strong>2.</strong> <code>price</code> に <code>100</code> を入れる（<code>const</code>）<br>
        <strong>3.</strong> <code>+</code> を使って「商品：ノート」「値段：100円」をそれぞれ <code>console.log()</code> する
      </div>

      <section class="js-study-card js-study-card-blue">
        <div class="js-study-kicker">PROJECT 1</div>
        <h3>かんたん買い物レシートを作ろう</h3>
        <p><strong>使うもの:</strong> <code>const</code>、<code>console.log()</code>、<code>+</code></p>
        <p><strong>ゴール:</strong> 商品名と値段を変数に入れて、文章として表示します。</p>
      </section>

      <section class="js-study-card">
        <h3>見本：えんぴつの場合</h3>
        <p>見本は「えんぴつ・50円」です。実際の問題とは内容が違います。</p>
        <pre><code>const item = "えんぴつ";
const price = 50;

console.log("商品：" + item);
console.log("値段：" + price + "円");</code></pre>
        <p>出力は <code>商品：えんぴつ</code> と <code>値段：50円</code> です。</p>
      </section>

      <aside class="js-note js-note-good">
        <strong>ポイント</strong>
        <p>今回は値を途中で変えません。だから <code>let</code> は使いません。</p>
      </aside>

      <aside class="js-summary">
        <strong>PROJECT GOAL</strong>
        <span><code>const</code> で2つの変数を作り、<code>+</code> でつないで表示できればクリアです。</span>
      </aside>
    `,
    starterCode: `// 1. item に "ノート" を入れる（const）

// 2. price に 100 を入れる（const）

// 3. + を使って2行表示する
`,
    solution: `const item = "ノート";
const price = 100;

console.log("商品：" + item);
console.log("値段：" + price + "円");`,
    explanation: `<p><strong>解説:</strong> 今回は値を変えないので、<code>item</code> と <code>price</code> はどちらも <code>const</code> で作ります。文字と変数は <code>+</code> でつなげられます。</p>`,
    tests: [
      {
        description: "item は const で「ノート」",
        run: function(code) {
          return /\bconst\s+item\s*=\s*["']ノート["']\s*;?/.test(code);
        }
      },
      {
        description: "price は const で 100",
        run: function(code) {
          return /\bconst\s+price\s*=\s*100\s*;?/.test(code);
        }
      },
      {
        description: "+ を使って「商品：ノート」を表示",
        run: function(code) {
          if (!/["']商品：["']\s*\+\s*item/.test(code)) return false;
          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.indexOf("商品：ノート") !== -1;
        }
      },
      {
        description: "+ を使って「値段：100円」を表示",
        run: function(code) {
          if (!/["']値段：["']\s*\+\s*price\s*\+\s*["']円["']/.test(code)) return false;
          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.indexOf("値段：100円") !== -1;
        }
      },
      {
        description: "let と var を使っていない",
        run: function(code) {
          return !/\b(?:let|var)\b/.test(code);
        }
      }
    ],
    hints: [
      `const item = "ノート";`,
      `const price = 100;`,
      `console.log("商品：" + item);`,
      `console.log("値段：" + price + "円");`
    ]
  },


  {
    id: 306,
    reviewVideo: { number: "02", title: "const・let・var と代入", url: "video-02.html", duration: "2分04秒" },
    title: "PROJECT 2　ゲームキャラクターカードを作ろう",
    description: "const と + を使ってキャラクター情報を表示する",
    content: `
      <div class="challenge-box">
        <strong>1.</strong> <code>character</code> に <code>"勇者"</code> を入れる（<code>const</code>）<br>
        <strong>2.</strong> <code>hp</code> に <code>100</code> を入れる（<code>const</code>）<br>
        <strong>3.</strong> <code>+</code> を使って「キャラクター：勇者」「HP：100」をそれぞれ <code>console.log()</code> する
      </div>

      <section class="js-study-card js-study-card-blue">
        <div class="js-study-kicker">PROJECT 2</div>
        <h3>ゲームキャラクターカードを作ろう</h3>
        <p><strong>使うもの:</strong> <code>const</code>、<code>console.log()</code>、<code>+</code></p>
        <p><strong>ゴール:</strong> 2つの変数を作って、キャラクター情報を2行で表示します。</p>
      </section>

      <section class="js-study-card">
        <h3>見本：ペットカード</h3>
        <p>見本と本番は、変数名も値も違います。</p>
        <pre><code>const pet = "ねこ";
const age = 3;

console.log("ペット：" + pet);
console.log("年齢：" + age);</code></pre>
      </section>

      <aside class="js-summary">
        <strong>PROJECT GOAL</strong>
        <span><code>const</code> と <code>+</code> を使って、指定された2行を表示できればクリアです。</span>
      </aside>
    `,
    starterCode: `// PROJECT 2

// character に "勇者" を入れる

// hp に 100 を入れる

// 2行表示する
`,
    solution: `const character = "勇者";
const hp = 100;

console.log("キャラクター：" + character);
console.log("HP：" + hp);`,
    explanation: `<p><strong>解説:</strong> PROJECT 1と同じように、変わらない値は <code>const</code> で作ります。文字と変数は <code>+</code> でつなげます。</p>`,
    tests: [
      {
        description: "character は const で「勇者」",
        run: function(code) {
          return /\bconst\s+character\s*=\s*["']勇者["']\s*;?/.test(code);
        }
      },
      {
        description: "hp は const で 100",
        run: function(code) {
          return /\bconst\s+hp\s*=\s*100\s*;?/.test(code);
        }
      },
      {
        description: "+ を使って「キャラクター：勇者」を表示",
        run: function(code) {
          if (!/["']キャラクター：["']\s*\+\s*character/.test(code)) return false;
          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.indexOf("キャラクター：勇者") !== -1;
        }
      },
      {
        description: "+ を使って「HP：100」を表示",
        run: function(code) {
          if (!/["']HP：["']\s*\+\s*hp/.test(code)) return false;
          var values = [];
          var old = console.log;
          console.log = function() { values.push(Array.from(arguments).join(" ")); };
          try { new Function(code)(); } catch (e) {}
          console.log = old;
          return values.indexOf("HP：100") !== -1;
        }
      },
      {
        description: "let と var を使っていない",
        run: function(code) {
          return !/\b(?:let|var)\b/.test(code);
        }
      }
    ],
    hints: [
      `文字 + 変数 の形を使います。`
    ]
  },

  {
    id: 312,
    displayNumber: "3-3",
    title: "const と let を使おう",
    description: "変数の宣言・値の変更",
    content: "<div class=\"challenge-box\">問題1〜3：変数を作り、値を表示してください。数字を直接 console.log に書かず、変数名を使いましょう。</div><section class=\"js-study-card js-study-card-blue\"><h3>変わらない値・変わる値</h3><p><code>const</code> は再代入できません。<code>let</code> は後から値を変更できます。</p><pre><code>const price = 40;\nconsole.log(price);\n\nlet count = 2;\nconsole.log(count);\ncount = 8;\nconsole.log(count);</code></pre></section><section class=\"js-study-card\"><h3>問題1｜定数を作る</h3><ul><li>const で <code>score</code> に 120 を入れる。</li><li>score を表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>120</code></pre></section><section class=\"js-study-card\"><h3>問題2｜レベルを変更する</h3><ul><li>let で <code>level</code> に 12 を入れて表示する。</li><li>18 に変更して、もう一度表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>12\n18</code></pre></section><section class=\"js-study-card\"><h3>問題3｜HPを更新する</h3><ul><li>let で <code>hp</code> を作る。</li><li>150 → 135 → 95 の順に代入し、それぞれ表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>150\n135\n95</code></pre></section>",
    starterCode: "// 問題1：score を作って表示する\n\n// 問題2：level を作って更新する\n\n// 問題3：hp を作って2回更新する\n",
    solution: "const score = 120;\nconsole.log(score);\n\nlet level = 12;\nconsole.log(level);\nlevel = 18;\nconsole.log(level);\n\nlet hp = 150;\nconsole.log(hp);\nhp = 135;\nconsole.log(hp);\nhp = 95;\nconsole.log(hp);",
    explanation: "<p>const は値を固定したいとき、let は値を変更するときに使います。再代入では let を付けません。</p>",
    tests: [
      { description: "問題1：const で宣言して score を表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\bconst\\s+score\\s*=\\s*120\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*score\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(0,1)) === "[[120]]"; } },
      { description: "問題2：let で宣言、再代入して2回表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\blet\\s+level\\s*=\\s*12\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*level\\s*\\)[\\s\\S]*?(?:^|[;\\n])\\s*level\\s*=\\s*18\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*level\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(1,3)) === "[[12],[18]]"; } },
      { description: "問題3：HPを2回更新して3回表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\blet\\s+hp\\s*=\\s*150\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*hp\\s*\\)[\\s\\S]*?(?:^|[;\\n])\\s*hp\\s*=\\s*135\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*hp\\s*\\)[\\s\\S]*?(?:^|[;\\n])\\s*hp\\s*=\\s*95\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*hp\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(3,6)) === "[[150],[135],[95]]"; } },
      { description: "指定された出力回数・実行エラーなし", run: function(code) { var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return rows.length === 6 && rows.every(function(row) { return row.length === 1; }); } }
    ],
    hints: ["変数名を console.log() のかっこ内に入れましょう。"]
  },
  {
    id: 313,
    displayNumber: "3-4",
    title: "間違ったコードを直そう",
    description: "再代入・再宣言・var",
    content: "<div class=\"challenge-box\">問題4と5は間違ったコードを修正します。エラーになる行は最初からコメントにしてあります。直してからコメントを外しましょう。問題6は var を使って書いてください。</div><section class=\"js-study-card js-study-card-blue\"><h3>代入と再宣言</h3><p><code>=</code> は右側の値を左側の変数に入れる命令です。同じ範囲で let を2回宣言するとエラーになります。</p><pre><code>let point = 20;\npoint = 30;\nconsole.log(point); // 30</code></pre><p>var は同じ名前で再宣言できます。古いコードを読むために覚えておきましょう。</p><pre><code>var count = 3;\nvar count = 8;\nconsole.log(count); // 8</code></pre></section><section class=\"js-study-card\"><h3>問題4｜let の再宣言を修正</h3><ul><li>最初の <code>let score = 55</code> は残す。</li><li>コメントになっている2行目を、再宣言ではなく再代入に直して実行できるようにする。</li><li>score を表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>75</code></pre></section><section class=\"js-study-card\"><h3>問題5｜const のエラーを修正</h3><ul><li>x を変更できる宣言方法に直す。</li><li>コメントになっている行を実行できるようにして、42 から 64 に再代入する。</li><li>x を表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>64</code></pre></section><section class=\"js-study-card\"><h3>問題6｜var の特徴を試そう</h3><ul><li>var で <code>level</code> に 4 を入れる。</li><li>同じ名前を var で再宣言して 7 を入れ、表示する。</li><li>再代入で 9 に変えて、もう一度表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>7\n9</code></pre></section>",
    starterCode: "// 問題4：2回目の宣言を修正\nlet score = 55;\n// let score = 75;\nconsole.log(score);\n\n// 問題5：宣言方法を修正\nconst x = 42;\n// x = 64;\nconsole.log(x);\n\n// 問題6：var の再宣言と再代入を書こう\n",
    solution: "let score = 55;\nscore = 75;\nconsole.log(score);\n\nlet x = 42;\nx = 64;\nconsole.log(x);\n\nvar level = 4;\nvar level = 7;\nconsole.log(level);\nlevel = 9;\nconsole.log(level);",
    explanation: "<p>const の再代入はできず、let の同じ範囲での再宣言もできません。var はこのような通常の宣言では再宣言が可能ですが、新しいコードでは const と let を使いましょう。</p>",
    tests: [
      { description: "問題4：let の再宣言を再代入に修正", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\blet\\s+score\\s*=\\s*55\\b[\\s\\S]*?(?:^|[;\\n])\\s*score\\s*=\\s*75\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*score\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(0,1)) === "[[75]]"; } },
      { description: "問題5：let に直して64へ再代入", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\blet\\s+x\\s*=\\s*42\\b[\\s\\S]*?(?:^|[;\\n])\\s*x\\s*=\\s*64\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*x\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(1,2)) === "[[64]]"; } },
      { description: "問題6：var で再宣言・再代入して表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\bvar\\s+level\\s*=\\s*4\\b[\\s\\S]*?\\bvar\\s+level\\s*=\\s*7\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*level\\s*\\)[\\s\\S]*?(?:^|[;\\n])\\s*level\\s*=\\s*9\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*level\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(2,4)) === "[[7],[9]]"; } },
      { description: "指定された出力回数・実行エラーなし", run: function(code) { var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return rows.length === 4 && rows.every(function(row) { return row.length === 1; }); } }
    ],
    hints: ["値が変わる変数では let を使えます。", "同じ変数へ再代入するときは宣言キーワードを付けません。"]
  },
  {
    id: 314,
    displayNumber: "3-5",
    title: "const と let を使い分けよう",
    description: "学校・買い物の情報を変数で管理",
    content: "<div class=\"challenge-box\">問題7と8：値が変わるかどうかを考え、const と let を自分で使い分けてください。選択肢ではなく、JavaScriptのコードを書きます。</div><section class=\"js-study-card js-study-card-blue\"><h3>見本｜動物園の情報</h3><p>名前は変わらず、来場者数は増えるので、それぞれに適した宣言方法を使います。</p><pre><code>const zoo = &quot;青空動物園&quot;;\nlet visitors = 23;\nconsole.log(zoo);\nconsole.log(visitors);\nvisitors = 48;\nconsole.log(visitors);</code></pre></section><section class=\"js-study-card\"><h3>問題7｜学校の情報</h3><ul><li><code>schoolName</code>：学校名「CMCS」（固定）</li><li><code>days</code>：一週間の日数 7（固定）</li><li><code>students</code>：生徒数 18（変わる）</li><li>上の順に3つの変数を表示する。</li><li>students を 24 に更新して、もう一度表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>CMCS\n7\n18\n24</code></pre></section><section class=\"js-study-card\"><h3>問題8｜お店の在庫を管理</h3><ul><li>商品の名前 <code>item</code> に「ノート」を入れる（固定）。</li><li>在庫数 <code>stock</code> に 45 を入れる（変わる）。</li><li>item、stock の順に表示する。</li><li>商品が売れたので stock を 31 に更新して表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>ノート\n45\n31</code></pre></section>",
    starterCode: "// 問題7：学校の情報\n\n// 問題8：お店の在庫\n",
    solution: "const schoolName = \"CMCS\";\nconst days = 7;\nlet students = 18;\nconsole.log(schoolName);\nconsole.log(days);\nconsole.log(students);\nstudents = 24;\nconsole.log(students);\n\nconst item = \"ノート\";\nlet stock = 45;\nconsole.log(item);\nconsole.log(stock);\nstock = 31;\nconsole.log(stock);",
    explanation: "<p>固定の情報は const、更新する情報は let で宣言します。値を表示するときは変数名を使いましょう。</p>",
    tests: [
      { description: "問題7：固定情報をconst、生徒数をletで宣言・更新", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\bconst\\s+schoolName\\s*=\\s*[\"']CMCS[\"'][\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*schoolName\\s*\\)", "\\bconst\\s+days\\s*=\\s*7\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*days\\s*\\)", "\\blet\\s+students\\s*=\\s*18\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*students\\s*\\)[\\s\\S]*?(?:^|[;\\n])\\s*students\\s*=\\s*24\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*students\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(0,4)) === "[[\"CMCS\"],[7],[18],[24]]"; } },
      { description: "問題8：商品情報と変化する在庫を正しく宣言・更新", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!["\\bconst\\s+item\\s*=\\s*[\"']ノート[\"'][\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*item\\s*\\)", "\\blet\\s+stock\\s*=\\s*45\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*stock\\s*\\)[\\s\\S]*?(?:^|[;\\n])\\s*stock\\s*=\\s*31\\b[\\s\\S]*?console\\s*\\.\\s*log\\s*\\(\\s*stock\\s*\\)"].every(function(pattern) { return new RegExp(pattern).test(clean); })) return false; var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows.slice(4,7)) === "[[\"ノート\"],[45],[31]]"; } },
      { description: "指定された出力回数・実行エラーなし", run: function(code) { var rows = []; try { new Function("console", code)({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return rows.length === 7 && rows.every(function(row) { return row.length === 1; }); } }
    ],
    hints: ["固定される情報と変更される情報を分けて考えよう。"]
  },
  {
    id: 310,
    reviewVideo: { number: "03", title: "ブロックとスコープ", url: "video-03.html", duration: "2分04秒" },
    displayNumber: "3-6",
    title: "スコアを更新しよう",
    description: "let と console.log の練習",
    content: "<div class=\"challenge-box\">問題9：<code>let score</code> を作り、次の3つのスコアを順番に代入して、それぞれ <code>console.log(score)</code> で表示してください。</div><section class=\"js-study-card js-study-card-blue\"><h3>スコアの変化</h3><table style=\"width:100%;border-collapse:collapse;text-align:left\"><thead><tr><th style=\"padding:8px;border-bottom:1px solid #64748b\">スタート</th><th style=\"padding:8px;border-bottom:1px solid #64748b\">ステージ1</th><th style=\"padding:8px;border-bottom:1px solid #64748b\">ステージ2</th></tr></thead><tbody><tr><td style=\"padding:8px;border-bottom:1px solid #475569\"><strong>15</strong></td><td style=\"padding:8px;border-bottom:1px solid #475569\"><strong>125</strong></td><td style=\"padding:8px;border-bottom:1px solid #475569\"><strong>275</strong></td></tr></tbody></table></section><section class=\"js-study-card\"><h3>見本｜ゲームのHP</h3><pre><code>let hp = 50;\nconsole.log(hp);\n\nhp = 35;\nconsole.log(hp);</code></pre></section>",
    starterCode: "// スタート\n\n// ステージ1\n\n// ステージ2\n",
    solution: "let score = 15;\nconsole.log(score);\n\nscore = 125;\nconsole.log(score);\n\nscore = 275;\nconsole.log(score);",
    explanation: "<p>let で宣言するのは最初の1回だけです。2回目以降は値を代入して表示します。</p>",
    tests: [
      { description: "let score を15で宣言", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); return /\blet\s+score\s*=\s*15\b/.test(clean); } },
      { description: "125・275へ順番に再代入", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); return /(?:^|[;\n])\s*score\s*=\s*125\b[\s\S]*?(?:^|[;\n])\s*score\s*=\s*275\b/.test(clean); } },
      { description: "変数 score を3回表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); return (clean.match(/console\s*\.\s*log\s*\(\s*score\s*\)/g) || []).length === 3; } },
      { description: "15、125、275を順に出力", run: function(code) { var result = []; try { new Function("console", code)({log: function() { result.push(Array.from(arguments)); }}); } catch (e) { return false; } return result !== null && JSON.stringify(result.slice(0,3)) === "[[15],[125],[275]]"; } },
      { description: "指定された回数の出力・エラーなし", run: function(code) { var result = []; try { new Function("console", code)({log: function() { result.push(Array.from(arguments)); }}); } catch (e) { return false; } return result.length === 3 && result.every(function(row) { return row.length > 0 && row.every(function(value) { return value !== ""; }); }); } }
    ],
    hints: ["let を付けるのは最初の宣言だけです。"]
  },
  {
    id: 315,
    displayNumber: "4-1",
    title: "ブロックとスコープ",
    description: "外側・内側で変数を使おう",
    content: "<div class=\"challenge-box\">波かっこ <code>{ }</code> の内側と外側で、変数が使える場所を確認しましょう。</div><section class=\"js-study-card js-study-card-blue\"><h3>見本｜外側の変数とブロック</h3><p>ブロックは波かっこで囲んだ範囲です。スコープは変数を使える範囲です。外側の変数は内側からも使えます。</p><pre><code>const price = 65;\n{\n  console.log(price);\n}\nconsole.log(price);\n// 65, 65</code></pre></section><section class=\"js-study-card js-study-card-blue\"><h3>見本｜let と const のブロックスコープ</h3><p>ブロック内で宣言した let・const は、外側では使えません。</p><pre><code>{\n  let count = 27;\n  console.log(count);\n}\n// console.log(count); // ReferenceError</code></pre></section><section class=\"js-study-card\"><h3>問1｜外側から内側へ</h3><ul><li>最初から用意されている <code>const coins = 36</code> とブロックを残す。</li><li>ブロック内とブロック外の両方で、coins を表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>36\n36</code></pre></section><section class=\"js-study-card\"><h3>問2｜let を使える場所</h3><ul><li>ブロック内の <code>let hp = 84</code> を残す。</li><li>コメントになっている表示をブロックの中へ移動し、実行できるようにする。</li></ul><p><strong>出力結果</strong></p><pre><code>84</code></pre></section>",
    starterCode: "// 問1：外側の coins を2回表示\nconst coins = 36;\n{\n  // ブロックの内側で表示\n}\n// ブロックの外側で表示\n\n// 問2：hp の表示をブロック内へ移動\n{\n  let hp = 84;\n}\n// console.log(hp);\n",
    solution: "const coins = 36;\n{\n  console.log(coins);\n}\nconsole.log(coins);\n\n{\n  let hp = 84;\n  console.log(hp);\n}\n",
    explanation: "<p>内側から外側の変数は参照できます。ブロック内の let・const を外から参照すると ReferenceError になります。</p>",
    tests: [
      { description: "問1：外側の const を内側と外側で表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!new RegExp("\\bconst\\b\\s*\\bcoins\\b\\s*=\\s*\\b36\\b\\s*;?\\s*\\{\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bcoins\\b\\s*\\)\\s*;?\\s*\\}\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bcoins\\b\\s*\\)\\s*;?").test(clean)) return false; var rows = []; try { var result = new Function("console", code + "\n; return (coins === 36);")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } if (result !== true) return false; return JSON.stringify(rows.slice(0,2)) === "[[36],[36]]"; } },
      { description: "問2：let をブロック内で宣言・表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!new RegExp("\\{\\s*\\blet\\b\\s*\\bhp\\b\\s*=\\s*\\b84\\b\\s*;?\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bhp\\b\\s*\\)\\s*;?\\s*\\}").test(clean)) return false; var rows = []; try { var result = new Function("console", code + "\n; return (typeof hp === \"undefined\");")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } if (result !== true) return false; return JSON.stringify(rows.slice(2,3)) === "[[84]]"; } },
      { description: "全問：指定の順序・出力回数・実行エラーなし", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); var rows = []; try { var result = new Function("console", code + "")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows) === "[[36],[36],[84]]"; } }
    ],
    hints: ["console.log(変数名) を、変数が使える範囲に書きましょう。"]
  },
  {
    id: 316,
    displayNumber: "4-2",
    title: "var のスコープ",
    description: "ブロックと関数での違い",
    content: "<div class=\"challenge-box\">var は通常のブロックの外でも使えますが、関数の内側で宣言すると関数の外では使えません。</div><section class=\"js-study-card js-study-card-blue\"><h3>見本｜var と通常のブロック</h3><pre><code>{\n  var point = 57;\n  console.log(point);\n}\nconsole.log(point);\n// 57, 57</code></pre></section><section class=\"js-study-card js-study-card-blue\"><h3>見本｜var と関数</h3><p><code>function</code> は処理をまとめる方法です。関数名の後ろに <code>()</code> を付けると実行できます。今回は関数の中にある変数の範囲だけを確認します。</p><pre><code>function start() {\n  var item = 24;\n  console.log(item);\n}\nstart();\n// console.log(item); // ReferenceError</code></pre></section><section class=\"js-study-card\"><h3>問1｜var をブロックの外でも表示</h3><ul><li>最初から用意されているブロックと <code>var score = 47</code> を残す。</li><li>内側と外側の両方で score を表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>47\n47</code></pre></section><section class=\"js-study-card\"><h3>問2｜関数内の var</h3><ul><li>用意された play 関数と <code>var bonus = 93</code> を残す。</li><li>bonus の表示を関数の中へ移動する。</li><li><code>play()</code> で関数を実行する。</li></ul><p><strong>出力結果</strong></p><pre><code>93</code></pre></section>",
    starterCode: "// 問1：var をブロックの内側と外側で表示\n{\n  var score = 47;\n  // ブロックの内側で表示\n}\n// ブロックの外側で表示\n\n// 問2：bonus の表示を関数内へ移動\nfunction play() {\n  var bonus = 93;\n}\nplay();\n// console.log(bonus);\n",
    solution: "{\n  var score = 47;\n  console.log(score);\n}\nconsole.log(score);\n\nfunction play() {\n  var bonus = 93;\n  console.log(bonus);\n}\nplay();\n",
    explanation: "<p>var は通常のブロックでは範囲が限定されませんが、関数内では関数スコープになります。新しいコードでは基本的に const と let を使います。</p>",
    tests: [
      { description: "問1：var をブロック内外で表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!new RegExp("\\{\\s*\\bvar\\b\\s*\\bscore\\b\\s*=\\s*\\b47\\b\\s*;?\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bscore\\b\\s*\\)\\s*;?\\s*\\}\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bscore\\b\\s*\\)\\s*;?").test(clean)) return false; var rows = []; try { var result = new Function("console", code + "\n; return (score === 47);")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } if (result !== true) return false; return JSON.stringify(rows.slice(0,2)) === "[[47],[47]]"; } },
      { description: "問2：関数内の var を関数内で表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!new RegExp("\\bfunction\\b\\s*\\bplay\\b\\s*\\(\\s*\\)\\s*\\{\\s*\\bvar\\b\\s*\\bbonus\\b\\s*=\\s*\\b93\\b\\s*;?\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bbonus\\b\\s*\\)\\s*;?\\s*\\}\\s*\\bplay\\b\\s*\\(\\s*\\)\\s*;?").test(clean)) return false; var rows = []; try { var result = new Function("console", code + "\n; return (typeof bonus === \"undefined\");")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } if (result !== true) return false; return JSON.stringify(rows.slice(2,3)) === "[[93]]"; } },
      { description: "全問：指定の順序・出力回数・実行エラーなし", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); var rows = []; try { var result = new Function("console", code + "")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows) === "[[47],[47],[93]]"; } }
    ],
    hints: ["通常のブロックと関数では、var を使える範囲が異なります。"]
  },
  {
    id: 317,
    displayNumber: "4-3",
    title: "再代入と同じ名前の変数",
    description: "内側と外側の値の違い",
    content: "<div class=\"challenge-box\">ブロックの中で再代入する場合と、同じ名前の変数を新しく宣言する場合を比較しましょう。</div><section class=\"js-study-card js-study-card-blue\"><h3>見本｜外側の変数を更新</h3><p>内側で let を付けない場合、外側の変数に再代入します。</p><pre><code>let count = 54;\n{\n  count = 77;\n}\nconsole.log(count); // 77</code></pre></section><section class=\"js-study-card js-study-card-blue\"><h3>見本｜同じ名前の別の変数</h3><p>内側で let を付けて宣言すると別の変数になります。内側では内側の変数が優先され、外側の値は変わりません。</p><pre><code>let point = 39;\n{\n  let point = 66;\n  console.log(point); // 66\n}\nconsole.log(point); // 39</code></pre></section><section class=\"js-study-card\"><h3>問1｜外側のHPを更新</h3><ul><li>外側の <code>let hp = 135</code> を残す。</li><li>ブロック内で hp を 89 に再代入する（let を付けない）。</li><li>内側と外側で hp を表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>89\n89</code></pre></section><section class=\"js-study-card\"><h3>問2｜内側に別の score を作る</h3><ul><li>外側の <code>let score = 62</code> を残す。</li><li>内側に同じ名前で <code>let score</code> を宣言し、148 を入れる。</li><li>内側と外側で score を表示する。</li></ul><p><strong>出力結果</strong></p><pre><code>148\n62</code></pre></section>",
    starterCode: "// 問1：外側の hp を更新\nlet hp = 135;\n{\n  // 再代入と表示\n}\n// 外側で表示\n\n// 問2：内側に新しい score を宣言\nlet score = 62;\n{\n  // 宣言と表示\n}\n// 外側で表示\n",
    solution: "let hp = 135;\n{\n  hp = 89;\n  console.log(hp);\n}\nconsole.log(hp);\n\nlet score = 62;\n{\n  let score = 148;\n  console.log(score);\n}\nconsole.log(score);\n",
    explanation: "<p>再代入は外側の変数を更新します。内側の let 宣言は同じ名前でも別の変数を作るため、外側の値は変わりません。</p>",
    tests: [
      { description: "問1：外側 hp を再代入し内外で表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!new RegExp("\\blet\\b\\s*\\bhp\\b\\s*=\\s*\\b135\\b\\s*;?\\s*\\{\\s*\\bhp\\b\\s*=\\s*\\b89\\b\\s*;?\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bhp\\b\\s*\\)\\s*;?\\s*\\}\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bhp\\b\\s*\\)\\s*;?").test(clean)) return false; var rows = []; try { var result = new Function("console", code + "\n; return (hp === 89);")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } if (result !== true) return false; return JSON.stringify(rows.slice(0,2)) === "[[89],[89]]"; } },
      { description: "問2：別のブロックスコープの score を宣言・表示", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); if (!new RegExp("\\blet\\b\\s*\\bscore\\b\\s*=\\s*\\b62\\b\\s*;?\\s*\\{\\s*\\blet\\b\\s*\\bscore\\b\\s*=\\s*\\b148\\b\\s*;?\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bscore\\b\\s*\\)\\s*;?\\s*\\}\\s*\\bconsole\\b\\s*\\.\\s*\\blog\\b\\s*\\(\\s*\\bscore\\b\\s*\\)\\s*;?").test(clean)) return false; var rows = []; try { var result = new Function("console", code + "\n; return (score === 62);")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } if (result !== true) return false; return JSON.stringify(rows.slice(2,4)) === "[[148],[62]]"; } },
      { description: "全問：指定の順序・出力回数・実行エラーなし", run: function(code) { var clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\r\n]*/g, ""); var rows = []; try { var result = new Function("console", code + "")({log: function() { rows.push(Array.from(arguments)); }}); } catch (e) { return false; } return JSON.stringify(rows) === "[[89],[89],[148],[62]]"; } }
    ],
    hints: ["問1は再代入、問2はブロック内の新しい宣言です。"]
  },
  {
    id: 5,
    title: "【レクチャー】数値",
    description: "計算",
    content: "<pre>10 + 3; 10 % 3;\nNumber.isInteger(10); // true</pre>\n<div class=\"challenge-box\"><strong>問1</strong> add(a,b)　<strong>問2</strong> isInt(n)</div>",
    starterCode: "function add(a, b) {\n}\nfunction isInt(n) {\n}\nconsole.log(add(10, 5));\nconsole.log(isInt(10));\n",
    solution: "function add(a, b) { return a + b; }\nfunction isInt(n) { return Number.isInteger(n); }\n",
    explanation: "<p><strong>解説</strong></p><p>return で結果を返します。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return add(10, 5);"); return fn() === 15;
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return isInt(10) === true && isInt(3.14) === false;"); return fn() === true;
        }
      }
    ],
    hints: ["return a + b;", "return Number.isInteger(n);"]
  },
  {
    id: 6,
    title: "【レクチャー】文字列",
    description: "連結と length",
    content: "<pre>\"Hello, \" + name;\nname.length;</pre>\n<div class=\"challenge-box\"><strong>問1</strong> greet　<strong>問2</strong> len</div>",
    starterCode: "function greet(name) {\n}\nfunction len(s) {\n}\nconsole.log(greet(\"Taro\"));\nconsole.log(len(\"Hi\"));\n",
    solution: "function greet(name) { return \"Hi, \" + name; }\nfunction len(s) { return s.length; }\n",
    explanation: "<p><strong>解説</strong></p><p>length に括弧は不要です。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return greet(\"Taro\");"); return fn() === "Hi, Taro";
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return len(\"Hi\");"); return fn() === 2;
        }
      }
    ],
    hints: ["return \"Hi, \" + name;", "return s.length;"]
  },
  {
    id: 7,
    title: "【レクチャー】真偽値と演算子",
    description: "=== と &&",
    content: "<pre>5 === 5; true && false;</pre>\n<div class=\"bad-example\"><strong>非推奨</strong> == より === を使う（W3Schools / 現代の作法）</div>\n<div class=\"challenge-box\"><strong>問1</strong> isAdult　<strong>問2</strong> and</div>",
    starterCode: "function isAdult(age) {\n}\nfunction and(a, b) {\n}\nconsole.log(isAdult(20));\n",
    solution: "function isAdult(age) { return age >= 18; }\nfunction and(a, b) { return a && b; }\n",
    explanation: "<p><strong>解説</strong></p><p>比較結果は boolean です。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return isAdult(20) === true && isAdult(15) === false;"); return fn() === true;
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return and(true, true) === true && and(true, false) === false;"); return fn() === true;
        }
      }
    ],
    hints: ["return age >= 18;", "return a && b;"]
  },
  {
    id: 8,
    title: "【レクチャー】関数",
    description: "引数と return",
    content: "<p><strong>関数</strong>は、処理をまとめて名前を付け、何度でも呼び出せるブロックです（W3Schools: Functions）。</p>\n<h3>形のおさらい</h3>\n<pre>function add(a, b) {\n  return a + b;  // 呼び出し元に値を返す\n}\nconst x = add(2, 3); // x は 5</pre>\n<ul>\n<li><strong>引数</strong> … 入力（ここでは a, b）</li>\n<li><strong>return</strong> … 出力。値を返し、そこで関数を終了する</li>\n<li>呼び出すときは <code>名前(引数)</code>。定義しただけでは動きません</li>\n</ul>\n<div class=\"bad-example\">\n<strong>よくある間違い</strong>\n<pre>function add(a, b) {\n  a + b;  // return がない\n}\nconst x = add(2, 3); // undefined</pre>\n<p>計算しただけでは呼び出し元に届きません。return が必要です。</p>\n</div>\n<p>同じ処理をコピペせず関数にすると、修正が1か所で済み、読みやすくなります。</p>\n<div class=\"challenge-box\"><strong>問1</strong> area(w,h) 面積<br><strong>問2</strong> triple(n) 3倍</div>",
    starterCode: "function area(w, h) {\n}\nfunction triple(n) {\n}\nconsole.log(area(3, 4));\nconsole.log(triple(5));\n",
    solution: "function area(w, h) { return w * h; }\nfunction triple(n) { return n * 3; }\n",
    explanation: "<p><strong>解説</strong></p><p>return で値を返します。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return area(3, 4);"); return fn() === 12;
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return triple(5);"); return fn() === 15;
        }
      }
    ],
    hints: ["return w * h;", "return n * 3;"]
  },
  {
    id: 9,
    title: "【レクチャー】オブジェクト",
    description: "プロパティ",
    content: "<pre>user.name; user[\"age\"];</pre>\n<div class=\"challenge-box\"><strong>問1</strong> getName　<strong>問2</strong> getAge</div>",
    starterCode: "function getName(obj) {\n}\nfunction getAge(obj) {\n}\nconsole.log(getName({name:\"Taro\",age:20}));\n",
    solution: "function getName(obj) { return obj.name; }\nfunction getAge(obj) { return obj.age; }\n",
    explanation: "<p><strong>解説</strong></p><p>ドット記法が基本です。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return getName({name:\"Taro\",age:20});"); return fn() === "Taro";
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return getAge({name:\"Taro\",age:20});"); return fn() === 20;
        }
      }
    ],
    hints: ["return obj.name;", "return obj.age;"]
  },
  {
    id: 10,
    title: "【レクチャー】配列",
    description: "インデックスは0から",
    content: "<p><strong>配列（Array）</strong>は順番付きの値のリストです。複数のデータを1つにまとめられます（W3Schools: Arrays）。</p>\n<pre>const fruits = [\"Apple\", \"Banana\", \"Cherry\"];\nfruits[0];        // \"Apple\"（番号は 0 から）\nfruits[1];        // \"Banana\"\nfruits.length;    // 3\nfruits[fruits.length - 1]; // 最後</pre>\n<h3>ポイント</h3>\n<ul>\n<li>インデックスは <strong>0 から</strong>始まる</li>\n<li><code>length</code> で個数が分かる</li>\n<li>存在しない番号を読むと <code>undefined</code>（エラーにはならないので注意）</li>\n</ul>\n<div class=\"bad-example\">\n<strong>注意</strong>\n<pre>fruits[3];  // undefined（4個目は無い）</pre>\n<p>存在確認せずに使うと、あとでバグになりやすいです。</p>\n</div>\n<div class=\"challenge-box\"><strong>問1</strong> first(arr) 先頭<br><strong>問2</strong> size(arr) 要素数</div>",
    starterCode: "function first(arr) {\n}\nfunction size(arr) {\n}\nconsole.log(first([\"a\",\"b\"]));\n",
    solution: "function first(arr) { return arr[0]; }\nfunction size(arr) { return arr.length; }\n",
    explanation: "<p><strong>解説</strong></p><p>0 が最初です。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return first([\"a\",\"b\"]);"); return fn() === "a";
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return size([10,20,30]);"); return fn() === 3;
        }
      }
    ],
    hints: ["return arr[0];", "return arr.length;"]
  },
  {
    id: 11,
    title: "【レクチャー】map と filter",
    description: "変換と絞り込み",
    content: "<pre>nums.map(function(n){ return n*2; });\nnums.filter(function(n){ return n%2===0; });</pre>\n<p>元の配列は変更しません。</p>\n<div class=\"challenge-box\"><strong>問1</strong> doubleAll　<strong>問2</strong> evens</div>",
    starterCode: "function doubleAll(nums) {\n}\nfunction evens(nums) {\n}\nconsole.log(doubleAll([1,2,3]));\n",
    solution: "function doubleAll(nums) { return nums.map(function(n){ return n*2; }); }\nfunction evens(nums) { return nums.filter(function(n){ return n%2===0; }); }\n",
    explanation: "<p><strong>解説</strong></p><p>map は変換、filter は条件で残します。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return JSON.stringify(doubleAll([1,2,3]));"); return fn() === "[2,4,6]";
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return JSON.stringify(evens([1,2,3,4]));"); return fn() === "[2,4]";
        }
      }
    ],
    hints: ["map で2倍", "filter で偶数"]
  },
  {
    id: 12,
    title: "【レクチャー】reduce と不変更新",
    description: "合計と concat",
    content: "<pre>nums.reduce(function(s,n){ return s+n; }, 0);\narr.concat([v]);</pre>\n<div class=\"challenge-box\"><strong>問1</strong> sum　<strong>問2</strong> append</div>",
    starterCode: "function sum(nums) {\n}\nfunction append(arr, v) {\n}\nconsole.log(sum([1,2,3,4]));\n",
    solution: "function sum(nums) { return nums.reduce(function(s,n){ return s+n; }, 0); }\nfunction append(arr, v) { return arr.concat([v]); }\n",
    explanation: "<p><strong>解説</strong></p><p>初期値 0。concat は新配列です。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return sum([1,2,3,4]) === 10 && sum([]) === 0;"); return fn() === true;
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; var a=[1]; var r=append(a,2); return JSON.stringify(r) === \"[1,2]\" && a.length === 1;"); return fn() === true;
        }
      }
    ],
    hints: ["reduce", "concat"]
  },
  {
    id: 13,
    title: "練習：組み合わせ",
    description: "filter map reduce",
    content: "<div class=\"challenge-box\"><strong>問1</strong> positives　<strong>問2</strong> sumEvenDoubled</div>",
    starterCode: "function positives(nums) {\n}\nfunction sumEvenDoubled(nums) {\n}\nconsole.log(positives([-1,2,0,5]));\nconsole.log(sumEvenDoubled([1,2,3,4]));\n",
    solution: "function positives(nums) { return nums.filter(function(n){ return n>0; }); }\nfunction sumEvenDoubled(nums) {\n  return nums.filter(function(n){ return n%2===0; }).map(function(n){ return n*2; }).reduce(function(s,n){ return s+n; }, 0);\n}\n",
    explanation: "<p><strong>解説</strong></p><p>小さく分けてつなぎます。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {var fn = new Function(code + "; return JSON.stringify(positives([-1,2,0,5]));"); return fn() === "[2,5]";
        }
      },
      {
        description: "問2",
        run: function(code) {var fn = new Function(code + "; return sumEvenDoubled([1,2,3,4]);"); return fn() === 12;
        }
      }
    ],
    hints: ["filter n>0", "偶数を2倍して合計"]
  },
  {
    id: 14,
    title: "【レクチャー】if / if-else",
    description: "条件分岐",
    content: "<p>条件によって処理を分けるには <code>if</code> を使います。</p>\n<pre>if (age >= 18) {\n  console.log(\"成人\");\n} else if (age >= 13) {\n  console.log(\"ティーン\");\n} else {\n  console.log(\"子供\");\n}</pre>\n<p>条件式が <code>true</code> のときだけ、対応するブロックが実行されます。<code>else if</code> で追加の条件、<code>else</code> で「どれにも当てはまらないとき」を書けます。</p>\n<div class=\"bad-example\">\n<strong>注意</strong>\n<pre>if (x = 5) { }  // = は代入。比較は === や >= など</pre>\n<p>代入と間違えると、意図しない true 判定になることがあります。</p>\n</div>\n<div class=\"challenge-box\"><strong>問1</strong> grade(score) … 60以上 \"pass\"、未満 \"fail\"<br>\n<strong>問2</strong> sign(n) … 正 \"plus\"、負 \"minus\"、0 \"zero\"</div>",
    starterCode: "function grade(score) {\n  // 60以上 pass / 未満 fail\n}\n\nfunction sign(n) {\n  // plus / minus / zero\n}\n\nconsole.log(grade(80));\nconsole.log(grade(40));\nconsole.log(sign(5));\nconsole.log(sign(-2));\nconsole.log(sign(0));\n",
    solution: "function grade(score) {\n  if (score >= 60) {\n    return \"pass\";\n  } else {\n    return \"fail\";\n  }\n}\n\nfunction sign(n) {\n  if (n > 0) return \"plus\";\n  if (n < 0) return \"minus\";\n  return \"zero\";\n}\n",
    explanation: "<p><strong>解説</strong></p><p>if の条件が true のときブロックが実行されます。else でそれ以外を書けます。</p>",
    tests: [
      {
        description: "問1: grade",
        run: function(code) {
          var fn = new Function(code + "; return grade(80) === \"pass\" && grade(40) === \"fail\";"); return fn() === true;
        }
      },
      {
        description: "問2: sign",
        run: function(code) {
          var fn = new Function(code + "; return sign(5) === \"plus\" && sign(-2) === \"minus\" && sign(0) === \"zero\";"); return fn() === true;
        }
      }
    ],
    hints: ["if (score >= 60) return \"pass\"; else return \"fail\";", "n > 0 / n < 0 / else zero"]
  },
  {
    id: 15,
    title: "【レクチャー】for ループ",
    description: "決められた回数くり返す",
    content: "<p><code>for</code> は「初期化 → 条件 → 更新」の形でくり返します。</p>\n<pre>for (let i = 0; i < 3; i++) {\n  console.log(i);  // 0, 1, 2\n}\n\nconst arr = [\"a\", \"b\", \"c\"];\nfor (let i = 0; i < arr.length; i++) {\n  console.log(arr[i]);\n}</pre>\n<div class=\"challenge-box\"><strong>問1</strong> sumTo(n) … 1 から n までの合計<br>\n<strong>問2</strong> countDown(n) … [n, n-1, …, 1]</div>",
    starterCode: "function sumTo(n) {\n  // 1+2+...+n\n}\n\nfunction countDown(n) {\n  // [n, n-1, ..., 1]\n}\n\nconsole.log(sumTo(5));\nconsole.log(countDown(3));\n",
    solution: "function sumTo(n) {\n  let s = 0;\n  for (let i = 1; i <= n; i++) {\n    s += i;\n  }\n  return s;\n}\n\nfunction countDown(n) {\n  const arr = [];\n  for (let i = n; i >= 1; i--) {\n    arr.push(i);\n  }\n  return arr;\n}\n",
    explanation: "<p><strong>解説</strong></p><p>for の第1で開始、第2で条件、第3で更新です。</p>",
    tests: [
      {
        description: "問1: sumTo(5)→15",
        run: function(code) {
          var fn = new Function(code + "; return sumTo(5) === 15 && sumTo(1) === 1;"); return fn() === true;
        }
      },
      {
        description: "問2: countDown",
        run: function(code) {
          var fn = new Function(code + "; return JSON.stringify(countDown(3)) === \"[3,2,1]\";"); return fn() === true;
        }
      }
    ],
    hints: ["for (let i = 1; i <= n; i++) s += i;", "for (let i = n; i >= 1; i--) arr.push(i);"]
  },
  {
    id: 16,
    title: "【レクチャー】while ループ",
    description: "条件が true の間くり返す",
    content: "<p><code>while</code> は条件が true のあいだくり返します。</p>\n<pre>let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n = n - 1;\n}</pre>\n<div class=\"bad-example\"><strong>注意</strong>\n<pre>while (true) { }  // 終了条件を忘れると無限ループ</pre></div>\n<div class=\"challenge-box\"><strong>問1</strong> factorial(n) … while で階乗（5 → 120）<br>\n<strong>問2</strong> digits(n) … 桁数（123 → 3）</div>",
    starterCode: "function factorial(n) {\n  // while で階乗\n}\n\nfunction digits(n) {\n  // 桁数\n}\n\nconsole.log(factorial(5));\nconsole.log(digits(123));\n",
    solution: "function factorial(n) {\n  let result = 1;\n  let i = n;\n  while (i > 1) {\n    result *= i;\n    i--;\n  }\n  return result;\n}\n\nfunction digits(n) {\n  if (n === 0) return 1;\n  let count = 0;\n  let x = n;\n  while (x > 0) {\n    count++;\n    x = Math.floor(x / 10);\n  }\n  return count;\n}\n",
    explanation: "<p><strong>解説</strong></p><p>while の中で条件が false になるよう変数を更新します。</p>",
    tests: [
      {
        description: "問1: factorial",
        run: function(code) {
          var fn = new Function(code + "; return factorial(5) === 120 && factorial(1) === 1;"); return fn() === true;
        }
      },
      {
        description: "問2: digits",
        run: function(code) {
          var fn = new Function(code + "; return digits(123) === 3 && digits(7) === 1;"); return fn() === true;
        }
      }
    ],
    hints: ["while (i > 1) { result *= i; i--; }", "while (x > 0) { count++; x = Math.floor(x / 10); }"]
  },
  {
    id: 17,
    title: "【レクチャー】forEach と for...of",
    description: "配列を1つずつ処理",
    content: "<p>配列の各要素に同じ処理をする方法です。</p>\n<pre>const nums = [10, 20, 30];\n\nnums.forEach(function(n) {\n  console.log(n);\n});\n\nfor (const n of nums) {\n  console.log(n);\n}</pre>\n<div class=\"challenge-box\"><strong>問1</strong> sumForEach(arr) … forEach で合計<br>\n<strong>問2</strong> joinWithDash(arr) … for...of で \"a-b-c\"</div>",
    starterCode: "function sumForEach(arr) {\n  // forEach で合計\n}\n\nfunction joinWithDash(arr) {\n  // for...of で a-b-c\n}\n\nconsole.log(sumForEach([1, 2, 3, 4]));\nconsole.log(joinWithDash([\"a\", \"b\", \"c\"]));\n",
    solution: "function sumForEach(arr) {\n  let s = 0;\n  arr.forEach(function(n) {\n    s += n;\n  });\n  return s;\n}\n\nfunction joinWithDash(arr) {\n  let result = \"\";\n  let first = true;\n  for (const item of arr) {\n    if (!first) result += \"-\";\n    result += item;\n    first = false;\n  }\n  return result;\n}\n",
    explanation: "<p><strong>解説</strong></p><p>forEach は各要素で関数を呼びます。for...of は値が順番に取り出せます。</p>",
    tests: [
      {
        description: "問1: sumForEach",
        run: function(code) {
          var fn = new Function(code + "; return sumForEach([1,2,3,4]) === 10;"); return fn() === true;
        }
      },
      {
        description: "問2: joinWithDash",
        run: function(code) {
          var fn = new Function(code + "; return joinWithDash([\"a\",\"b\",\"c\"]) === \"a-b-c\" && joinWithDash([]) === \"\";"); return fn() === true;
        }
      }
    ],
    hints: ["arr.forEach(function(n){ s += n; });", "for (const item of arr) { ... }"]
  },
  {
    id: 18,
    title: "【変数①】宣言と代入",
    description: "const / let の基本",
    content: "<p>変数は値に<strong>名前</strong>を付ける箱です。</p>\n<pre>const name = \"Taro\";  // あとから変えられない\nlet count = 0;        // あとから変えられる\ncount = 1;</pre>\n<div class=\"challenge-box\"><strong>問1</strong> const city = \"Osaka\" を宣言して log<br>\n<strong>問2</strong> let x = 10 のあと x = 20 にして log</div>",
    starterCode: "// 問1\n\n// 問2\n",
    solution: "const city = \"Osaka\";\nconsole.log(city);\nlet x = 10;\nx = 20;\nconsole.log(x);\n",
    explanation: "<p><strong>解説</strong></p><p>変えない値は const、変える値は let です。</p>",
    tests: [
      {
        description: "問1: city",
        run: function(code) {
          var fn = new Function(code + "; return city === \"Osaka\";"); return fn() === true;
        }
      },
      {
        description: "問2: x===20",
        run: function(code) {
          var fn = new Function(code + "; return x === 20;"); return fn() === true;
        }
      }
    ],
    hints: ["const city = \"Osaka\";", "let x = 10; x = 20;"]
  },
  {
    id: 19,
    title: "【変数②】複数の変数と計算",
    description: "変数同士の計算",
    content: "<pre>const a = 10;\nconst b = 3;\nconst sum = a + b;\nconst product = a * b;</pre>\n<div class=\"challenge-box\"><strong>問1</strong> price=1000, tax=0.1 から taxAmount = price * tax を作る<br>\n<strong>問2</strong> total = price + taxAmount を log</div>",
    starterCode: "const price = 1000;\nconst tax = 0.1;\n// 問1: taxAmount\n\n// 問2: total を log\n",
    solution: "const price = 1000;\nconst tax = 0.1;\nconst taxAmount = price * tax;\nconst total = price + taxAmount;\nconsole.log(total);\n",
    explanation: "<p><strong>解説</strong></p><p>計算結果も変数に入れられます。</p>",
    tests: [
      {
        description: "問1: taxAmount",
        run: function(code) {
          var fn = new Function(code + "; return taxAmount === 100;"); return fn() === true;
        }
      },
      {
        description: "問2: total",
        run: function(code) {
          var fn = new Function(code + "; return total === 1100;"); return fn() === true;
        }
      }
    ],
    hints: ["const taxAmount = price * tax;", "const total = price + taxAmount;"]
  },
  {
    id: 20,
    title: "【変数③】文字列の組み立て",
    description: "テンプレートと連結",
    content: "<pre>const name = \"Hanako\";\nconst msg = \"Hello, \" + name;\nconst msg2 = `Hello, ${name}`;</pre>\n<div class=\"challenge-box\"><strong>問1</strong> first=\"Ada\", last=\"Lovelace\" から fullName を作る（空白区切り）<br>\n<strong>問2</strong> label = fullName + \" is a programmer\" を返す関数 makeLabel()</div>",
    starterCode: "const first = \"Ada\";\nconst last = \"Lovelace\";\n// 問1: fullName\n\nfunction makeLabel() {\n  // 問2\n}\n\nconsole.log(fullName);\nconsole.log(makeLabel());\n",
    solution: "const first = \"Ada\";\nconst last = \"Lovelace\";\nconst fullName = first + \" \" + last;\nfunction makeLabel() {\n  return fullName + \" is a programmer\";\n}\nconsole.log(fullName);\nconsole.log(makeLabel());\n",
    explanation: "<p><strong>解説</strong></p><p>文字列は + でつなげます。</p>",
    tests: [
      {
        description: "問1: fullName",
        run: function(code) {
          var fn = new Function(code + "; return fullName === \"Ada Lovelace\";"); return fn() === true;
        }
      },
      {
        description: "問2: makeLabel",
        run: function(code) {
          var fn = new Function(code + "; return makeLabel() === \"Ada Lovelace is a programmer\";"); return fn() === true;
        }
      }
    ],
    hints: ["fullName = first + \" \" + last;", "return fullName + \" is a programmer\";"]
  },
  {
    id: 21,
    title: "【配列①】作る・読む",
    description: "インデックスは 0 から",
    content: "<pre>const fruits = [\"Apple\", \"Banana\", \"Cherry\"];\nfruits[0];      // \"Apple\"\nfruits.length;  // 3</pre>\n<div class=\"challenge-box\"><strong>問1</strong> getFirst(arr)<br>\n<strong>問2</strong> getLast(arr)</div>",
    starterCode: "function getFirst(arr) {\n}\n\nfunction getLast(arr) {\n}\n\nconsole.log(getFirst([\"a\", \"b\", \"c\"]));\nconsole.log(getLast([\"a\", \"b\", \"c\"]));\n",
    solution: "function getFirst(arr) {\n  return arr[0];\n}\nfunction getLast(arr) {\n  return arr[arr.length - 1];\n}\n",
    explanation: "<p><strong>解説</strong></p><p>最後の要素は length - 1 番目です。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {
          var fn = new Function(code + "; return getFirst([\"a\",\"b\"]) === \"a\";"); return fn() === true;
        }
      },
      {
        description: "問2",
        run: function(code) {
          var fn = new Function(code + "; return getLast([\"a\",\"b\",\"c\"]) === \"c\";"); return fn() === true;
        }
      }
    ],
    hints: ["return arr[0];", "return arr[arr.length - 1];"]
  },
  {
    id: 22,
    title: "【配列②】追加・結合（不変）",
    description: "元を変えずに新しい配列",
    content: "<pre>const a = [1, 2];\nconst b = [...a, 3];     // [1,2,3]\nconst c = [0, ...a];     // [0,1,2]\nconst d = a.concat([3]); // [1,2,3]</pre>\n<div class=\"challenge-box\"><strong>問1</strong> append(arr, v) 末尾追加（新配列）<br>\n<strong>問2</strong> prepend(arr, v) 先頭追加（新配列）</div>",
    starterCode: "function append(arr, v) {\n}\n\nfunction prepend(arr, v) {\n}\n\nconsole.log(append([1, 2], 3));\nconsole.log(prepend([2, 3], 1));\n",
    solution: "function append(arr, v) {\n  return [...arr, v];\n}\nfunction prepend(arr, v) {\n  return [v, ...arr];\n}\n",
    explanation: "<p><strong>解説</strong></p><p>スプレッド ... でコピーしてから足します。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {
          var fn = new Function(code + "; const a=[1]; const r=append(a,2); return JSON.stringify(r)===\"[1,2]\" && a.length===1;"); return fn() === true;
        }
      },
      {
        description: "問2",
        run: function(code) {
          var fn = new Function(code + "; return JSON.stringify(prepend([2,3],1))===\"[1,2,3]\";"); return fn() === true;
        }
      }
    ],
    hints: ["return [...arr, v];", "return [v, ...arr];"]
  },
  {
    id: 23,
    title: "【配列③】検索と切り出し",
    description: "includes / indexOf / slice",
    content: "<pre>const nums = [10, 20, 30, 40];\nnums.includes(20);  // true\nnums.indexOf(30);   // 2\nnums.slice(1, 3);   // [20, 30] 元は変わらない</pre>\n<div class=\"challenge-box\"><strong>問1</strong> has(arr, value) … includes 相当<br>\n<strong>問2</strong> take2(arr) … 先頭2つ（slice）</div>",
    starterCode: "function has(arr, value) {\n}\n\nfunction take2(arr) {\n}\n\nconsole.log(has([10, 20, 30], 20));\nconsole.log(take2([10, 20, 30, 40]));\n",
    solution: "function has(arr, value) {\n  return arr.includes(value);\n}\nfunction take2(arr) {\n  return arr.slice(0, 2);\n}\n",
    explanation: "<p><strong>解説</strong></p><p>slice は元の配列を変更しません。</p>",
    tests: [
      {
        description: "問1",
        run: function(code) {
          var fn = new Function(code + "; return has([10,20],20)===true && has([10,20],99)===false;"); return fn() === true;
        }
      },
      {
        description: "問2",
        run: function(code) {
          var fn = new Function(code + "; return JSON.stringify(take2([10,20,30,40]))===\"[10,20]\";"); return fn() === true;
        }
      }
    ],
    hints: ["return arr.includes(value);", "return arr.slice(0, 2);"]
  }
];

