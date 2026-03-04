export default function InvoicePreview({items,subtotal,total}){

  return(

    <div className="card">

      <h3>Invoice Preview</h3>

      <table>

        <thead>

          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Total</th>
          </tr>

        </thead>

        <tbody>

          {items.map(item=>(

            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>${item.rate}</td>
              <td>${item.qty * item.rate}</td>
            </tr>

          ))}

        </tbody>

      </table>

      <br/>

      <p>Subtotal: ${subtotal}</p>
      <h3>Total: ${total}</h3>

    </div>

  )

}