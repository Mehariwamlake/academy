'use client'

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { scholarSchema } from "../schemas/scholar";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectContent,
} from "@/components/ui/select";
import { interstedPrograms, scheduleOptions } from "@/drizzle/schema";
import { createScholar } from "../actions/scholar";
import { actionToast } from "@/hooks/use-toast";
import { sendEmailApply } from "@/features/home/actions/sendEmailApply";

export function ScholarForm({
    scholar,
    onSuccess,
}: {
    scholar?: {
        id: string;
        name: string;
        PhoneNumber: string;
        Email: string;
        interstedProgram: typeof interstedPrograms[number];
        schedule: typeof scheduleOptions[number];
    };
    onSuccess?: () => void;
}) {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<z.infer<typeof scholarSchema>>({
        resolver: zodResolver(scholarSchema),
        defaultValues: scholar ?? {
            name: "",
            PhoneNumber: "",
            email: "",
            interstedProgram: undefined,
            schedule: undefined,
        },
    });

    async function onSubmit(values: z.infer<typeof scholarSchema>) {
        const data = await createScholar(values);
        actionToast({ actionData: data });

        if (!data.error) {
            setIsSubmitted(true);
            if (onSuccess) onSuccess();

            // 📨 Send email notification
            const formData = new FormData();
            formData.append("user_email", values.email);
            formData.append("user_message", `.\nPhone: ${values.PhoneNumber}\nInterested in: ${values.interstedProgram}\nSchedule: ${values.schedule}`);
            formData.append("user_name", values.name);

            try {
                await sendEmailApply(formData);
            } catch (e) {
                console.error("Email sending failed:", e);


            }
        }
    }



    // ✅ Show message after submission
    if (isSubmitted) {
        return (
            <div className="max-w-xl mx-auto bg-white shadow-lg rounded-lg p-6 text-gray-800 space-y-6">
                {/* Logo */}
                <img
                    src="https://techvision.edu.et/logo.png"
                    alt="Tech Vision Logo"
                    style={{ width: "140px", margin: "0 auto" }}
                />

                {/* Intro */}
                <h2 className="text-2xl font-bold text-center text-green-600">
                    🎓 Tech Vision Coding Bootcamp Application Received!
                </h2>

                <p className="text-center text-sm text-gray-600">
                    Thank you for applying to our online and in-person coding bootcamp. To confirm your spot,
                    please follow the next steps.
                </p>

                {/* Payment Instructions */}
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="font-medium mb-1">✅ Step 1: Send 1000 Birr via Telebirr</p>
                    <p>
                        Transfer to: <strong>0936977299</strong>
                    </p>
                </div>

                {/* Telegram Instructions */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="font-medium mb-1">✅ Step 2: Send Screenshot on Telegram</p>
                    <p>
                        After payment, send your screenshot to our Telegram:{" "}
                        <a
                            href="https://t.me/TechVisioncode"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                        >
                            @TechVisioncode
                        </a>
                    </p>
                </div>

                {/* Final Note */}
                <p className="text-sm text-center text-gray-600">
                    Once we confirm your payment, we’ll finalize your enrollment and send further instructions.
                </p>

                {/* Amharic Version */}
                <div className="pt-4 border-t text-sm text-gray-700">
                    <h3 className="font-semibold text-green-700 mb-2">በአማርኛ፡</h3>
                    <p>
                        ለቦትካም መመዝገብዎ እናመሰግናለን። ቦታዎን ለማረጋገጥ፣
                        <strong> 1000 ብር </strong> ወደ <strong>0936977299</strong> በቴሌቢር ይላኩ።
                        ከዚህ በኋላ የመክፈያውን ስክሪንሾት ወደ ዚህ በቴሌግራም ይላኩ፦{" "}
                        <a
                            href="https://t.me/TechVisioncode"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                        >
                            @TechVisioncode
                        </a>
                    </p>
                </div>
            </div>
        );
    }


    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex gap-6 flex-col"
            >
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="PhoneNumber"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="interstedProgram"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Interested Program</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a program" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {interstedPrograms.map((status) => (
                                        <SelectItem key={status} value={status}>
                                            {status}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="schedule"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Schedule</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select schedule" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {scheduleOptions.map((status) => (
                                        <SelectItem key={status} value={status}>
                                            {status}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="self-end">
                    <Button disabled={form.formState.isSubmitting} type="submit">
                        {form.formState.isSubmitting ? "Submitting..." : "Submit"}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
