# 鈴蘭の剣 DBサイト 仕様書

## 概要
ゲーム「鈴蘭の剣」の攻略DBサイト

## 技術スタック
- **フレームワーク**: Next.js（SSG - Static Site Generation）
- **UIライブラリ**: MUI（Material-UI）
- **デプロイ先**: Netlify
- **データ管理**: ローカルJSONファイル
- **テーマ**: ライト固定
- **レスポンシブ**: スマホ対応必須

---

## データ構造

### 1. キャラクター (`data/characters.json`)

```json
{
  "id": "character_id",
  "name": "キャラ名",
  "rarity": "レジェンド | エピック | レア | コモン",
  "class": "ブレイカー | ディフェンダー | アサルター | ウォッチャー | デストロイヤー",
  "factions": ["法皇国", "鈴蘭の剣"],
  "weaponType": "剣 | 槍 | 杖 | 弓",
  "speed": 100,
  "maxLevel": 60,
  "maxRank": 13,
  "starLevel": { "min": 1, "max": 5 },
  "en": 5,
  "images": {
    "full": "/images/characters/xxx_full.png",
    "icon": "/images/characters/xxx_icon.png"
  },
  "youtubeUrl": "https://youtube.com/...",
  "skillTreeLeft": "剣を執る",
  "skillTreeRight": "真心",
  "personalities": [...],
  "initialSkills": [...],
  "skillTree": [...],
  "exSkills": [...]
}
```

#### 個性 (personalities)
```json
{
  "name": "個性名",
  "unlockStar": 1,
  "effects": {
    "1": "効果説明（星1）",
    "3": "効果説明（星3）",
    "5": "効果説明（星5）"
  }
}
```

#### 初期スキル (initialSkills)
```json
{
  "name": "スキル名",
  "type": "通常攻撃 | リアクション | 魔法ダメージ | 物理ダメージ | 支援 | パッシブ | 選択 | 陣営オーラ | オーラ",
  "targetType": "単体 | 範囲",
  "attributes": ["貫通あり"],
  "description": "効果説明（[[用語]]対応）",
  "cost": 0,
  "cooldown": 0
}
```

#### スキルツリー (skillTree)
```json
{
  "rank": 1,
  "left": {
    "name": "スキル名",
    "type": "...",
    "targetType": "...",
    "attributes": [],
    "description": "...",
    "cost": 2,
    "cooldown": 3
  },
  "right": {
    "name": "スキル名"
  }
}
```

#### EXスキル (exSkills)
```json
{
  "type": "generic | unique",
  "skillId": "generic_skill_id",
  "name": "固有スキル名",
  "description": "...",
  "effects": {
    "1": "効果（強化レベル1）",
    "2": "効果（強化レベル2）",
    "3": "効果（強化レベル3）"
  }
}
```

### 2. 装備 (`data/equipments.json`)

```json
{
  "id": "equipment_id",
  "name": "装備名",
  "type": "剣 | 槍 | 杖 | 弓 | 装具",
  "rarity": "レジェンド | エピック | レア | コモン",
  "images": {
    "full": "/images/equipments/xxx.png",
    "icon": "/images/equipments/xxx_icon.png"
  },
  "skill": {
    "name": "スキル名",
    "effects": {
      "1": "効果（星1）",
      "3": "効果（星3）",
      "5": "効果（星5）"
    }
  }
}
```

### 3. 汎用EXスキル (`data/genericExSkills.json`)
```json
{
  "id": "generic_skill_id",
  "name": "汎用スキル名",
  "description": "...",
  "effects": {
    "1": "効果（強化レベル1）",
    "2": "効果（強化レベル2）",
    "3": "効果（強化レベル3）"
  }
}
```

### 4. 用語集 (`data/glossary.json`)
```json
{
  "着火": {
    "name": "着火",
    "description": "効果の説明..."
  }
}
```

### 5. 陣営マスタ (`data/factions.json`)
```json
[
  "法皇国",
  "鈴蘭の剣",
  "漂泊者",
  "騎士連合",
  "ウィルダ",
  "イリヤ",
  "疾走如風",
  "列陣如林",
  "侵略如火",
  "不動如山",
  "緋色の夜",
  "時空の旅人"
]
```

---

## ページ構成（MVP）

### トップページ (`/`)
- サイト紹介（暫定）
- キャラクター一覧へのリンク
- 装備一覧へのリンク

### キャラクター一覧 (`/characters`)
- カード形式で一覧表示（アイコン、名前、レアリティ、クラス）
- フィルター機能
  - クラス
  - レアリティ
  - 陣営
  - 武器種類

### キャラクター詳細 (`/characters/[id]`)
- 基本情報（画像、名前、レアリティ、クラス、陣営、武器種類、スピード）
- 個性一覧（星レベル別効果）
- 初期スキル
- スキルツリー（左右の選択肢を表示）
- EXスキル
- YouTube動画（ある場合のみ）
- スキル説明内の[[用語]]はツールチップで表示

### 装備一覧 (`/equipments`)
- カード形式で一覧表示
- フィルター機能
  - 武器種類
  - レアリティ

### 装備詳細 (`/equipments/[id]`)
- 基本情報（画像、名前、種類、レアリティ）
- スキル（星レベル別効果）

---

## 画像管理

```
public/
  images/
    characters/
      [id]_full.png    # 1枚絵（大）
      [id]_icon.png    # アイコン
      default_full.png # デフォルト
      default_icon.png
    equipments/
      [id].png
      [id]_icon.png
      default.png
      default_icon.png
```

---

## 今後の拡張予定
- タロット機能追加
