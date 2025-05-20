import * as React from 'react';

interface ContactUsEmailProps {
  firstName: string;
  email: string;
  message: string;
}

export const ContactUsEmail: React.FC<Readonly<ContactUsEmailProps>> = ({
  firstName,email, message
}) => (
  <div>
    <h1>Welcome, {firstName}!</h1>
    <h1>sender Email: {email}</h1>
    <p>Contact Email message: {message}</p>
  </div>
);