# メモアプリ

## 概要

「モダン JavaScript の基本から始める React 実践の教科書」で学んだ内容を実装したメモアプリです。
React + TypeScript + styled-components の実装パターンを学習しました。

## 学んだこと

- カスタム Hook（useMemoList）の設計と活用
- Props の型定義（TypeScript）
- styled-components によるコンポーネント単位のスタイリング
- useCallback による最適化

## 実装機能

- メモの追加
- メモの削除
- リアルタイム表示

## 技術スタック

- React 18
- TypeScript
- styled-components
- Vite

## 難しかったこと・つまずいた点

- **カスタムフックの仕組み**が最初よく分からず、`App.tsx`と`useMemoList.ts`の役割を整理するのに苦労した。  
  → 「状態を共有する仕組み」だと理解してから、コードのつながりが見えるようになった。
- **TypeScript の型定義**　`useCallback`の必要性がピンとこなかった、ジェネリクス型の使い方を理解するのにつまづいた。
- styled-components でのスタイリングも CSS とは少し書き方が違うため、 最初は構文ミスで何度かエラーになった。

## 今後の課題・目標

- **カスタムフック**をより深く理解し、状況に応じて自分で設計・活用できるようにする。
- **TypeScript の型定義**を意識的に使い分けられるようにする。
- **React の再レンダリングやメモ化の仕組み**をもう一段深く理解し、パフォーマンスを意識した書き方を身にする。
- **CSS の書き方**styled-components 以外の CSS も使いこなし、機能だけでなく UI 面でも完成度の高いアプリを作れるようする。

##　スクリーンショット
![アプリのスクリーンショット](./static/images/screenshot.png)
