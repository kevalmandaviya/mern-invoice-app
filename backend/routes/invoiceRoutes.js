const express = require("express")
const router = express.Router()

const Invoice = require("../models/Invoice")
const InvoiceLine = require("../models/InvoiceLine")
const Payment = require("../models/Payment")

// GET invoice details
router.get("/invoices/:id", async (req, res) => {

    try {

        const invoice = await Invoice.findById(req.params.id)

        const lines = await InvoiceLine.find({
            invoiceId: req.params.id
        })

        const payments = await Payment.find({
            invoiceId: req.params.id
        })

        res.json({
            invoice,
            lines,
            payments,
            total: invoice.total,
            amountPaid: invoice.amountPaid,
            balanceDue: invoice.balanceDue
        })

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

})


// ADD payment
router.post("/invoices/:id/payments", async (req, res) => {

    try {

        const { amount } = req.body

        const invoice = await Invoice.findById(req.params.id)

        if (amount <= 0) {
            return res.status(400).json({ message: "Invalid amount" })
        }

        if (amount > invoice.balanceDue) {
            return res.status(400).json({ message: "Overpayment not allowed" })
        }

        const payment = new Payment({
            invoiceId: req.params.id,
            amount
        })

        await payment.save()

        invoice.amountPaid += amount
        invoice.balanceDue -= amount

        if (invoice.balanceDue === 0) {
            invoice.status = "PAID"
        }

        await invoice.save()

        res.json({ message: "Payment added successfully" })

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

})


// ARCHIVE invoice
router.post("/invoices/archive/:id", async (req, res) => {

    try {

        const invoice = await Invoice.findById(req.params.id)

        invoice.isArchived = true

        await invoice.save()

        res.json({ message: "Invoice archived" })

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

})


// RESTORE invoice
router.post("/invoices/restore/:id", async (req, res) => {

    try {

        const invoice = await Invoice.findById(req.params.id)

        invoice.isArchived = false

        await invoice.save()

        res.json({ message: "Invoice restored" })

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

})

// CREATE TEST INVOICE
router.get("/create-test", async (req, res) => {

    try {

        const invoice = new Invoice({
            invoiceNumber: "INV-001",
            customerName: "Rahul Sharma",
            issueDate: new Date(),
            dueDate: new Date(),
            total: 1000,
            amountPaid: 0,
            balanceDue: 1000
        })

        await invoice.save()

        res.json(invoice)

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

})

router.post("/invoices/:id/line", async (req, res) => {

    try {

        const { description, quantity, unitPrice } = req.body

        const lineTotal = quantity * unitPrice

        const line = new InvoiceLine({
            invoiceId: req.params.id,
            description,
            quantity,
            unitPrice,
            lineTotal
        })

        await line.save()

        res.json(line)

    } catch (err) {
        res.status(500).json({ error: err.message })
    }

})

module.exports = router