'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { z } from "zod"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { actionToast } from "@/hooks/use-toast"
import { purchasePendingSchema } from "../schema/purchaseSchema"
import { createPurchasePending } from "../actions/purchasePending"

export function PurchaseForm({
    price,
    userId,
    productId,
    onSuccess
}: {
    price: number;
    userId: string;
    productId: string;
    onSuccess?: () => void;
}) {
    const form = useForm<z.infer<typeof purchasePendingSchema>>({
        resolver: zodResolver(purchasePendingSchema),
        defaultValues: {
            price, 
            userId,
            productId,
            trx: "", // User enters this
        },
    });

    async function onSubmit(values: z.infer<typeof purchasePendingSchema>) {
        try {
            const data = await createPurchasePending(values);
    
            console.log("Purchase response:", data); // Debugging
    
            // Handle response properly
            if (data?.success) {
                actionToast({ actionData: data });
                if (onSuccess) onSuccess();
            } else {
                actionToast({ actionData: { error: true, message: "Purchase failed" } });
            }
        } catch (error) {
            console.error("Error during purchase:", error);
            actionToast({ actionData: { error: true, message: "Something went wrong" } });
        }
    }
    

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-6 flex-col">

                {/* Display Payment Info (Read-Only) */}
                <p>Price: <strong>{price} Birr</strong></p>
                <p>Payment Method: <strong>Telebirr</strong></p>
                <p>Send to: <strong>+251XXXXXXXXX</strong></p>
                
                {/* Hidden Fields */}
                <input type="hidden" {...form.register("price")} />
                <input type="hidden" {...form.register("userId")} />
                <input type="hidden" {...form.register("productId")} />

                {/* Transaction Number Input */}
                <FormField
                    control={form.control}
                    name="trx"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Transaction No</FormLabel>
                            <FormControl>
                                <Input {...field} placeholder="Enter your Telebirr transaction number" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="self-end">
                    <Button disabled={form.formState.isSubmitting} type="submit">
                        Submit
                    </Button>
                </div>

            </form>
        </Form>
    );
}
