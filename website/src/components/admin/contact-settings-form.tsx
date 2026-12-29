"use client";

import { useState } from "react";
import { Building2, Inbox, MapPin, Phone, Save } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button } from "@/components/admin/ui/button";
import { Card, CardHeader } from "@/components/admin/ui/card";
import { Field, TextArea, TextInput } from "@/components/admin/ui/form-controls";
import { PageHeader } from "@/components/admin/ui/page-header";
import { isValidEmail } from "@/lib/admin/format";

const SOCIAL_FIELDS = [
  { key: "facebook", label: "Facebook page URL", placeholder: "https://www.facebook.com/..." },
  { key: "instagram", label: "Instagram profile URL", placeholder: "https://www.instagram.com/..." },
  { key: "youtube", label: "YouTube channel URL", placeholder: "https://www.youtube.com/@..." },
  { key: "linkedin", label: "LinkedIn page URL", placeholder: "https://www.linkedin.com/company/..." },
] as const;

type SocialKey = (typeof SOCIAL_FIELDS)[number]["key"];

export function ContactSettingsForm() {
  const { state, saveContact } = useAdminStore();
  const { contact } = state;

  const [organization, setOrganization] = useState(contact.organization);
  const [address, setAddress] = useState(contact.address);
  const [phone, setPhone] = useState(contact.phone);
  const [email, setEmail] = useState(contact.email);
  const [socials, setSocials] = useState(contact.socials);
  const [errors, setErrors] = useState<{ organization?: string; address?: string; phone?: string; email?: string }>({});

  function updateSocial(key: SocialKey, value: string) {
    setSocials((previous) => ({ ...previous, [key]: value }));
  }

  function handleSave() {
    const nextErrors: typeof errors = {};
    if (!organization.trim()) nextErrors.organization = "Enter the official organization name.";
    if (!address.trim()) nextErrors.address = "Enter the official address.";
    if (!phone.trim()) nextErrors.phone = "Enter the official phone number.";
    if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    saveContact({
      organization: organization.trim(),
      address: address.trim(),
      phone: phone.trim(),
      email: email.trim(),
      socials: {
        facebook: socials.facebook.trim(),
        instagram: socials.instagram.trim(),
        youtube: socials.youtube.trim(),
        linkedin: socials.linkedin.trim(),
      },
      updatedAt: contact.updatedAt,
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Contact Management"
        title="Contact Information"
        description="Edit the Association's official address, phone number, email address and social media links shown across the public website."
        actions={
          <Button onClick={handleSave}>
            <Save aria-hidden="true" className="size-4" />
            Save changes
          </Button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="flex flex-col gap-6 xl:col-span-2">
          <Card>
            <CardHeader
              title="Official contact details"
              description="Used in the website header, footer, contact page and enquiry notifications."
            />
            <div className="flex flex-col gap-5 px-5 pb-5 sm:px-6">
              <Field id="contact-organization" label="Organization name" required error={errors.organization}>
                <TextInput
                  id="contact-organization"
                  value={organization}
                  onChange={(event) => {
                    setOrganization(event.target.value);
                    if (errors.organization) setErrors((previous) => ({ ...previous, organization: undefined }));
                  }}
                  maxLength={120}
                />
              </Field>
              <Field id="contact-address" label="Official address" required error={errors.address}>
                <TextArea
                  id="contact-address"
                  rows={3}
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    if (errors.address) setErrors((previous) => ({ ...previous, address: undefined }));
                  }}
                  maxLength={200}
                />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="contact-phone" label="Phone number" required error={errors.phone}>
                  <TextInput
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (errors.phone) setErrors((previous) => ({ ...previous, phone: undefined }));
                    }}
                    maxLength={40}
                  />
                </Field>
                <Field id="contact-email" label="Email address" required error={errors.email}>
                  <TextInput
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((previous) => ({ ...previous, email: undefined }));
                    }}
                    maxLength={120}
                  />
                </Field>
              </div>
            </div>
            <div className="flex justify-end border-t border-admin-line px-5 py-4 sm:px-6">
              <Button onClick={handleSave}>
                <Save aria-hidden="true" className="size-4" />
                Save changes
              </Button>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Social media links"
              description="Leave a field empty to hide that social link on the public website."
            />
            <div className="grid gap-5 px-5 pb-5 sm:grid-cols-2 sm:px-6">
              {SOCIAL_FIELDS.map((field) => (
                <Field key={field.key} id={`contact-social-${field.key}`} label={field.label} optional>
                  <TextInput
                    id={`contact-social-${field.key}`}
                    type="url"
                    value={socials[field.key]}
                    onChange={(event) => updateSocial(field.key, event.target.value)}
                    placeholder={field.placeholder}
                  />
                </Field>
              ))}
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader title="Where this information appears" />
            <ul className="flex flex-col gap-4 px-5 pb-5 text-[13px] leading-5 text-admin-muted sm:px-6">
              {[
                { icon: Building2, title: "Organization name", text: "Website footer and contact page heading." },
                { icon: MapPin, title: "Official address", text: "Contact page and website footer." },
                { icon: Phone, title: "Phone and email", text: "Clickable links in the header, footer and contact page." },
                { icon: Inbox, title: "Social media links", text: "Icons in the website footer when a link is set." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-admin-purple">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span>
                      <span className="block font-semibold text-admin-ink">{item.title}</span>
                      {item.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>

          <div className="rounded-xl border border-admin-line bg-admin-surface px-5 py-4 text-[13px] leading-5 text-admin-muted">
            Last saved <span className="font-semibold text-admin-ink">{contact.updatedAt}</span>. New contact details
            appear on the website once the content backend is connected.
          </div>
        </div>
      </div>
    </div>
  );
}
