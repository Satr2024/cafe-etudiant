'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Coffee, Utensils, Droplet, Cookie, Gamepad2, Users, Music, MapPin, Mail, Phone, Clock, Star, Heart, Sparkles, Instagram, Navigation } from 'lucide-react';

export default function CafeEtudiant() {
  const [activeCategory, setActiveCategory] = useState('repas');

  const menuItems = {
    repas: [
      { name: 'Pâté jamaïcain', options: ['Bœuf', 'Poulet', 'Légumes'], price: 'Abordable' },
      { name: 'Grilled cheese croustillant', description: 'Au fromage fondant', price: 'Abordable' },
      { name: 'Sandwich halal au poulet', price: 'Abordable' }
    ],
    boissons: [
      { name: 'Jus', options: ['Pomme', 'Tropical'], price: 'Abordable' },
      { name: 'Boisson de soya au chocolat', price: 'Abordable' }
    ],
    desserts: [
      { name: 'Biscuit maison', price: 'Abordable' },
      { name: 'Compote de fruits', price: 'Abordable' },
      { name: 'Sandwich à la crème glacée', price: 'Abordable' }
    ]
  };

  const activities = [
    { icon: Utensils, title: 'Manger à prix abordable', description: 'Repas délicieux et accessibles' },
    { icon: Coffee, title: 'Apporter ton repas', description: 'Espace convivial pour manger' },
    { icon: Gamepad2, title: 'Jeux de société', description: 'Baby-foot, Uno, Échecs, etc.' },
    { icon: Users, title: 'Socialiser', description: 'Rencontre tes amis' },
    { icon: Music, title: 'Bonne musique', description: 'Ambiance chaleureuse' },
    { icon: Heart, title: 'Lieu accueillant', description: 'Géré par des élèves, pour des élèves' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Hero Section with 3D Effects */}
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        {/* 3D Geometric Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-orange-800/10 to-transparent transform rotate-12 scale-150"></div>
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-transparent via-amber-800/10 to-transparent transform -rotate-12 scale-150"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto">
            {/* 3D Logo Container */}
            <div className="flex justify-center mb-8">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-400 to-amber-400 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl transform transition-all duration-500 hover:scale-110 hover:rotate-3 hover:shadow-orange-500/50">
                  <img 
                    src="/logo.png" 
                    alt="Café-Étudiant Logo" 
                    className="w-24 h-24 md:w-32 md:h-32 object-contain filter drop-shadow-lg"
                  />
                </div>
              </div>
            </div>
            
            {/* 3D Title */}
            <div className="relative mb-6">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 transform transition-all duration-700 hover:scale-105 hover:-translate-y-2">
                <span className="inline-block transform hover:rotate-3 transition-transform duration-300">☕</span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-orange-100 drop-shadow-2xl">
                  Café-Étudiant
                </span>
              </h1>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-white to-transparent blur-sm"></div>
            </div>
            
            <h2 className="text-2xl md:text-3xl mb-6 text-orange-100 transform transition-all duration-500 hover:scale-105">
              L'Entre-2
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-orange-50 max-w-2xl mx-auto transform transition-all duration-700 hover:scale-105">
              Un lieu chaleureux où les étudiants peuvent se détendre, manger, jouer et socialiser
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-lg px-6 py-2 bg-white/20 text-white border-white/30 transform transition-all duration-300 hover:scale-110 hover:bg-white/30 hover:shadow-lg">
                🎓 École secondaire Antoine-De-Saint-Exupéry
              </Badge>
              <Badge variant="secondary" className="text-lg px-6 py-2 bg-white/20 text-white border-white/30 transform transition-all duration-300 hover:scale-110 hover:bg-white/30 hover:shadow-lg">
                📍 Local H115
              </Badge>
              <a 
                href="https://maps.app.goo.gl/SG4Kw3rfLQrdrkeM9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full font-semibold transform transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
              >
                <Navigation className="w-5 h-5" />
                Itinéraire
              </a>
              <a 
                href="https://www.instagram.com/stex_cafeetudiant?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold transform transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50"
              >
                <Instagram className="w-5 h-5" />
                Instagram
              </a>
            </div>
          </div>
        </div>
        
        {/* 3D Wave Effect */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20 text-orange-50 transform rotate-180" viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path 
              d="M0,50 C320,100 420,0 740,50 C1060,100 1160,0 1440,50 L1440,100 L0,100 Z" 
              fill="currentColor"
              className="animate-pulse"
            />
          </svg>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-orange-200 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-orange-200/50 hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-orange-800 flex items-center justify-center gap-2">
                <Sparkles className="w-8 h-8 text-orange-600 transform transition-transform duration-300 hover:rotate-12" />
                C'est quoi le Café-Étudiant ?
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-gray-700 leading-relaxed transform transition-all duration-300 hover:scale-105">
                Le Café-L'Entre-2, aussi appelé Café-Étudiant, est un projet <strong>géré par des élèves, pour des élèves</strong> à l'école secondaire Antoine-De-Saint-Exupéry.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mt-4 transform transition-all duration-300 hover:scale-105">
                C'est un lieu chaleureux où les étudiants peuvent se détendre, manger, jouer et socialiser dans une ambiance conviviale.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 px-4 bg-white/50 relative z-10">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-orange-800 mb-4 flex items-center justify-center gap-3 transform transition-all duration-500 hover:scale-105">
              <Utensils className="w-10 h-10 transform hover:rotate-12 transition-transform duration-300" />
              Menu du Café-Étudiant
            </h2>
            <p className="text-xl text-gray-600 transform transition-all duration-300 hover:scale-105">Découvrez nos délicieuses options à prix abordable</p>
          </div>

          {/* Category Tabs with 3D Effects */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button
              variant={activeCategory === 'repas' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('repas')}
              className="flex items-center gap-2 px-6 py-3 transform transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg"
            >
              <Utensils className="w-5 h-5 transform hover:rotate-12 transition-transform duration-300" />
              🥘 Repas
            </Button>
            <Button
              variant={activeCategory === 'boissons' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('boissons')}
              className="flex items-center gap-2 px-6 py-3 transform transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg"
            >
              <Droplet className="w-5 h-5 transform hover:rotate-12 transition-transform duration-300" />
              🥤 Boissons
            </Button>
            <Button
              variant={activeCategory === 'desserts' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('desserts')}
              className="flex items-center gap-2 px-6 py-3 transform transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg"
            >
              <Cookie className="w-5 h-5 transform hover:rotate-12 transition-transform duration-300" />
              🍪 Desserts
            </Button>
          </div>

          {/* Menu Items Grid with 3D Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {menuItems[activeCategory].map((item, index) => (
              <Card key={index} className="border-orange-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-orange-200/50 bg-white/90 backdrop-blur-sm transform hover:rotate-1">
                <CardHeader>
                  <CardTitle className="text-xl text-orange-800 transform transition-all duration-300 hover:scale-105">{item.name}</CardTitle>
                  {item.description && (
                    <CardDescription className="text-gray-600 transform transition-all duration-300 hover:scale-105">{item.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  {item.options && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {item.options.map((option, optIndex) => (
                        <Badge key={optIndex} variant="secondary" className="bg-orange-100 text-orange-800 transform transition-all duration-300 hover:scale-110 hover:bg-orange-200">
                          {option}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 font-semibold transform transition-all duration-300 hover:scale-110">{item.price}</span>
                    <Star className="w-5 h-5 text-yellow-500 fill-current transform transition-all duration-300 hover:rotate-12 hover:scale-110" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-orange-800 mb-4 flex items-center justify-center gap-3 transform transition-all duration-500 hover:scale-105">
              <Gamepad2 className="w-10 h-10 transform hover:rotate-12 transition-transform duration-300" />
              🎲 Activités et ambiance
            </h2>
            <p className="text-xl text-gray-600 transform transition-all duration-300 hover:scale-105">Au Café, tu peux :</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {activities.map((activity, index) => (
              <Card key={index} className="border-orange-200 hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-3 hover:shadow-orange-200/50 bg-white/90 backdrop-blur-sm transform hover:rotate-1">
                <CardHeader className="text-center">
                  <div className="mx-auto p-3 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full w-fit mb-3 transform transition-all duration-300 hover:scale-110 hover:rotate-12 hover:shadow-lg">
                    <activity.icon className="w-8 h-8 text-orange-600 transform transition-transform duration-300 hover:scale-110" />
                  </div>
                  <CardTitle className="text-xl text-orange-800 transform transition-all duration-300 hover:scale-105">{activity.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 transform transition-all duration-300 hover:scale-105">{activity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 px-4 bg-white/50 relative z-10">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-orange-200 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-orange-200/50 hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-orange-800 flex items-center justify-center gap-3">
                <MapPin className="w-8 h-8 transform transition-transform duration-300 hover:rotate-12" />
                📍 Où nous trouver ?
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-xl text-gray-700 mb-6 transform transition-all duration-300 hover:scale-105">
                Le Café-Étudiant se situe au <strong>local H115</strong>, dans le bâtiment principal de la grande école.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Badge variant="secondary" className="text-lg px-6 py-3 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border-orange-200 transform transition-all duration-300 hover:scale-110 hover:shadow-lg">
                  École secondaire Antoine-De-Saint-Exupéry
                </Badge>
                <a 
                  href="https://maps.app.goo.gl/SG4Kw3rfLQrdrkeM9" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full font-semibold transform transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
                >
                  <Navigation className="w-5 h-5" />
                  Voir sur Google Maps
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-orange-200 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-orange-200/50 hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-orange-800 flex items-center justify-center gap-3">
                <Mail className="w-8 h-8 transform transition-transform duration-300 hover:rotate-12" />
                💬 Contacts
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 transform transition-all duration-300 hover:scale-105">
                  <Users className="w-6 h-6 text-orange-600 transform hover:rotate-12 transition-transform duration-300" />
                  <span className="text-lg"><strong>Serey Suon</strong> — par Teams</span>
                </div>
                <div className="flex items-center justify-center gap-3 transform transition-all duration-300 hover:scale-105">
                  <Mail className="w-6 h-6 text-orange-600 transform hover:rotate-12 transition-transform duration-300" />
                  <span className="text-lg">serey.suon@ymcaquebec.org</span>
                </div>
                <div className="flex items-center justify-center gap-3 transform transition-all duration-300 hover:scale-105">
                  <a 
                    href="https://www.instagram.com/stex_cafeetudiant?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transform transition-all duration-300 hover:scale-110 hover:rotate-12 hover:shadow-lg">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                      @stex_cafeetudiant
                    </span>
                  </a>
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                  <p className="text-gray-700">
                    <strong>Site créé par Benit Madimba et le comité Marketing.</strong>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white py-8 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white/5 to-transparent transform rotate-12 scale-150"></div>
        <div className="relative container mx-auto text-center z-10">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full transform transition-all duration-300 hover:scale-110 hover:rotate-12">
              <Coffee className="w-8 h-8" />
            </div>
          </div>
          <p className="text-lg mb-2 transform transition-all duration-300 hover:scale-105">© 2025 Café-Étudiant — École secondaire Antoine-De-Saint-Exupéry</p>
          <p className="text-orange-100 transform transition-all duration-300 hover:scale-105">L'Entre-2 • Un lieu pour les élèves, par les élèves</p>
        </div>
      </footer>

      {/* Custom CSS for 3D animations */}
      <style jsx>{`
        @keyframes tilt {
          0%, 100% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(1deg) scale(1.05); }
          75% { transform: rotate(-1deg) scale(1.05); }
        }
        
        .animate-tilt {
          animation: tilt 4s ease-in-out infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}