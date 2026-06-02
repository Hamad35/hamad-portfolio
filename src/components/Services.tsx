import { motion } from 'framer-motion';
import { services } from '../data/portfolio';
import { Section } from './Section';

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Development and growth services under one refined system."
      intro="From product interfaces to cloud deployment and acquisition channels, each service is designed to support a complete digital presence."
    >
      <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.article
              key={service.title}
              className="glass-card min-h-[250px] p-6"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              whileHover={{ y: -8 }}
            >
              <span className="icon-tile">
                <Icon size={22} />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-slate-950 dark:text-white">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
