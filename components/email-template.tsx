import * as React from 'react';

interface EmailTemplateProps {
  firstName: string;
  email: string;
  message: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  firstName,email, message
}) => (
  <div>
    <h1>Welcome, {firstName}!</h1>
    <h1>sender Email: {email}</h1>
    <p>Contact Email message: {message}</p>
  </div>
);