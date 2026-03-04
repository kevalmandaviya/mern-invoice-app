import React from "react";

export default function Toast({ msg, show }) {

  if (!show) return null;

  return (
    <div className="fixed bottom-5 right-5 bg-black text-white p-3 rounded">
      {msg}
    </div>
  );
}