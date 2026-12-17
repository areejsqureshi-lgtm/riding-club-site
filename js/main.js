
// メニューの設定
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

// 最初の鍵データ
const initialKeys = [
  {
    id: 1,
    name: "クラブハウスの鍵",
    status: "available",
    person: "佐藤花子",
    date: "2026/12/15 17:00"
  },
  {
    id: 2,
    name: "用具庫の鍵",
    status: "borrowed",
    person: "山田太郎",
    date: "2026/12/16 10:00"
  },
  {
    id: 3,
    name: "ロッカーの鍵",
    status: "available",
    person: "田中花子",
    date: "2026/12/14 16:30"
  },
  {
    id: 4,
    name: "厩舎の鍵",
    status: "borrowed",
    person: "鈴木一郎",
    date: "2026/12/16 13:00"
  }
];

// ブラウザから保存済みデータを読み込む
function loadKeys() {
  const savedKeys = localStorage.getItem("clubKeys");

  if (savedKeys) {
    try {
      return JSON.parse(savedKeys);
    } catch (error) {
      return initialKeys.map(key => ({ ...key }));
    }
  }

  return initialKeys.map(key => ({ ...key }));
}

let keys = loadKeys();

// データをブラウザに保存する
function saveKeys() {
  localStorage.setItem("clubKeys", JSON.stringify(keys));
}

// 現在の日時を取得する
function getCurrentDate() {
  const now = new Date();

  return now.getFullYear() + "/" +
    String(now.getMonth() + 1).padStart(2, "0") + "/" +
    String(now.getDate()).padStart(2, "0") + " " +
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0");
}

// 鍵カードを表示する
function displayKeys() {
  const keyList = document.querySelector("#key-list");

  if (!keyList) return;

  // 前の表示を消す
  keyList.innerHTML = "";

  keys.forEach((key) => {
    const keyCard = document.createElement("div");
    keyCard.classList.add("key-card");

    const keyName = document.createElement("h3");
    keyName.textContent = key.name;

    const isBorrowed = key.status === "borrowed";

    const keyStatus = document.createElement("p");
    keyStatus.textContent = isBorrowed
      ? "貸出状況：貸出中"
      : "貸出状況：貸出可能";

    const personInfo = document.createElement("p");
    personInfo.textContent = isBorrowed
      ? "借りている人：" + key.person
      : "最後に返却した人：" + key.person;

    const dateInfo = document.createElement("p");
    dateInfo.textContent = isBorrowed
      ? "貸出日時：" + key.date
      : "最後の返却日時：" + key.date;

    // 貸出・返却ボタン
    const actionButton = document.createElement("button");
    actionButton.textContent = isBorrowed ? "返却する" : "貸出する";

    actionButton.addEventListener("click", () => {
      const action = isBorrowed ? "返却" : "貸出";

      const person = prompt(action + "する人の名前を入力してください");

      if (person === null || person.trim() === "") {
        alert("名前を入力してください。");
        return;
      }

      key.person = person.trim();
      key.date = getCurrentDate();

      key.status = isBorrowed ? "available" : "borrowed";

      saveKeys();
      displayKeys();
    });

    keyCard.appendChild(keyName);
    keyCard.appendChild(keyStatus);
    keyCard.appendChild(personInfo);
    keyCard.appendChild(dateInfo);
    keyCard.appendChild(actionButton);

    keyList.appendChild(keyCard);
  });
}

// 初期状態に戻す
const resetButton = document.querySelector("#reset-keys");

if (resetButton) {
  resetButton.addEventListener("click", () => {
    const result = confirm("鍵の状態を最初のデータに戻しますか？");

    if (result) {
      keys = initialKeys.map(key => ({ ...key }));
      saveKeys();
      displayKeys();
    }
  });
}

// メニューの操作
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

// 最初の表示
displayKeys();
