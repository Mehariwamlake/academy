
import { PurchaseForm } from "@/features/purchases/components/purchaseForm";


export default function PurchasePendingPage() {

    return (
        <div className="purchase-page">
            <h1>Purchase Product</h1>
            <div className="product-info">
                <h2>Product Name</h2>
                <p>Price: 1000 Birr</p>
                <p>
                    To purchase, please send 1000 Birr via Telebirr to the following
                    number: <strong>+251XXXXXXXXX</strong>.
                </p>
                <p>Once the payment is complete, please enter the transaction number below:</p>
            </div>

            <PurchaseForm price={0} userId={""} productId={""} />
        </div>
    );
}
