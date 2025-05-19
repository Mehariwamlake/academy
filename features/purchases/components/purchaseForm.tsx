'use client';

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { actionToast } from "@/hooks/use-toast";
import { purchasePendingSchema } from "../schema/purchaseSchema";
import Link from "next/link";
import { Users } from "lucide-react";

type PurchaseFormProps = {
    price: number;
    userId: string;
    productId: string;
    onSuccess?: () => void;
};

export function PurchaseForm({
    price,
    userId,
    productId,
    onSuccess
}: PurchaseFormProps) {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof purchasePendingSchema>>({
        resolver: zodResolver(purchasePendingSchema),
        defaultValues: {
            price,
            userId,
            productId,
            trx: "",
        },
    });

    useEffect(() => {
        form.setValue("price", price);
        form.setValue("userId", userId);
        form.setValue("productId", productId);
    }, [price, userId, productId, form]);

    async function onSubmit(values: z.infer<typeof purchasePendingSchema>) {
        if (isSubmitted || isLoading) return;

        const valuesWithStatus = { ...values, status: "pending" };

        try {
            setIsLoading(true);

            const response = await fetch("/api/createPurchasePending", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(valuesWithStatus),
            });

            const data = await response.json();

            if (data?.success) {
                setIsSubmitted(true);
                actionToast({ actionData: data });
                onSuccess?.();
            } else {
                actionToast({
                    actionData: { error: true, message: data?.message || "Purchase failed" },
                });
            }
        } catch (error) {
            console.error("Error during purchase:", error);
            actionToast({
                actionData: { error: true, message: "Something went wrong" },
            });
        } finally {
            setIsLoading(false);
        }
    }



    return (
        <div className="max-w-xl mx-auto p-6 bg-white dark:bg-zinc-900 shadow-xl rounded-2xl border border-muted items-center ml-8 mr-8">
            <h2 className="text-2xl font-semibold mb-2 text-center text-zinc-800 dark:text-white">🛒 Complete Your Purchase</h2>
            <p className="text-muted-foreground text-center mb-6">
                Follow the instructions below to confirm your payment.
            </p>

            {isSubmitted ? (
                <div className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 p-4 rounded-lg font-medium text-center">
                    ✅ Your payment was submitted successfully. <br />
                    We will verify it within 24 hours. If not verified, please contact us via our Telegram community.

                    <Link href="https://t.me/Techvision_eth">
                            <button
                              className="inline-flex items-center justify-center overflow-hidden text-sm font-medium text-white rounded-md px-6 py-2.5 bg-gradient-to-r from-cyan-500 via-cyan-600 to-cyan-700 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-700/40 transition-all duration-300"
                            >
                             <Users/> Join Our Community
                            </button>
                          </Link>
                </div>
            ) : (
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-200 rounded-lg p-4 space-y-2">
                            <p><strong>Price:</strong> {price} Birr</p>
                            <p><strong>Payment Method:</strong> Telebirr</p>
                            <p><strong>Send to:</strong> +251-936-977-299</p>
                            <p><strong>Name:</strong> Amlake</p>
                        </div>

                        <FormField
                            control={form.control}
                            name="trx"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-zinc-700 dark:text-white">Telebirr Transaction Number</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder="E.g CED1AJ9CJ7"
                                            className="focus:ring-2 focus:ring-blue-500"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="text-right">
                            <Button
                                type="submit"
                                disabled={isSubmitted || isLoading}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z" />
                                        </svg>
                                        Submitting...
                                    </div>
                                ) : (
                                    "Submit"
                                )}
                            </Button>

                        </div>
                    </form>
                </Form>
            )}
        </div>
    );
}
