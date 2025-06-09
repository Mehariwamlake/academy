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
            <div className="p-6 bg-green-100 text-green-800 rounded-lg shadow-md text-center">
                🎉 Your application has been submitted and is under review!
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
