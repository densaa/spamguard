import React from 'react';
import { MdEmail } from 'react-icons/md';

const SampleEmails = ({ onSelectEmail }) => {
  const emails = [
    {
      type: 'Phishing',
      message: 'URGENT: Your account will be suspended...',
      content: `Subject: URGENT: Your account will be suspended in 24 hours!

From: security@paypaI-security.com
To: user@example.com

Dear PayPal User,

Your account has been temporarily restricted due to suspicious activity. You must verify your account immediately to avoid permanent suspension.

Click here to verify: http://paypal-verify.suspicious-site.com/login

This link will expire in 24 hours. Act fast!

Best regards,
PayPal Security Team`,
      tag: 'Spam',
      alert: true
    },
    {
      type: 'Nigerian Scam',
      message: 'Congratulations! You have won $1,000,000...',
      content: `Subject: Congratulations! You have won $1,000,000 USD

From: winner@lottery-international.org
To: user@example.com

CONGRATULATIONS!!!

You have been selected as the winner of our international lottery! You have won the sum of ONE MILLION DOLLARS ($1,000,000.00 USD).

To claim your prize, please reply with:
- Full Name
- Phone Number  
- Bank Account Details
- Copy of ID

Send processing fee of $500 via Western Union to claim your winnings.

Contact Mr. John Smith: +234-xxx-xxxx

Congratulations once again!`,
      tag: 'Spam',
      alert: true
    },
    {
      type: 'Legitimate',
      message: 'Your order confirmation #12345...',
      content: `Subject: Lunch Meeting Reminder

From: colleague@company.com
To: user@example.com

Hi,

This is a reminder about our lunch meeting tomorrow at 12:30 PM.  
We’ll meet at the office cafeteria.

Best,  
John
`,
      tag: 'Legitimate',
      alert: false
    },
    {
      type: 'Fake Urgency',
      message: 'FINAL NOTICE: Tax refund expires today...',
      content: `Subject: 🚨 Immediate Action Required: Account Locked
From: alert@secure-bank.com

Dear Customer,
We’ve temporarily locked your account due to suspicious activity detected on your last transaction.
To restore full access, please verify your account information within 30 minutes by clicking the secure link below.
If we don’t receive your verification in time, your account may be permanently disabled for security reasons.

Please act quickly to avoid interruption of your online banking services.

https://example.com/verify?ref=SECURE-12345

Thank you for your prompt attention,
Secure Bank Customer Support`,
      tag: 'Spam',
      alert: true
    }
  ];

  const containerStyle = {
    backgroundColor: '#eef3ff',
    minHeight: '100vh',
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '30px',
    maxWidth: '1000px',
    width: '100%',
    marginTop: '40px'
  };

  const cardStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    border: '1px solid #ddd',
    minHeight: '180px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  };

  const labelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontWeight: 'bold',
    fontSize: '18px'
  };

  const tagStyle = (tag) => ({
    fontSize: '13px',
    padding: '6px 12px',
    borderRadius: '12px',
    color: tag === 'Spam' ? '#c53030' : '#fff',
    backgroundColor: tag === 'Spam' ? '#fed7d7' : '#000'
  });

  const messageStyle = {
    fontSize: '15px',
    marginBottom: '4px',
    color: '#333'
  };

  const buttonStyle = {
     backgroundColor: '#5c7cfa',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    fontSize: '15px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    justifyContent: 'center',
    marginTop: '1rem',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: '#4a6cfa'
    }
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold' }}>Sample Emails</h1>
      <p style={{ color: '#666', fontSize: '16px' }}>
        Try our analyzer with these sample emails to see how it works
      </p>

      <div style={gridStyle}>
        {emails.map((email, index) => (
          <div key={index} style={cardStyle}>
            <div>
              <div style={headerStyle}>
                <div style={labelStyle}>
                  <span>{email.alert ? '⚠️' : '✔️'}</span>
                  {email.type}
                </div>
                <span style={tagStyle(email.tag)}>{email.tag}</span>
              </div>
              <p style={messageStyle}>{email.message}</p>
            </div>
            <button
              style={buttonStyle}
              onClick={() => onSelectEmail(email.content)} 
            >
              <MdEmail size={20} />
              Analyze This Email
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SampleEmails;
