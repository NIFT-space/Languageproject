import { createTranslation } from 'next-i18next';

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'es' }];
}

export default async function Page({ params }) {
  const { t } = await createTranslation(params.locale, ['common']);

  return (
    <main className="p-10 text-center">
      <h1 className="text-4xl font-bold">{t('welcome')}</h1>
      <p className="mt-2 text-lg">{t('description')}</p>

      <div className="mt-6 space-x-4">
        <a href="/en" className="text-blue-500 hover:underline">English</a>
        <a href="/es" className="text-blue-500 hover:underline">Español</a>
      </div>
    </main>
  );
}
