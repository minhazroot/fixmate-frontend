import {money,type Payment} from './data';
// Browser print-to-PDF; only show an invoice for a stored paid record.
// No payment is created by printing.
export function printInvoice(payment:Payment){
 const w=window.open('','_blank','width=800,height=680');if(!w)return false;
 const d=w.document;d.title='FixMate invoice';const style=d.createElement('style');style.textContent='body{font:16px Arial;color:#173444;margin:48px}h1{color:#087f80}dt{font-weight:bold;margin-top:20px}dd{margin:4px 0}footer{margin-top:36px;color:#555}button{margin-top:25px;padding:12px 20px}@media print{button{display:none}}';d.head.append(style);
 const heading=d.createElement('h1');heading.textContent='FixMate — Payment invoice';d.body.append(heading);const dl=d.createElement('dl');for(const [label,value] of [['Service',payment.serviceTitle],['Customer',payment.customerName],['Technician',payment.technicianName],['Amount',money(payment.amount)],['Transaction',payment.transactionId],['Paid at',payment.paidAt]]){const dt=d.createElement('dt'),dd=d.createElement('dd');dt.textContent=label;dd.textContent=value;dl.append(dt,dd)}d.body.append(dl);const footer=d.createElement('footer');footer.textContent='Stripe test-mode receipt — no real money was charged.';d.body.append(footer);const button=d.createElement('button');button.textContent='Print / Save as PDF';button.onclick=()=>w.print();d.body.append(button);w.focus();return true
}
