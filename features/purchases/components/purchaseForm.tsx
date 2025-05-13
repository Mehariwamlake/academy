'use client'

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Input } from "@/components/ui/input"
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

type PurchaseFormProps = {
    price: number
    userId: string
    productId: string
    onSuccess?: () => void
}

export function PurchaseForm({
    price,
    userId,
    productId,
    onSuccess
}: PurchaseFormProps) {
    const [isSubmitted, setIsSubmitted] = useState(false)
    const form = useForm<z.infer<typeof purchasePendingSchema>>({
        resolver: zodResolver(purchasePendingSchema),
        defaultValues: {
            price,
            userId,
            productId,
            trx: "",
        },
    })

    useEffect(() => {
        form.setValue("price", price)
        form.setValue("userId", userId)
        form.setValue("productId", productId)
    }, [price, userId, productId, form])

    async function onSubmit(values: z.infer<typeof purchasePendingSchema>) {
        if (isSubmitted) return // prevent double submit

        const valuesWithStatus = { ...values, status: "pending" }

        try {
            const response = await fetch("/api/createPurchasePending", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(valuesWithStatus),
            })

            const data = await response.json()

            if (data?.success) {
                setIsSubmitted(true)
                actionToast({ actionData: data })
                onSuccess?.()
            } else {
                actionToast({
                    actionData: { error: true, message: data?.message || "Purchase failed" }
                })
            }
        } catch (error) {
            console.error("Error during purchase:", error)
            actionToast({
                actionData: { error: true, message: "Something went wrong" }
            })
        }
    }

    return (
        <Form {...form}>
            {isSubmitted ? (
                <div className="text-green-600 font-semibold">
                    ✅ Your payment was submitted successfully.
                    we will verfiy it after 24hr. if your purchase is not verfiy after 24hr please contact us using our telegram communty.
                </div>
            ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-6 flex-col">
                    <p>
                        To complete your purchase, please transfer the payment via Telebirr to the number +251-936-977-299 (Name: Amlake).
                        After the transfer, enter your transaction number below and submit the form to confirm your payment.
                    </p>
                    <p>Price: <strong>{price} Birr</strong></p>
                    <p>Payment Method: <strong>Telebirr</strong></p>
                    <p>Send to: <strong>+251-936-977-299</strong></p>
                    <p>Name: <strong>Amlake</strong></p>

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
                        <Button type="submit" disabled={isSubmitted}>
                            Submit
                        </Button>
                    </div>
                </form>
            )}
        </Form>
    )
}
