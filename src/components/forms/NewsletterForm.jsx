import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { submitForm } from "../../utils/submitForm";
import { useLanguage } from "../../i18n/LanguageContext";

export default function NewsletterForm() {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    await submitForm("newsletter", data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <p role="status" className="font-body text-sm text-beige">
        {t("newsletterForm.success")}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-start"
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          {t("newsletterForm.emailLabel")}
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder={t("newsletterForm.emailPlaceholder")}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "newsletter-email-error" : undefined}
          className="w-full border border-sand/40 bg-transparent px-4 py-3 font-body text-sm text-white placeholder:text-beige/50 focus:border-sand focus:outline-none"
          {...register("email", {
            required: t("newsletterForm.required"),
            pattern: { value: /^\S+@\S+\.\S+$/, message: t("newsletterForm.invalid") },
          })}
        />
        {errors.email && (
          <p id="newsletter-email-error" role="alert" className="mt-1 font-body text-xs text-sand">
            {errors.email.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 bg-sand px-6 py-3 font-body text-sm font-semibold text-espresso transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? t("newsletterForm.submitting") : t("newsletterForm.submit")}
        <Send className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </form>
  );
}
