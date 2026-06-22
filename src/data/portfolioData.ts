import pachinkoImg from "../assets/pachinko-app.png";
import todoImg from "../assets/todo-app.png";
import customerImg from "../assets/customer.png";
import fastapiImg from "../assets/fastapi.png";

export const skills = [
  {
    name: "React",
    icon: "⚛",
    text: "コンポーネントベースで画面を構築できます。",
  },
  {
    name: "TypeScript",
    icon: "TS",
    text: "型を意識した実装を学習しています。",
  },
  {
    name: "Python",
    icon: "🐍",
    text: "FastAPIを使ったAPI開発を経験しています。",
  },
  {
    name: "AWS",
    icon: "aws",
    text: "サーバレス構成を中心に学習しています。",
  },
  {
    name: "Git",
    icon: "⌘",
    text: "基本的なバージョン管理ができます。",
  },
];

export const works = [
  {
    no: "01",
    title: "収支管理アプリ",
    image: pachinkoImg,
    description: "収支データを登録・集計・分析し、グラフで可視化できるWebアプリ。",
    features: [
      "収支の登録・編集・削除",
      "収支履歴の一覧表示",
      "カテゴリ別集計・グラフ表示",
      "検索・絞り込み機能",
    ],
    tags: ["React", "TypeScript", "Recharts", "localStorage"],
    status: "Completed",
    type: "dashboard",
  },
  {
    no: "02",
    title: "ToDoアプリ",
    image: todoImg,
    description: "タスクの登録・編集・削除ができるシンプルなタスク管理アプリ。",
    features: [
      "タスクの追加・編集・削除",
      "完了/未完了の切り替え",
      "フィルタ機能",
      "データの永続化",
    ],
    tags: ["FastAPI", "SQLite", "JavaScript", "HTML / CSS"],
    status: "Completed",
    type: "todo",
  },
  {
    no: "03",
    title: "顧客管理システム",
    image: customerImg,
    description: "顧客情報を管理するサーバレス構成のWebアプリ。",
    features: [
      "顧客の登録・検索・更新・削除",
      "一覧表示・詳細表示",
      "検索機能",
      "データのクラウド保存",
    ],
    tags: ["React", "AWS Lambda", "API Gateway", "DynamoDB"],
    type: "customer",
  },
  {
    no: "04",
    title: "AWS×Pythonアプリ",
    image: fastapiImg,
    description: "FastAPIとRDSを利用したデータ管理アプリ。",
    features: [
      "データの登録・取得・更新・削除",
      "データ一覧表示",
      "カテゴリ別の検索",
      "RDSへのデータ保存",
    ],
    tags: ["FastAPI", "Python", "RDS", "Docker"],
    status: "In Progress",
    type: "api",
  },
];