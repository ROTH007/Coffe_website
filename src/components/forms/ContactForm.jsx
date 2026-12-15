import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { submitForm } from "../../utils/submitForm";
import { useLanguage } from "../../i18n/LanguageContext";

const inputClass =
  "w-full border border-sand bg-white px-4 py-3 font-body text-sm text-espresso placeholder:text-muted focus:border-coffee focus:outline-none";

export default function ContactForm() {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    await submitForm("contact", data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div role="status" className="border border-sand bg-beige/60 p-6 font-body text-sm text-coffee">
        {t("contactForm.success")}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-body text-xs font-semibold uppercase tracking-wide text-coffee">
            {t("contactForm.name")}
          </label>
          <input
            id="name"
            type="text"
            className={inputClass}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name", { required: t("contactForm.nameRequired") })}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1 font-body text-xs text-coffee">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block font-body text-xs font-semibold uppercase tracking-wide text-coffee">
            {t("contactForm.email")}
          </label>
          <input
            id="email"
            type="email"
            className={inputClass}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email", {
              required: t("contactForm.emailRequired"),
              pattern: { value: /^\S+@\S+\.\S+$/, message: t("contactForm.emailInvalid") },
            })}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1 font-body text-xs text-coffee">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block font-body text-xs font-semibold uppercase tracking-wide text-coffee">
            {t("contactForm.phone")}
          </label>
          <input
            id="phone"
            type="tel"
            className={inputClass}
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone", {
              pattern: { value: /^[0-9+\-()\s]{6,}$/, message: t("contactForm.phoneInvalid") },
            })}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="mt-1 font-body text-xs text-coffee">
              {errors.phone.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="inquiryType" className="mb-1.5 block font-body text-xs font-semibold uppercase tracking-wide text-coffee">
            {t("contactForm.inquiryType")}
          </label>
          <select
            id="inquiryType"
            className={inputClass}
            defaultValue="general"
            {...register("inquiryType", { required: true })}
          >
            <option value="general">{t("contactForm.inquiryGeneral")}</option>
            <option value="cafe">{t("contactForm.inquiryCafe")}</option>
            <option value="wholesale">{t("contactForm.inquiryWholesale")}</option>
            <option value="other">{t("contactForm.inquiryOther")}</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-body text-xs font-semibold uppercase tracking-wide text-coffee">
          {t("contactForm.message")}
        </label>
        <textarea
          id="message"
          rows={5}
          className={inputClass}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message", {
            required: t("contactForm.messageRequired"),
            minLength: { value: 10, message: t("contactForm.messageMinLength") },
          })}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1 font-body text-xs text-coffee">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-espresso px-7 py-3 font-body text-sm text-white transition-colors hover:bg-coffee focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? t("contactForm.submitting") : t("contactForm.submit")}
        <Send className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </form>
  );
}
