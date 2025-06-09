'use server'

import { Resend } from 'resend';
import * as React from 'react';
import { ApplyEmail } from '@/components/emailTemplet/applyEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmailApply = async (formData: FormData) => {
    const senderEmail = formData.get('user_email');
    const message = formData.get('user_message');
    const name = formData.get('user_name');

    if (!message || typeof message !== 'string') {
        return { error: "invalid message" };
    }
    if (!senderEmail || typeof senderEmail !== 'string') {
        return { error: "invalid email" };
    }
    if (!name || typeof name !== 'string') {
        return { error: "invalid name" };
    }

    try {
        const data = await resend.emails.send({
            from: 'TechVision <onboarding@resend.dev>', // replace with a verified sender domain
            to: senderEmail, // or your own admin/test email
            subject: `Confirm Your Seat – Pay via Telebirr Now`,
            replyTo: senderEmail,
            react: ApplyEmail({
                firstName: name,
                email: senderEmail,
                message: message,
            }) as React.ReactElement,
        });

        return data;
    } catch (error) {
        console.error('Failed to send email:', error);
        return { error: 'Failed to send email' };
    }
};
