"use client";

import React, { useState } from 'react';
import { ShieldCheck, BellRing, Lock, Trash2, X, AlertTriangle, ClipboardList,FileText, ArrowLeftRight, CalendarDays, Mail, Package, Scale, Shield, Search,  HelpCircle, Plus, Minus  } from 'lucide-react';


export default function DeleteAccountPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Can I recover my account after deletion?",
      answer: "No. Once your account is deleted, this action is irreversible. All data is permanently removed and cannot be recovered."
    },
    {
      question: "How long does the deletion process take?",
      answer: "Account deletion requests are typically processed within 3–7 working days after identity verification."
    },
    {
      question: "Will I receive a confirmation after deletion?",
      answer: "Yes. You may receive a confirmation via email or SMS once your account has been successfully deleted."
    },
    {
      question: "What happens to my active orders or services?",
      answer: "We recommend resolving all active orders and service requests before submitting a deletion request to avoid complications."
    },
    {
      question: "Why is some data retained after deletion?",
      answer: "Certain data may be retained for legal compliance, fraud prevention, regulatory obligations, or dispute resolution as required by law."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    reason: '',
    description: '',
    isConfirmed: false
  });
  
  // Submission States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('https://sltwdpp8-5000.inc1.devtunnels.ms/api/account-deletion/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit deletion request. Please try again.');
      }

      // Success!
      alert('Your account deletion request has been submitted successfully.');
      
      // Reset form and close modal
      setFormData({
        fullName: '', mobileNumber: '', email: '', reason: '', description: '', isConfirmed: false
      });
      setIsModalOpen(false);

    } catch (error: any) {
      setErrorMsg(error.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] font-sans selection:bg-[#004B1F] selection:text-[#FFFFFF]">
      {/* Hero Section */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 px-6 relative overflow-hidden">
      
      {/* Subtle background glow for the right side */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#F0FDF4] rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
        
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2 flex flex-col space-y-6">
          
          {/* Title & Icon */}
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 rounded-2xl bg-[#F0FDF4] flex items-center justify-center text-[#004B1F]">
              <Trash2 size={28} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#004B1F] tracking-tight">
              Delete Account
            </h1>
          </div>

          {/* Paragraphs */}
          <div className="space-y-5 text-[#004B1F]/80 text-base md:text-lg leading-relaxed">
            <p>
              At <strong className="text-[#004B1F] font-semibold">Viafarm</strong>, we respect your right to control your personal data. If you wish to permanently delete your account, you can request account deletion through this page.
            </p>
            <p>
              We aim to provide a transparent and secure process for handling such requests. Before proceeding, please read through all the information carefully.
            </p>
            <p>
              Once your request is verified, our team will process it within a defined timeframe. This action is <strong className="text-[#004B1F]">irreversible</strong> — any data associated with your account will be permanently removed.
            </p>
            <p>
              If you're unsure about deleting your account, consider reaching out to our support team first. We may be able to resolve your concern without requiring account deletion.
            </p>
          </div>

          {/* Alert Box (Not Logged In) */}
          <div className="mt-8 bg-[#F0FDF4] border border-[#004B1F]/10 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#004B1F]/10 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0">
                <X size={20} className="text-[#004B1F]" />
              </div>
              <div>
                <h3 className="text-[#004B1F] font-bold text-lg">Not Logged In</h3>
                <p className="text-[#004B1F]/70 text-sm mt-1 max-w-sm">
                  Please log in to your account or enter your mobile number to request deletion.
                </p>
              </div>
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto bg-[#004B1F] hover:bg-[#003816] transition-colors text-[#FFFFFF] px-6 py-3 rounded-lg font-bold shadow-sm whitespace-nowrap cursor-pointer"
            >
              Request Deletion
            </button>
          </div>

        </div>

        <div className="w-full lg:w-1/2 relative">
          <div className="w-full aspect-[4/3] bg-[#004B1F] rounded-2xl overflow-hidden shadow-2xl relative flex items-center justify-center border border-[#004B1F]/20">
            
            <div className="w-[80%] h-[70%] bg-[#FFFFFF]/10 backdrop-blur-md border border-[#FFFFFF]/20 rounded-xl p-6 flex flex-col relative shadow-lg">
              
              <div className="absolute left-0 top-0 bottom-0 w-1/4 border-r border-[#FFFFFF]/10 p-4 space-y-4 hidden sm:block">
                 <div className="h-2 w-full bg-[#FFFFFF]/20 rounded"></div>
                 <div className="h-2 w-3/4 bg-[#FFFFFF]/20 rounded"></div>
                 <div className="h-2 w-full bg-[#FFFFFF]/20 rounded"></div>
                 <div className="h-2 w-5/6 bg-[#004B1F] rounded opacity-50"></div>
                 <div className="h-2 w-full bg-[#FFFFFF]/20 rounded"></div>
              </div>

              <div className="ml-0 sm:ml-[25%] flex flex-col items-center justify-center h-full text-center">
                <Trash2 size={48} className="text-[#F0FDF4] mb-4 opacity-80" />
                <h3 className="text-[#FFFFFF] font-bold text-xl mb-2">Confirm<br/>Account Deletion</h3>
                <p className="text-[#F0FDF4]/60 text-xs mb-6 max-w-[150px]">Permanently delete account and all associated data. Are you sure?</p>
                
                <div className="flex gap-3">
                  <button className="bg-[#004B1F] text-[#FFFFFF] text-xs px-4 py-2 rounded border border-[#FFFFFF]/20">Delete Account</button>
                  <button className="bg-transparent text-[#F0FDF4] text-xs px-4 py-2 rounded border border-[#FFFFFF]/20">Cancel</button>
                </div>
              </div>
            </div>

            {/* Floating Warning Badge */}
            <div className="absolute bottom-6 left-6 bg-[#FFFFFF] rounded-lg shadow-lg p-3 flex items-center gap-3">
              <AlertTriangle size={20} className="text-[#004B1F]" />
              <div>
                <p className="text-[#004B1F] font-bold text-xs">Irreversible Action</p>
                <p className="text-[#004B1F]/60 text-[10px]">Please proceed with caution</p>
              </div>
            </div>

          </div>
        </div>

      </div>
      </section>

        {/* Before You Proceed Section */}
      <section className="bg-[#F0FDF4] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="inline-block bg-[#004B1F] text-[#FFFFFF] px-5 py-1.5 rounded-full text-sm font-semibold mb-6 shadow-sm">
              Important
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-[#004B1F] flex items-center gap-3 mb-4">
              <ClipboardList size={36} className="text-[#004B1F]" />
              Before You Proceed
            </h2>
            
            <p className="text-[#004B1F]/70 text-lg max-w-2xl">
              Please note the following before submitting your deletion request:
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#FFFFFF] p-6 rounded-xl shadow-sm border border-[#004B1F]/10 border-l-4 border-l-[#004B1F] flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F0FDF4] text-[#004B1F] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                1
              </div>
              <p className="text-[#004B1F] leading-relaxed">
                Your account will be permanently removed from our system.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FFFFFF] p-6 rounded-xl shadow-sm border border-[#004B1F]/10 border-l-4 border-l-[#004B1F] flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F0FDF4] text-[#004B1F] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                2
              </div>
              <p className="text-[#004B1F] leading-relaxed">
                You will lose access to all associated data and services.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FFFFFF] p-6 rounded-xl shadow-sm border border-[#004B1F]/10 border-l-4 border-l-[#004B1F] flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F0FDF4] text-[#004B1F] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                3
              </div>
              <p className="text-[#004B1F] leading-relaxed">
                Any saved vehicle information, history, or records linked to your account may be deleted.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#FFFFFF] p-6 rounded-xl shadow-sm border border-[#004B1F]/10 border-l-4 border-l-[#004B1F] flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F0FDF4] text-[#004B1F] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                4
              </div>
              <p className="text-[#004B1F] leading-relaxed">
                This action cannot be undone once processed.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* HOW TO REQUEST SECTION */}
      {/* ======================================================== */}
      <section className="bg-[#FFFFFF] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="inline-block bg-[#F0FDF4] text-[#004B1F] px-5 py-1.5 rounded-full text-sm font-semibold mb-6">
              Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#004B1F] flex items-center gap-3">
              <ArrowLeftRight size={36} className="text-[#004B1F]" />
              How to Request Account Deletion
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-[#FFFFFF] p-8 rounded-2xl shadow-sm border border-[#004B1F]/10 flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-[#004B1F] text-[#FFFFFF] flex items-center justify-center text-2xl font-bold mb-6">
                1
              </div>
              <p className="text-[#004B1F]/80 font-medium">
                Enter your registered mobile number or email ID.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#FFFFFF] p-8 rounded-2xl shadow-sm border border-[#004B1F]/10 flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-[#004B1F] text-[#FFFFFF] flex items-center justify-center text-2xl font-bold mb-6">
                2
              </div>
              <p className="text-[#004B1F]/80 font-medium">
                Provide your full name as per your Digivahan account.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#FFFFFF] p-8 rounded-2xl shadow-sm border border-[#004B1F]/10 flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-[#004B1F] text-[#FFFFFF] flex items-center justify-center text-2xl font-bold mb-6">
                3
              </div>
              <p className="text-[#004B1F]/80 font-medium">
                Submit the deletion request form.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-[#FFFFFF] p-8 rounded-2xl shadow-sm border border-[#004B1F]/10 flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-[#004B1F] text-[#FFFFFF] flex items-center justify-center text-2xl font-bold mb-6">
                4
              </div>
              <p className="text-[#004B1F]/80 font-medium">
                Verify your identity if required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* PROCESSING TIMELINE SECTION (Dark Mode style) */}
      {/* ======================================================== */}
      <section className="bg-[#004B1F] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FFFFFF] flex items-center justify-center gap-3 mb-4">
              <CalendarDays size={36} />
              Processing Timeline
            </h2>
            <p className="text-[#F0FDF4]/80 text-lg">
              What to expect after submitting your request
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Timeline Card 1 */}
            <div className="bg-[#003816] p-8 rounded-2xl border border-[#FFFFFF]/10 flex flex-col items-center">
              <CalendarDays size={48} className="text-[#F0FDF4] mb-6" />
              <h3 className="text-xl font-bold text-[#FFFFFF] mb-3">
                3–7 Working Days
              </h3>
              <p className="text-[#F0FDF4]/80 text-sm leading-relaxed">
                Account deletion requests are typically processed within 3–7 working days.
              </p>
            </div>

            {/* Timeline Card 2 */}
            <div className="bg-[#003816] p-8 rounded-2xl border border-[#FFFFFF]/10 flex flex-col items-center">
              <Mail size={48} className="text-[#F0FDF4] mb-6" />
              <h3 className="text-xl font-bold text-[#FFFFFF] mb-3">
                Confirmation Notice
              </h3>
              <p className="text-[#F0FDF4]/80 text-sm leading-relaxed">
                You may receive a confirmation via email or SMS once your account has been successfully deleted.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* DATA RETENTION POLICY SECTION */}
      {/* ======================================================== */}
      <section className="bg-[#FFFFFF] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="inline-block bg-[#F0FDF4] text-[#004B1F] px-5 py-1.5 rounded-full text-sm font-semibold mb-6">
              Policy
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#004B1F] flex items-center gap-3 mb-4">
              <Package size={36} className="text-[#004B1F]" />
              Data Retention Policy
            </h2>
            <p className="text-[#004B1F]/70 text-lg max-w-3xl">
              While your account will be deleted, certain information may be retained for a limited period if required for:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {/* Policy Card 1 */}
            <div className="bg-[#F0FDF4] p-6 rounded-2xl flex flex-col items-center text-center">
              <Scale size={36} className="text-[#004B1F] mb-4" />
              <h3 className="text-lg font-bold text-[#004B1F] mb-2">Legal Compliance</h3>
              <p className="text-[#004B1F]/70 text-sm leading-relaxed">
                Data required by law for regulatory purposes.
              </p>
            </div>

            {/* Policy Card 2 */}
            <div className="bg-[#F0FDF4] p-6 rounded-2xl flex flex-col items-center text-center">
              <Shield size={36} className="text-[#004B1F] mb-4" />
              <h3 className="text-lg font-bold text-[#004B1F] mb-2">Fraud Prevention</h3>
              <p className="text-[#004B1F]/70 text-sm leading-relaxed">
                Information needed to detect or prevent fraud.
              </p>
            </div>

            {/* Policy Card 3 */}
            <div className="bg-[#F0FDF4] p-6 rounded-2xl flex flex-col items-center text-center">
              <FileText size={36} className="text-[#004B1F] mb-4" />
              <h3 className="text-lg font-bold text-[#004B1F] mb-2">Regulatory Obligations</h3>
              <p className="text-[#004B1F]/70 text-sm leading-relaxed">
                Records mandated by applicable regulations.
              </p>
            </div>

            {/* Policy Card 4 */}
            <div className="bg-[#F0FDF4] p-6 rounded-2xl flex flex-col items-center text-center">
              <Search size={36} className="text-[#004B1F] mb-4" />
              <h3 className="text-lg font-bold text-[#004B1F] mb-2">Dispute Resolution</h3>
              <p className="text-[#004B1F]/70 text-sm leading-relaxed">
                Data required to resolve pending disputes.
              </p>
            </div>
          </div>

          {/* Disclaimer Banner */}
          <div className="bg-[#F0FDF4] border border-[#004B1F]/20 p-5 rounded-xl flex items-center justify-center gap-3 text-center">
            <Lock size={20} className="text-[#004B1F] flex-shrink-0" />
            <p className="text-[#004B1F] font-medium text-sm md:text-base">
              Such data will be securely stored and <span className="font-bold underline">not used for marketing purposes.</span>
            </p>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#F0FDF4] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-[#FFFFFF] p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center border border-[#004B1F]/5">
              <div className="w-20 h-20 rounded-full bg-[#F0FDF4] flex items-center justify-center mb-6 border border-[#004B1F]/10">
                <ShieldCheck size={36} className="text-[#004B1F]" />
              </div>
              <h3 className="text-xl font-bold text-[#004B1F] mb-3">24/7 Protection</h3>
              <p className="text-[#004B1F]/70 text-sm leading-relaxed">
                Ensure your vehicle&apos;s safety with our advanced round-the-clock monitoring system, keeping it protected 24/7 no matter where you are.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#FFFFFF] p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center border border-[#004B1F]/5">
              <div className="w-20 h-20 rounded-full bg-[#F0FDF4] flex items-center justify-center mb-6 border border-[#004B1F]/10">
                <BellRing size={36} className="text-[#004B1F]" />
              </div>
              <h3 className="text-xl font-bold text-[#004B1F] mb-3">Instant Alerts</h3>
              <p className="text-[#004B1F]/70 text-sm leading-relaxed">
                Real-time notifications delivered instantly for your vehicle&apos;s safety, keeping you informed and in control at all times.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#FFFFFF] p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center border border-[#004B1F]/5">
              <div className="w-20 h-20 rounded-full bg-[#F0FDF4] flex items-center justify-center mb-6 border border-[#004B1F]/10">
                <Lock size={36} className="text-[#004B1F]" />
              </div>
              <h3 className="text-xl font-bold text-[#004B1F] mb-3">Secure System</h3>
              <p className="text-[#004B1F]/70 text-sm leading-relaxed">
                End-to-end encrypted chat system ensuring safe, private, and secure communication with the public.
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* ======================================================== */}
      {/* NEED HELP SECTION */}
      {/* ======================================================== */}
      <section className="bg-[#F0FDF4] py-16 px-6">
        <div className="max-w-3xl mx-auto bg-[#FFFFFF] rounded-2xl shadow-sm border border-[#004B1F]/10 p-10 text-center flex flex-col items-center">
          
          <div className="w-16 h-16 bg-[#F0FDF4] text-[#004B1F] rounded-2xl flex items-center justify-center mb-6">
            <HelpCircle size={32} />
          </div>

          <h2 className="text-2xl font-bold text-[#004B1F] mb-4">
            Need Help?
          </h2>
          
          <p className="text-[#004B1F]/70 leading-relaxed max-w-xl mx-auto mb-8">
            If you are facing issues with your account and do not wish to delete it, we recommend contacting our support team first. We may be able to resolve your concern without deleting your account.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#004B1F] text-[#FFFFFF] px-6 py-3 rounded-lg font-semibold hover:bg-[#003816] transition-colors shadow-sm">
              Contact Support
            </button>
            <button className="bg-[#FFFFFF] text-[#004B1F] border-2 border-[#004B1F]/20 px-6 py-3 rounded-lg font-semibold hover:bg-[#F0FDF4] transition-colors">
              Raise a Concern
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* FAQ SECTION */}
      {/* ======================================================== */}
      <section className="bg-[#FFFFFF] py-20 px-6">
        <div className="max-w-3xl mx-auto">
          
          <h2 className="text-3xl font-bold text-[#004B1F] text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border border-[#004B1F]/15 rounded-xl overflow-hidden transition-all duration-200 bg-[#FFFFFF]"
              >
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-[#004B1F] hover:bg-[#F0FDF4]/50 transition-colors"
                >
                  <span>{faq.question}</span>
                  <span className="text-[#004B1F] flex-shrink-0 ml-4">
                    {openFaq === index ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                
                {/* Animated Answer Dropdown */}
                <div 
                  className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === index ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-[#004B1F]/70 text-sm leading-relaxed border-t border-[#004B1F]/10 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

            {/* ======================================================== */}
      {/* DELETE ACCOUNT MODAL */}
      {/* ======================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-[#FFFFFF]/70 backdrop-blur-md transition-opacity"
            onClick={() => setIsModalOpen(false)}
          ></div>

          {/* Modal Container */}
          <div className="relative bg-[#FFFFFF] w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 sm:p-8">
              
              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-[#004B1F]/50 hover:text-[#004B1F] transition-colors"
              >
                <X size={24} />
              </button>

              {/* Header */}
              <div className="text-center mb-8 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-[#F0FDF4] flex items-center justify-center text-[#004B1F] mb-4">
                  <Trash2 size={32} />
                </div>
                <h2 className="text-2xl font-bold text-[#004B1F] mb-2">Delete Account Request</h2>
                <p className="text-[#004B1F]/70 text-sm">
                  Please fill in the details below to submit your deletion request.
                </p>
              </div>

              {/* Warning Banner */}
              <div className="bg-[#F0FDF4] border-l-4 border-[#004B1F] p-4 rounded-r-lg mb-6 flex items-start gap-3">
                <AlertTriangle size={20} className="text-[#004B1F] flex-shrink-0 mt-0.5" />
                <p className="text-[#004B1F] text-sm font-medium">
                  <strong className="font-bold">Warning:</strong> This action is permanent and irreversible. All your data will be deleted.
                </p>
              </div>

              {/* Form */}
                            {/* Error Message */}
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                  {errorMsg}
                </div>
              )}

              {/* Form */}
              <form className="space-y-5" onSubmit={handleSubmit}>
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#004B1F]">Full Name *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required 
                    className="w-full border border-[#004B1F]/20 rounded-lg px-4 py-2.5 text-[#004B1F] focus:outline-none focus:ring-2 focus:ring-[#004B1F] focus:border-transparent transition-all"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Mobile & Email Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-[#004B1F]">Mobile Number *</label>
                    <input 
                      type="tel" 
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      required 
                      className="w-full border border-[#004B1F]/20 rounded-lg px-4 py-2.5 text-[#004B1F] focus:outline-none focus:ring-2 focus:ring-[#004B1F] focus:border-transparent transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-[#004B1F]">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-[#004B1F]/20 rounded-lg px-4 py-2.5 text-[#004B1F] focus:outline-none focus:ring-2 focus:ring-[#004B1F] focus:border-transparent transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                {/* Reason Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#004B1F]">Reason for Deletion *</label>
                  <select 
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#004B1F]/20 rounded-lg px-4 py-2.5 text-[#004B1F] focus:outline-none focus:ring-2 focus:ring-[#004B1F] focus:border-transparent transition-all appearance-none bg-[#FFFFFF]"
                  >
                    <option value="" disabled>Select a reason</option>
                    <option value="No longer using the application">No longer using the application</option>
                    <option value="Privacy concerns">Privacy concerns</option>
                    <option value="Too many emails/notifications">Too many emails/notifications</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#004B1F]">Description *</label>
                  <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full border border-[#004B1F]/20 rounded-lg px-4 py-3 text-[#004B1F] focus:outline-none focus:ring-2 focus:ring-[#004B1F] focus:border-transparent transition-all resize-none"
                    placeholder="Please describe your reason for account deletion..."
                  ></textarea>
                </div>

                {/* Checkbox Confirmation */}
                <div className="bg-[#F0FDF4] p-4 rounded-xl flex items-start gap-3 border border-[#004B1F]/10">
                  <input 
                    type="checkbox" 
                    name="isConfirmed"
                    checked={formData.isConfirmed}
                    onChange={handleChange}
                    required
                    id="confirm-delete"
                    className="mt-1 w-5 h-5 accent-[#004B1F] rounded border-[#004B1F]/30 cursor-pointer"
                  />
                  <label htmlFor="confirm-delete" className="text-sm text-[#004B1F]/90 leading-relaxed cursor-pointer">
                    I understand that this action is <strong className="font-bold text-[#004B1F]">permanent and irreversible</strong>. All my data, vehicle records, and account information will be permanently deleted. I confirm that I want to proceed with the account deletion request.
                  </label>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#004B1F] text-[#FFFFFF] font-bold py-3.5 rounded-lg hover:bg-[#003816] transition-colors shadow-md mt-2 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    "Submit Deletion Request"
                  )}
                </button>

              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}