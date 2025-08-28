'use client';

import { useTranslations } from 'next-intl';
import FeatureItem from '../FeatureItem/FeatureItem';

export default function Features() {
  const t = useTranslations('Features');

  const featureItems = [
    {
      icon: '/images/InstantPetFinder.png',
      title: t('items.0.title'),
      description: t('items.0.description'),
    },
    {
      icon: '/images/SmartHealth.png',
      title: t('items.1.title'),
      description: t('items.1.description'),
    },
    {
      icon: '/images/Geofencing.png',
      title: t('items.2.title'),
      description: t('items.2.description'),
    },
    {
      icon: '/images/AIVetRecords.png',
      title: t('items.3.title'),
      description: t('items.3.description'),
    },
    {
      icon: '/images/SmartDashboard.png',
      title: t('items.4.title'),
      description: t('items.4.description'),
    },
    {
      icon: '/images/DogSense.png',
      title: t('items.5.title'),
      description: t('items.5.description'),
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">{t('title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {featureItems.map((item, index) => (
            <FeatureItem
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
