'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';
import { submitEnquiry } from '@/services/publicService';

const schema = yup.object({
  name: yup.string().required('Full name is required'),
  phone: yup
    .string()
    .matches(/^[0-9+\- ]{8,15}$/, 'Enter a valid phone number')
    .required('Phone number is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  interest: yup.string().required('Please select a property type'),
  message: yup.string().min(10, 'Message must be at least 10 characters').required('Message is required'),
});

const interests = [
  'Residential Apartment',
  'Commercial Space',
  'Luxury Villa',
  'Plotted Development',
  'General Enquiry',
];

const inputStyle = {
  width: '100%',
  borderTop: 'none',
  borderLeft: 'none',
  borderRight: 'none',
  borderBottom: '1px solid rgba(17,17,17,0.25)',
  background: 'transparent',
  outline: 'none',
  padding: '10px 0',
  fontFamily: 'Inter, sans-serif',
  fontSize: '15px',
  color: '#111111',
  borderRadius: '0',
};

const labelStyle = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '11px',
  fontWeight: '600',
  color: '#7A7A7A',
  textTransform: 'uppercase',
  letterSpacing: '0.15em',
  display: 'block',
  marginBottom: '8px',
};

const errorStyle = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '12px',
  color: '#ba1a1a',
  marginTop: '4px',
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    setApiError('');
    try {
      await submitEnquiry(data);
      setSubmitted(true);
      reset();
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to submit. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center justify-center text-center py-16"
        style={{ background: '#F8F4EF', padding: '64px 32px' }}
      >
        <div
          className="mb-6"
          style={{ width: '48px', height: '1px', background: '#C9A84C', margin: '0 auto 24px' }}
        />
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '28px',
            fontWeight: '700',
            color: '#111111',
            marginBottom: '16px',
          }}
        >
          Thank You!
        </h3>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: '#7A7A7A' }}>
          We&apos;ve received your enquiry and will get back to you within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 uppercase"
          style={{
            background: '#C9A84C',
            color: '#111111',
            padding: '12px 28px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            fontWeight: '700',
            letterSpacing: '0.12em',
            border: 'none',
            borderRadius: '2px',
            cursor: 'pointer',
          }}
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {apiError && (
        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#ba1a1a', padding: '12px 16px', borderRadius: '2px', marginBottom: '20px', fontSize: '13px' }}>
          {apiError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <label style={labelStyle}>Full Name</label>
          <input
            type="text"
            placeholder="Ahmed Khan"
            {...register('name')}
            style={{
              ...inputStyle,
              borderBottomColor: errors.name ? '#ba1a1a' : 'rgba(17,17,17,0.25)',
            }}
            onFocus={(e) => (e.target.style.borderBottomColor = '#C9A84C')}
            onBlur={(e) =>
              (e.target.style.borderBottomColor = errors.name
                ? '#ba1a1a'
                : 'rgba(17,17,17,0.25)')
            }
          />
          {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
        </div>

        <div>
          <label style={labelStyle}>Phone Number</label>
          <input
            type="tel"
            placeholder="+91 98765 43210"
            {...register('phone')}
            style={{
              ...inputStyle,
              borderBottomColor: errors.phone ? '#ba1a1a' : 'rgba(17,17,17,0.25)',
            }}
            onFocus={(e) => (e.target.style.borderBottomColor = '#C9A84C')}
            onBlur={(e) =>
              (e.target.style.borderBottomColor = errors.phone
                ? '#ba1a1a'
                : 'rgba(17,17,17,0.25)')
            }
          />
          {errors.phone && <p style={errorStyle}>{errors.phone.message}</p>}
        </div>
      </div>

      <div className="mb-8">
        <label style={labelStyle}>Email Address</label>
        <input
          type="email"
          placeholder="your@email.com"
          {...register('email')}
          style={{
            ...inputStyle,
            borderBottomColor: errors.email ? '#ba1a1a' : 'rgba(17,17,17,0.25)',
          }}
          onFocus={(e) => (e.target.style.borderBottomColor = '#C9A84C')}
          onBlur={(e) =>
            (e.target.style.borderBottomColor = errors.email
              ? '#ba1a1a'
              : 'rgba(17,17,17,0.25)')
          }
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      <div className="mb-8">
        <label style={labelStyle}>Property Interest</label>
        <select
          {...register('interest')}
          style={{
            ...inputStyle,
            borderBottomColor: errors.interest ? '#ba1a1a' : 'rgba(17,17,17,0.25)',
            appearance: 'none',
            cursor: 'pointer',
          }}
          onFocus={(e) => (e.target.style.borderBottomColor = '#C9A84C')}
          onBlur={(e) =>
            (e.target.style.borderBottomColor = errors.interest
              ? '#ba1a1a'
              : 'rgba(17,17,17,0.25)')
          }
        >
          <option value="">Select a property type...</option>
          {interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        {errors.interest && <p style={errorStyle}>{errors.interest.message}</p>}
      </div>

      <div className="mb-10">
        <label style={labelStyle}>Your Message</label>
        <textarea
          rows={4}
          placeholder="Tell us about your requirements..."
          {...register('message')}
          style={{
            ...inputStyle,
            resize: 'vertical',
            borderBottomColor: errors.message ? '#ba1a1a' : 'rgba(17,17,17,0.25)',
          }}
          onFocus={(e) => (e.target.style.borderBottomColor = '#C9A84C')}
          onBlur={(e) =>
            (e.target.style.borderBottomColor = errors.message
              ? '#ba1a1a'
              : 'rgba(17,17,17,0.25)')
          }
        />
        {errors.message && <p style={errorStyle}>{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="uppercase transition-all duration-300"
        style={{
          background: isSubmitting ? '#AAAAAA' : '#C9A84C',
          color: '#111111',
          padding: '14px 36px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          fontWeight: '700',
          letterSpacing: '0.15em',
          border: 'none',
          borderRadius: '2px',
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
        }}
      >
        {isSubmitting ? 'Sending...' : 'Send Enquiry'}
      </button>
    </form>
  );
}
