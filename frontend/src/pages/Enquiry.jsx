import { useState } from 'react';
import axios from 'axios';
import { CheckCircle, Upload, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Enquiry = () => {
  const [formData, setFormData] = useState({
    business_name: '',
    contact_person: '',
    phone: '',
    email: '',
    city: '',
    state: '',
    business_type: '',
    message: '',
  });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [enquiryId, setEnquiryId] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
      if (!allowedTypes.includes(selectedFile.type)) {
        toast.error('Invalid file type. Please upload PDF, JPG, PNG, XLS, or XLSX');
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error('File size exceeds 5MB limit');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      formDataToSend.append('honeypot', '');
      if (file) {
        formDataToSend.append('product_list', file);
      }

      const response = await axios.post(`${API}/enquiries`, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setEnquiryId(response.data.id);
      setSubmitted(true);
      toast.success('Enquiry submitted successfully!');
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      if (error.response?.status === 429) {
        toast.error('Too many requests. Please try again later.');
      } else {
        toast.error('Failed to submit enquiry. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center py-12" data-testid="enquiry-success">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-12 border border-slate-200 shadow-lg">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Enquiry Submitted Successfully!</h2>
            <p className="text-lg text-slate-600 mb-6">
              Thank you for your interest. Our team will review your enquiry and get back to you shortly.
            </p>
            <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4 mb-8">
              <p className="text-sm text-cyan-800">
                <strong>Enquiry ID:</strong> {enquiryId.substring(0, 8)}
              </p>
              <p className="text-sm text-cyan-800 mt-2">
                We'll contact you at <strong>{formData.email}</strong> and <strong>{formData.phone}</strong>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    business_name: '',
                    contact_person: '',
                    phone: '',
                    email: '',
                    city: '',
                    state: '',
                    business_type: '',
                    message: '',
                  });
                  setFile(null);
                }}
                className="h-11 px-8 rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 font-medium"
                data-testid="submit-another-enquiry"
              >
                Submit Another Enquiry
              </Button>
              <a href="/">
                <Button className="h-11 px-8 rounded-lg border-2 border-slate-200 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium bg-transparent">
                  Back to Home
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen" data-testid="enquiry-form">
      {/* Header */}
      <section className="bg-gradient-to-br from-cyan-700 to-cyan-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="enquiry-title">
            Submit Bulk Enquiry
          </h1>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            Fill out the form below and our team will get back to you with pricing and availability
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Business Name */}
              <div>
                <Label htmlFor="business_name" className="text-slate-700 font-medium mb-2 block">
                  Business Name *
                </Label>
                <Input
                  id="business_name"
                  name="business_name"
                  type="text"
                  required
                  value={formData.business_name}
                  onChange={handleChange}
                  className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                  placeholder="Enter your business name"
                  data-testid="enquiry-business-name"
                />
              </div>

              {/* Contact Person */}
              <div>
                <Label htmlFor="contact_person" className="text-slate-700 font-medium mb-2 block">
                  Contact Person *
                </Label>
                <Input
                  id="contact_person"
                  name="contact_person"
                  type="text"
                  required
                  value={formData.contact_person}
                  onChange={handleChange}
                  className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                  placeholder="Your full name"
                  data-testid="enquiry-contact-person"
                />
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phone" className="text-slate-700 font-medium mb-2 block">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                    placeholder="+91 9876543210"
                    data-testid="enquiry-phone"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-slate-700 font-medium mb-2 block">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                    placeholder="you@example.com"
                    data-testid="enquiry-email"
                  />
                </div>
              </div>

              {/* City & State */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="city" className="text-slate-700 font-medium mb-2 block">
                    City *
                  </Label>
                  <Input
                    id="city"
                    name="city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                    placeholder="Hyderabad"
                    data-testid="enquiry-city"
                  />
                </div>
                <div>
                  <Label htmlFor="state" className="text-slate-700 font-medium mb-2 block">
                    State *
                  </Label>
                  <Input
                    id="state"
                    name="state"
                    type="text"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                    placeholder="Telangana"
                    data-testid="enquiry-state"
                  />
                </div>
              </div>

              {/* Business Type */}
              <div>
                <Label htmlFor="business_type" className="text-slate-700 font-medium mb-2 block">
                  Business Type *
                </Label>
                <Select
                  value={formData.business_type}
                  onValueChange={(value) => setFormData({ ...formData, business_type: value })}
                  required
                >
                  <SelectTrigger className="h-11 rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white" data-testid="enquiry-business-type">
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="retailer">Medical Store / Retailer</SelectItem>
                    <SelectItem value="hospital">Hospital / Clinic</SelectItem>
                    <SelectItem value="wholesaler">Wholesaler / Distributor</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Message */}
              <div>
                <Label htmlFor="message" className="text-slate-700 font-medium mb-2 block">
                  Message / Requirements *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="rounded-lg border-slate-200 focus:border-cyan-500 focus:ring-cyan-500/20 bg-white"
                  placeholder="Please describe your requirements, product list, quantities, etc."
                  data-testid="enquiry-message"
                />
              </div>

              {/* File Upload */}
              <div>
                <Label htmlFor="product_list" className="text-slate-700 font-medium mb-2 block">
                  Upload Product List (Optional)
                </Label>
                <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center hover:border-cyan-300 transition-colors">
                  <input
                    id="product_list"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.xls,.xlsx"
                    onChange={handleFileChange}
                    className="hidden"
                    data-testid="enquiry-file-input"
                  />
                  <label htmlFor="product_list" className="cursor-pointer">
                    <Upload className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-600 mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-slate-500">
                      PDF, JPG, PNG, XLS, XLSX (Max 5MB)
                    </p>
                  </label>
                  {file && (
                    <div className="mt-4 flex items-center justify-center gap-2 text-sm text-cyan-700" data-testid="selected-file">
                      <FileText className="w-4 h-4" />
                      {file.name}
                    </div>
                  )}
                </div>
              </div>

              {/* Honeypot (hidden) */}
              <input type="text" name="website" className="hidden" tabIndex="-1" autoComplete="off" />

              {/* Privacy Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  By submitting this form, you agree to our Privacy Policy. We will use your information only to respond to your enquiry.
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-12 px-8 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-base disabled:opacity-50"
                data-testid="enquiry-submit-button"
              >
                {submitting ? 'Submitting...' : 'Submit Enquiry'}
              </Button>
            </form>
          </div>

          {/* Alternative Contact */}
          <div className="mt-8 text-center">
            <p className="text-slate-600 mb-4">Prefer to contact us directly?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919876543210">
                <Button className="h-11 px-6 rounded-lg border-2 border-slate-200 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium bg-white">
                  Call Us
                </Button>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <Button className="h-11 px-6 rounded-lg bg-green-600 text-white hover:bg-green-700 font-medium">
                  WhatsApp
                </Button>
              </a>
              <a href="mailto:info@karthikeyamedical.com">
                <Button className="h-11 px-6 rounded-lg border-2 border-slate-200 hover:border-cyan-700 hover:text-cyan-700 transition-colors font-medium bg-white">
                  Email Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Enquiry;