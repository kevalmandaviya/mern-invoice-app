import React from "react";

export default function InvoiceForm({ data, onChange }) {

  return (
    <div className="bg-white p-5 rounded shadow mb-4">

      <h2 className="font-bold mb-3">
        Invoice Details
      </h2>

      <input
        className="border p-2 mb-2 w-full"
        placeholder="Invoice Number"
        value={data.invoiceNumber}
        onChange={(e) =>
          onChange("invoiceNumber", e.target.value)
        }
      />

      <input
        type="date"
        className="border p-2 mb-2 w-full"
        value={data.dueDate}
        onChange={(e) =>
          onChange("dueDate", e.target.value)
        }
      />

      <textarea
        className="border p-2 w-full"
        placeholder="Address"
        value={data.address}
        onChange={(e) =>
          onChange("address", e.target.value)
        }
      />

    </div>
  );
}