'use server'

import { Resend } from 'resend';
import * as React from 'react';
import { ContactUsEmail } from '@/components/emailTemplet/contactUsEmail';

const resend = new Resend(process.env.RESEND_API_KEY);


export const sendEmailContact = async (formData: FormData) => {
    const senderEmail = formData.get('user_email')
    const message = formData.get('user_message')

    if(!message || typeof message !== 'string') {
        return {error: "invalid message"}
    }
    if(!senderEmail || typeof senderEmail !== 'string') {
        return {error: "invalid message"}
    }
    resend.emails.send({
        from: 'TechVision <onboarding@resend.dev>',
        to: ['mehariwamlake@gmail.com'],
        subject: message,
        replyTo: senderEmail as string,
        react: ContactUsEmail({ firstName: "John", email: senderEmail, message: message }) as React.ReactElement,
    })
}