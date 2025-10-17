import type { ChangeEvent, FC } from "react";
import { useState, useCallback } from "react";
import styled from "styled-components";
import { MemoList } from "./components/MemoList";
import { useMemoList } from "./hooks/useMemoList";

export const App: FC = () => {
  const [text, setText] = useState<string>("");
  const { memos, addMemo, deleteMemo } = useMemoList();

  const onChangeText = (e: ChangeEvent<HTMLInputElement>) =>
    setText(e.target.value);

  const onClickAdd = () => {
    addMemo(text);
    setText("");
  };

  const onClickDelete = useCallback(
    (index: number) => {
      deleteMemo(index);
    },
    [deleteMemo]
  );

  return (
    <div>
      <h1>メモアプリ</h1>
      <input type="text" value={text} onChange={onChangeText} />
      <SButton onClick={onClickAdd}>追加</SButton>
      <MemoList memos={memos} onClickDelete={onClickDelete} />
    </div>
  );
};

const SButton = styled.button`
  margin-left: 16px;
`;
