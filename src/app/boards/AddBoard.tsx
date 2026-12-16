'use client'

import { createBoard } from "../actions";
import InlineCreateForm from "../components/InlineCreateForm";

export default function AddBoard() {
  return (
    <InlineCreateForm
      buttonLabel="+ Создать доску"
      placeholder="Название доски..."
      onSave={(title) => createBoard(title)}
    />
  );
}
