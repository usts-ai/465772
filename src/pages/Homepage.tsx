import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const Homepage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '200%']);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const coffrets = [
    {
      id: 1,
      name: 'Coffret Espoir',
      price: '50€',
      description: 'Votre premier pas vers l\'aventure',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&crop=center',
      features: ['Participation garantie', 'Support 24/7', 'Certificat authentique']
    },
    {
      id: 2,
      name: 'Coffret Premium',
      price: '100€',
      description: 'L\'expérience complète avec bonus exclusifs',
      image: 'https://images.unsplash.com/photo-1607734834519-d8576ae60ea4?w=400&h=300&fit=crop&crop=center',
      features: ['Toutes les garanties Espoir', 'Bonus exclusif', 'Priorité de traitement', 'Cadeau surprise']
    },
    {
      id: 3,
      name: 'Coffret VIP',
      price: '200€',
      description: 'Le must absolu pour les passionnés',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop&crop=center',
      features: ['Tout Premium inclus', 'Accès VIP', 'Rencontre équipe', 'Pack collector', 'Double chance']
    }
  ];

  const steps = [
    { 
      title: 'Achetez votre coffret', 
      description: 'Choisissez le coffret qui vous correspond',
      icon: '🛒'
    },
    { 
      title: 'Participez au tirage', 
      description: 'Votre participation est automatiquement enregistrée',
      icon: '🎲'
    },
    { 
      title: 'Gagnez et profitez', 
      description: 'Découvrez si vous êtes l\'heureux gagnant',
      icon: '🏆'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-white"
            >
              NEW HOPE
            </motion.div>
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8">
              {['Accueil', 'Coffrets', 'Comment ça marche', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-white/80 hover:text-white transition-colors"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 45 : 0 }}
                className="w-6 h-6 flex flex-col justify-center space-y-1"
              >
                <span className="block h-0.5 bg-white transform transition-transform"></span>
                <span className="block h-0.5 bg-white transform transition-transform"></span>
                <span className="block h-0.5 bg-white transform transition-transform"></span>
              </motion.div>
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 pb-4 border-t border-white/10"
              >
                {['Accueil', 'Coffrets', 'Comment ça marche', 'Contact'].map((item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="block py-2 text-white/80 hover:text-white transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </motion.a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-orange-500/20 to-green-500/20"
        />
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Bienvenue dans
              <motion.span 
                className="block bg-gradient-to-r from-red-400 via-orange-400 to-green-400 bg-clip-text text-transparent"
                animate={{ backgroundPositionX: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                NEW HOPE
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Votre chance de gagner commence ici. Achetez votre coffret, participez au tirage et vivez une expérience unique en toute transparence.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(255,255,255,0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Découvrir les coffrets
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300"
              >
                Comment ça marche ?
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-white/20 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Qu'est-ce que NEW HOPE ?
            </h2>
            <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
              NEW HOPE est bien plus qu'un simple tirage au sort. C'est une expérience interactive moderne où chaque participant a sa chance de gagner des lots exceptionnels dans un environnement totalement transparent et sécurisé.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center"
                alt="Équipe NEW HOPE"
                className="rounded-lg shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Notre Mission</h3>
                <p className="text-white/80">
                  Créer une plateforme de tirage au sort révolutionnaire qui combine équité, transparence et expérience utilisateur exceptionnelle.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Nos Valeurs</h3>
                <ul className="space-y-2 text-white/80">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Transparence totale des tirages
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Sécurité des transactions
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Support client 24/7
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    Innovation continue
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Coffrets Section */}
      <section id="coffrets" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Choisissez votre Coffret
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Trois niveaux d'expérience pour tous les budgets. Chaque coffret vous donne votre chance de gagner !
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {coffrets.map((coffret, index) => (
              <motion.div
                key={coffret.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 shadow-2xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300"
              >
                <div className="mb-6">
                  <img 
                    src={coffret.image}
                    alt={coffret.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-2xl font-bold text-white mb-2">{coffret.name}</h3>
                  <p className="text-white/70 mb-4">{coffret.description}</p>
                  <div className="text-3xl font-bold text-orange-400 mb-4">{coffret.price}</div>
                </div>

                <ul className="space-y-3 mb-6">
                  {coffret.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-white/80">
                      <span className="text-green-400 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Acheter maintenant
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="comment-ça-marche" className="py-20 bg-gradient-to-b from-black/50 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Comment ça marche ?
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Un processus simple et transparent en seulement 3 étapes
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex items-center mb-12 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
              >
                <div className="flex-1 p-6">
                  <motion.div
                    animate={{ 
                      scale: activeStep === index ? 1.1 : 1,
                      opacity: activeStep === index ? 1 : 0.7
                    }}
                    className="text-center"
                  >
                    <div className="text-6xl mb-4">{step.icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Étape {index + 1}: {step.title}
                    </h3>
                    <p className="text-white/80 text-lg">{step.description}</p>
                  </motion.div>
                </div>

                <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-8 flex-shrink-0">
                  {index + 1}
                </div>

                <div className="flex-1 p-6">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700"
                  >
                    <img 
                      src={`https://images.unsplash.com/photo-${index === 0 ? '1556742049-0cfed4f6a45d' : index === 1 ? '1511593358-7744a5e32edf' : '1593526492-5ba4e2b0ba87'}?w=400&h=300&fit=crop&crop=center`}
                      alt={`Étape ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              NEW HOPE en chiffres
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '10,000+', label: 'Participants heureux' },
              { number: '500+', label: 'Gagnants' },
              { number: '1M€+', label: 'Lots distribués' },
              { number: '99.9%', label: 'Satisfaction client' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1, type: "spring" }}
                  className="text-4xl font-bold text-orange-400 mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">NEW HOPE</h3>
              <p className="text-white/70 mb-4">
                Votre plateforme de confiance pour des tirages au sort transparents et équitables.
              </p>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social, index) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ scale: 1.2, y: -2 }}
                    className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white"
                  >
                    {social.charAt(0).toUpperCase()}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Liens utiles</h4>
              <ul className="space-y-2">
                {['À propos', 'Coffrets', 'FAQ', 'Règlement'].map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5 }}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2">
                {['Centre d\'aide', 'Contact', 'Sécurité', 'Transparence'].map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5 }}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Newsletter</h4>
              <p className="text-white/70 mb-4">
                Restez informé de nos dernières nouveautés et tirages.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-l-lg border border-gray-700 focus:outline-none focus:border-orange-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-r-lg font-semibold"
                >
                  OK
                </motion.button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="border-t border-gray-800 mt-12 pt-8 text-center"
          >
            <p className="text-white/60">
              © 2024 NEW HOPE. Tous droits réservés. | Mentions légales | Politique de confidentialité
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
