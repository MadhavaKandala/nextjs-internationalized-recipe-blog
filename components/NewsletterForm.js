import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useTranslation } from 'next-i18next';

const NewsletterForm = () => {
    const { t } = useTranslation('common');
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const onSubmit = (data) => {
        console.log('Newsletter subscription:', data);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div data-testid="newsletter-success" className="p-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent/20">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-2">{t('newsletter_success')}</h3>
                <p className="text-gray-500 italic">Welcome to the inner circle.</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="text-center mb-10">
                <h3 className="text-4xl font-black text-gray-900 mb-4 leading-tight">
                    {t('newsletter_title')}
                </h3>
                <p className="text-gray-600 italic">Get the finest recipes delivered to your inbox every week.</p>
            </div>
            <form data-testid="newsletter-form" onSubmit={handleSubmit(onSubmit)} className="relative max-w-xl mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-grow relative">
                        <input
                            {...register('email', {
                                required: true,
                                pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
                            })}
                            type="text"
                            data-testid="newsletter-email"
                            placeholder={t('newsletter_placeholder')}
                            className={`w-full px-6 py-4 rounded-2xl bg-white/80 border-2 transition-all duration-300 outline-none ${errors.email ? 'border-red-400 focus:border-red-500' : 'border-gray-100 focus:border-accent'
                                }`}
                        />
                        {errors.email && (
                            <p data-testid="newsletter-error" className="absolute -bottom-6 left-2 text-red-500 text-[10px] font-bold uppercase tracking-widest">
                                {t('newsletter_error')}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        data-testid="newsletter-submit"
                        className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-accent transition-all duration-500 shadow-xl shadow-gray-900/10 hover:shadow-accent/20 active:scale-95"
                    >
                        {t('newsletter_submit')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NewsletterForm;
