import React from "react";
import { Icons } from "../icons/Icons";

export default function AddItemRow({ item, index, onChange, onRemove }) {

  const total = item.qty * item.rate;

  return (
    <div className="grid grid-cols-5 gap-2 mb-2">

      <input
        className="border p-2"
        placeholder="Item name"
        value={item.name}
        onChange={(e) => onChange(index, "name", e.target.value)}
      />

      <input
        type="number"
        className="border p-2"
        value={item.qty}
        onChange={(e) => onChange(index, "qty", e.target.value)}
      />

      <input
        type="number"
        className="border p-2"
        value={item.rate}
        onChange={(e) => onChange(index, "rate", e.target.value)}
      />

      <div className="p-2">
        ${total}
      </div>

      <button onClick={() => onRemove(index)}>
        <Icons.trash />
      </button>

    </div>
  );
}