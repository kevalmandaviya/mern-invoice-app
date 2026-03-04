import AddItemRow from "./AddItemRow"

export default function InvoiceItems({items,onItemChange,onAddItem,onRemoveItem}){

  return(

    <div className="card">

      <h3>Invoice Items</h3>

      {items.map((item,index)=>(

        <AddItemRow
          key={item.id}
          item={item}
          index={index}
          onChange={onItemChange}
          onRemove={onRemoveItem}
        />

      ))}

      <button
        className="add-btn"
        onClick={onAddItem}
      >
        Add Item
      </button>

    </div>

  )

}