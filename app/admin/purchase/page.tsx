'use client';

import { useEffect, useState } from "react";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { fetchPendingPurchases } from "@/features/purchases/db/purchases";
import { Button } from "@/components/ui/button";

// ✅ Define the type for purchases
type Purchase = {
    id: string;
    price: number;
    userId: string;
    productId: string;
    trx: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
};

async function verifyPurchase(purchaseId: string, userId: string, productId:string,) {
    const response = await fetch("/api/webhook/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ purchaseId, userId, productId }),
    });

    if (response.ok) {
        alert("Purchase verified successfully!");
        window.location.reload(); // Refresh the table
    } else {
        alert("Failed to verify purchase.");
    }
}
export default function PendingPurchases() {
    const [purchases, setPurchases] = useState<Purchase[]>([]); // ✅ Use type Purchase[]

    useEffect(() => {
        async function loadPurchases() {
            const data: Purchase[] = await fetchPendingPurchases(); // ✅ Ensure fetched data is typed
            setPurchases(data);
        }
        loadPurchases();
    }, []);

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Pending Purchases</h2>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Transaction No</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {purchases.map((purchase) => (
                        <TableRow key={purchase.id}>
                            <TableCell>{purchase.userId}</TableCell>
                            <TableCell>{purchase.productId}</TableCell>
                            <TableCell>{purchase.price} Birr</TableCell>
                            <TableCell>{purchase.trx}</TableCell>
                            <TableCell>{purchase.status}</TableCell>
                            <TableCell>
                                <Button onClick={() => verifyPurchase(purchase.id, purchase.userId, purchase.productId)} disabled={purchase.status === "verified"}>
                                    Verify
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
