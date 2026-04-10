import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Target, Truck, GraduationCap, ChevronDown, Radio, MapPin, Phone, Mail, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [showDiscordModal, setShowDiscordModal] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-white selection:bg-white/20 selection:text-white">
      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#020617]/90 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"}`}>
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/logo-flag.png" alt="MSÜ Logo" className="h-10 w-10 object-contain" />
            <div className="hidden md:block">
              <h1 className="text-lg font-bold leading-none tracking-wider">MSÜ</h1>
              <p className="text-[10px] text-white/60 tracking-[0.2em]">ROLEPLAY</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest">
            <button onClick={() => scrollToSection("home")} className="hover:text-white/70 transition-colors uppercase">Ana Sayfa</button>
            <button onClick={() => scrollToSection("about")} className="hover:text-white/70 transition-colors uppercase">Hakkında</button>
            <button onClick={() => scrollToSection("units")} className="hover:text-white/70 transition-colors uppercase">Birimler</button>
            <button onClick={() => scrollToSection("mission")} className="hover:text-white/70 transition-colors uppercase">Görev</button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-white/70 transition-colors uppercase">İletişim</button>
          </div>

          <Button 
            variant="outline" 
            className="bg-transparent border-white/20 hover:bg-white/10 hover:text-white rounded-none uppercase tracking-widest text-xs"
            onClick={() => setShowDiscordModal(true)}
          >
            Başvuru Yap
          </Button>
        </div>
      </nav>

      {/* Legal Warning Banner */}
      <div className="w-full bg-black/60 backdrop-blur-sm border-b border-white/10 py-2 px-4 text-center sticky top-0 z-40">
        <p className="text-xs md:text-sm text-white/70 tracking-wide font-light">
          ⚠️ RESMİ KURUM VE KURULUŞLAR İLE BİR BAĞLANTISI YOKTUR. CPM OYUNU İÇİNDİR.
        </p>
      </div>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Flag Image */}
        <div className="absolute inset-0 z-0">
          <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/flag-hero_752a9956.png" alt="Türk Bayrağı" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/30 via-[#020617]/60 to-[#020617]"></div>
        </div>
        
        {/* Animated Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] z-0 pointer-events-none"></div>

        <div className="container relative z-10 flex flex-col items-center text-center animate-in fade-in zoom-in duration-1000">
          <div className="mb-6 relative">
            <div className="absolute -inset-4 bg-white/5 blur-2xl rounded-full animate-pulse"></div>
            <img src="/images/shield-logo.png" alt="Kalkan Logo" className="h-32 w-32 md:h-48 md:w-48 object-contain relative z-10 drop-shadow-[0_0_25px_rgba(255,215,0,0.6)]" />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
            MİLLİ SAVUNMA BAKANLIĞI
          </h1>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-[0.2em] mb-8 text-white/80">
            MİLLİ SAVUNMA ÜNİVERSİTESİ
          </h2>
          
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-xs md:text-lg tracking-[0.2em] md:tracking-[0.3em] text-white/60 uppercase mb-12">
            <span>Disiplin</span>
            <span className="w-1 h-1 bg-white/40 rounded-full"></span>
            <span>Görev Bilinci</span>
            <span className="w-1 h-1 bg-white/40 rounded-full"></span>
            <span>Koordinasyon</span>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <button onClick={() => scrollToSection("about")} className="text-white/50 hover:text-white transition-colors">
              <ChevronDown className="w-8 h-8" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative bg-[#020617]">
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <div className="relative military-card p-1 group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/hero-bg_12df6000.jpg" alt="Hakkımızda" className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                <div className="hud-tl hud-corner"></div>
                <div className="hud-br hud-corner"></div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 space-y-6">
              <div className="flex items-center gap-2 text-white/40 mb-2">
                <span className="text-xs tracking-[0.2em] uppercase">01 // Hakkımızda</span>
                <div className="h-[1px] flex-1 bg-white/10"></div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 glitch-text">HAKKIMIZDA</h2>
              
              <p className="text-lg md:text-xl text-white/70 leading-relaxed border-l-2 border-white/20 pl-6">
                Bu web sitesi roleplay (RP) amaçlı olarak oluşturulmuştur. Milli Savunma Üniversitesi yapılanması; disiplin, hiyerarşi ve kurumsal düzen esaslarına dayanır.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-white/5 p-4 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-1">2025</h3>
                  <p className="text-xs text-white/50 uppercase tracking-wider">Kuruluş Yılı</p>
                </div>
                <div className="bg-white/5 p-4 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-1">RP</h3>
                  <p className="text-xs text-white/50 uppercase tracking-wider">Oyun Modu</p>
                </div>
                <div className="bg-white/5 p-4 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-1">COPMA</h3>
                  <p className="text-xs text-white/50 uppercase tracking-wider">Kurucu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Units Section */}
      <section id="units" className="py-24 relative bg-[#0f172a]">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        
        <div className="container relative z-10">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">02 // Operasyonel Güç</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">BİRİMLERİMİZ</h2>
            <div className="w-24 h-1 bg-white/20"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Unit 1 - İstihbarat */}
            <button onClick={() => setSelectedUnit('intelligence')} className="military-card group bg-[#1f2937] hover:bg-[#1f2937]/80 cursor-pointer transition-all duration-300 transform hover:scale-105">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] to-transparent z-10"></div>
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/intel-card_729489eb.jpg" alt="İstihbarat" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6 relative z-20 -mt-12">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <Radio className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">İSTİHBARAT</h3>
                <p className="text-sm text-white/60">Bilgi toplama ve analiz süreçleri ile stratejik üstünlük sağlar.</p>
              </div>
            </button>

            {/* Unit 2 - Operasyon */}
            <button onClick={() => setSelectedUnit('operation')} className="military-card group bg-[#1f2937] hover:bg-[#1f2937]/80 cursor-pointer transition-all duration-300 transform hover:scale-105">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] to-transparent z-10"></div>
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/ops-card_7798736c.jpg" alt="Operasyon" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6 relative z-20 -mt-12">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">OPERASYON</h3>
                <p className="text-sm text-white/60">Planlama ve saha koordinasyonu ile görevleri icra eder.</p>
              </div>
            </button>

            {/* Unit 3 - Lojistik */}
            <button onClick={() => setSelectedUnit('logistics')} className="military-card group bg-[#1f2937] hover:bg-[#1f2937]/80 cursor-pointer transition-all duration-300 transform hover:scale-105">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] to-transparent z-10"></div>
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/logistics-card_36a1e1b4.jpg" alt="Lojistik" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6 relative z-20 -mt-12">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">LOJİSTİK</h3>
                <p className="text-sm text-white/60">Kaynak ve ekipman yönetimi ile sürdürülebilirliği sağlar.</p>
              </div>
            </button>

            {/* Unit 4 - Eğitim */}
            <button onClick={() => setSelectedUnit('education')} className="military-card group bg-[#1f2937] hover:bg-[#1f2937]/80 cursor-pointer transition-all duration-300 transform hover:scale-105">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] to-transparent z-10"></div>
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/unit-education_9f68d888.png" alt="Eğitim" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6 relative z-20 -mt-12">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">EğİTİM</h3>
                <p className="text-sm text-white/60">Personel gelişimi ve senaryo çalışmaları ile yetkinliği artırır.</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-24 relative bg-[#020617] overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12 transform origin-top-right"></div>
        
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="w-full md:w-1/2">
              <span className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4 block">03 // Vizyon</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">GÖREV VE İLKELER</h2>
              
              <div className="space-y-6">
                {[
                  { title: "Hiyerarşik Düzen", desc: "Emir komuta zincirine tam uyum ve saygı." },
                  { title: "Disiplinli İletişim", desc: "Net, kısa ve anlaşılır telsiz ve sözlü iletişim." },
                  { title: "Takım Çalışması", desc: "Bireysel başarı değil, tim başarısı esastır." },
                  { title: "RP Kurallarına Bağlılık", desc: "Rol yapma kurallarına ve senaryoya sadakat." }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 border border-white/20 flex items-center justify-center text-xl font-bold text-white/30 group-hover:text-white group-hover:border-white transition-all duration-300">
                      0{index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1 group-hover:text-blue-400 transition-colors">{item.title}</h3>
                      <p className="text-white/60 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 border-2 border-white/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 border border-dashed border-white/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="w-32 h-32 text-white/20" />
                </div>
                
                {/* Radar Scan Effect */}
                <div className="absolute inset-0 rounded-full overflow-hidden opacity-20">
                  <div className="w-1/2 h-1/2 bg-gradient-to-br from-white to-transparent absolute top-0 left-0 origin-bottom-right animate-[spin_4s_linear_infinite]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative bg-[#0f172a]">
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4 block">04 // İletişim</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">İLETİŞİM</h2>
          
          <p className="text-xl text-white/70 mb-12 leading-relaxed">
            Bu yapı, <span className="font-bold text-white">COPMA öncülüğünde</span> yürütülen roleplay faaliyetleri kapsamında oluşturulmuştur. İletişim ve başvurular, yetkili personel aracılığıyla sağlanmaktadır.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-white/90 rounded-none px-8 py-6 text-lg font-bold tracking-wider w-full md:w-auto"
              onClick={() => setShowDiscordModal(true)}
            >
              <span className="mr-2">DISCORD</span>
              <span className="text-xs bg-black text-white px-2 py-0.5 rounded ml-2">JOIN</span>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-transparent border-white/20 text-white hover:bg-white/10 rounded-none px-8 py-6 text-lg font-bold tracking-wider w-full md:w-auto"
              onClick={() => window.open("https://www.instagram.com/_copma_/?hl=tr", "_blank")}
            >
              BAŞVURU FORMU
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#020617] py-8 border-t border-white/10">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/images/logo-flag.png" alt="MSÜ Logo" className="h-8 w-8 object-contain opacity-50" />
            <span className="text-sm font-bold tracking-widest text-white/50">MSÜ ROLEPLAY</span>
          </div>
          
          <p className="text-xs text-white/30 font-mono">
            © 2025 Milli Savunma Üniversitesi – RP. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>

      {/* Discord Modal */}
      {showDiscordModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border-2 border-white/20 max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowDiscordModal(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h3 className="text-2xl font-bold mb-4 tracking-wider">🔒 DISCORD</h3>
            <p className="text-white/80 leading-relaxed mb-6 font-mono text-sm">
              Bu Discord sunucusu henüz kullanıma açılmamıştır. Açılış tarihi ve başvuru süreci, yetkili birimler tarafından duyurulacaktır.
            </p>
            
            <Button
              onClick={() => setShowDiscordModal(false)}
              className="w-full bg-white text-black hover:bg-white/90 rounded-none font-bold tracking-wider"
            >
              KAPAT
            </Button>
          </div>
        </div>
      )}

      {/* Unit Modal */}
      {selectedUnit && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-black rounded-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            {/* Close Button */}
            <button
              onClick={() => setSelectedUnit(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors duration-300 rounded"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Image Container */}
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-white/5 to-black/50">
              {selectedUnit === 'education' && (
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/unit-education_9f68d888.png" alt="Eğitim" className="w-full h-full object-contain" />
              )}
              {selectedUnit === 'intelligence' && (
                <div className="w-full h-full flex items-center justify-center">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/intel-card_729489eb.jpg" alt="İstihbarat" className="w-full h-full object-cover" />
                </div>
              )}
              {selectedUnit === 'operation' && (
                <div className="w-full h-full flex items-center justify-center">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/ops-card_7798736c.jpg" alt="Operasyon" className="w-full h-full object-cover" />
                </div>
              )}
              {selectedUnit === 'logistics' && (
                <div className="w-full h-full flex items-center justify-center">
                  <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663323636555/BSCbCrrNXaSXvxjsD3crtT/logistics-card_36a1e1b4.jpg" alt="Lojistik" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
