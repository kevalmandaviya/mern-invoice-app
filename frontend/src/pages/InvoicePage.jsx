import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import InvoiceForm from "../components/InvoiceForm";
import InvoiceItems from "../components/InvoiceItems";
import InvoicePreview from "../components/InvoicePreview";


export default function InvoicePage() {

    const [formData, setFormData] = useState({
        invoiceNumber: "INV001",
        dueDate: "",
        address: ""
    });

    const [items, setItems] = useState([
        { id: 1, name: "Web Design", qty: 2, rate: 500 }
    ]);

    const subtotal = items.reduce(
        (acc, i) => acc + i.qty * i.rate,
        0
    );

    const total = subtotal;

    const addItem = () => {
        setItems([
            ...items,
            { id: Date.now(), name: "", qty: 1, rate: 0 }
        ]);
    };

    const changeItem = (index, field, value) => {

        const updated = [...items];
        updated[index][field] = value;

        setItems(updated);
    };

    const removeItem = (index) => {

        setItems(
            items.filter((_, i) => i !== index)
        );

    };

    return (

        <div className="app">

            <Sidebar />

            <div className="main">

                <Topbar />

                <div className="content">

                    <div className="invoice-grid">

                        <div>

                            <InvoiceForm
                                data={formData}
                                onChange={(k, v) => setFormData({ ...formData, [k]: v })}
                            />

                            <InvoiceItems
                                items={items}
                                onItemChange={changeItem}
                                onAddItem={addItem}
                                onRemoveItem={removeItem}
                            />

                        </div>

                        <InvoicePreview
                            items={items}
                            subtotal={subtotal}
                            total={total}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
}