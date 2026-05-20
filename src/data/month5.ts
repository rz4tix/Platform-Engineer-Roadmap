import { Month } from './types';

export const month5: Month = {
  monthNumber: 5,
  title: "Local MLOps, Voice UI & Capstone",
  description: "Modelleri kendi verinle eğitme (Fine-tuning), tamamen lokal sesli asistan arayüzü ve tüm teknolojileri birleştiren devasa bitirme projesi.",
  icon: "cpu",
  weeks: [
    {
      weekNumber: 9,
      title: "Local MLOps & Voice/Avatar",
      focus: "Model eğitimi ve açık kaynak etkileşim sistemleri.",
      days: [
        {
          dayNumber: 41,
          title: "Fine-Tuning Dataset Preparation",
          description: "Kendi DevOps modelini eğitmek için veri hazırlığı.",
          tasks: [
            { 
              id: "m5w1d1t1", 
              text: "Şirket içi scriptleri ve YAML'ları topla.",
              description: "Eğitim için kullanacağın kendi yazdığın Bash scriptlerini, Terraform kodlarını ve Kubernetes YAML dosyalarını bir klasörde topla."
            },
            { 
              id: "m5w1d1t2", 
              text: "Verileri Alpaca JSON formatına çevir.",
              description: "Python ile bir script yazarak bu dosyaları 'instruction', 'input', 'output' formatında bir JSONL veri setine dönüştür."
            },
            { 
              id: "m5w1d1t3", 
              text: "HuggingFace Datasets ile veriyi yükle ve temizle.",
              description: "'datasets' kütüphanesini kullanarak oluşturduğun JSONL dosyasını yükle, gereksiz boşlukları temizle ve tokenize etmeye hazır hale getir."
            }
          ]
        },
        {
          dayNumber: 42,
          title: "Local Fine-Tuning with Unsloth",
          description: "Ubuntu GPU sunucunda model eğitme.",
          tasks: [
            { 
              id: "m5w1d2t1", 
              text: "Unsloth kur ve Llama-3 modelini yükle.",
              description: "Eğitimi 2x daha hızlı ve %70 daha az VRAM ile yapan 'Unsloth' kütüphanesini Ubuntu sunucuna kur. Llama-3 base modelini 4-bit quantization ile yükle."
            },
            { 
              id: "m5w1d2t2", 
              text: "QLoRA ile modelini DevOps verinle eğit.",
              description: "Hazırladığın veri setini kullanarak modele kendi şirketinin altyapı standartlarını öğreten bir Fine-Tuning (SFTTrainer) işlemi başlat."
            },
            { 
              id: "m5w1d2t3", 
              text: "LoRA adaptörlerini merge edip GGUF'a çevir.",
              description: "Eğitim sonucunda oluşan küçük boyutlu LoRA ağırlıklarını base modelle birleştir. 'llama.cpp' ile vLLM'de veya Ollama'da çalışacak formata dönüştür."
            }
          ]
        },
        {
          dayNumber: 43,
          title: "Local Speech-to-Text (STT)",
          description: "Kullanıcı sesini anlama (Ücretsiz).",
          tasks: [
            { 
              id: "m5w1d3t1", 
              text: "faster-whisper ile lokalde sesi metne çevir.",
              description: "OpenAI API yerine, tamamen lokalde ve GPU üzerinde çok hızlı çalışan 'faster-whisper' kütüphanesini kur."
            },
            { 
              id: "m5w1d3t2", 
              text: "FastAPI ile STT endpoint'i yaz.",
              description: "Kullanıcıdan ses dosyası (WAV/WebM) alan ve faster-whisper ile metne çevirip JSON dönen bir POST endpoint'i oluştur."
            },
            { 
              id: "m5w1d3t3", 
              text: "Next.js'den mikrofonla alınan sesi backend'e stream et.",
              description: "Next.js arayüzünde Web Audio API kullanarak kullanıcının sesini kaydet. Kaydedilen veriyi yazdığın FastAPI endpoint'ine gönder."
            }
          ]
        },
        {
          dayNumber: 44,
          title: "Local Text-to-Speech (TTS)",
          description: "Açık kaynak ses sentezleme.",
          tasks: [
            { 
              id: "m5w1d4t1", 
              text: "Piper TTS veya Coqui TTS kur.",
              description: "Azure/VibeVoice yerine, lokalde çok hızlı ve doğal ses üreten açık kaynak Piper TTS (veya Coqui) motorunu Ubuntu sunucuna kur."
            },
            { 
              id: "m5w1d4t2", 
              text: "Agent cevaplarını sese dönüştüren servis yaz.",
              description: "LangGraph agent'ından çıkan nihai metin cevabını Piper TTS'e gönderip WAV dosyası üreten bir Python fonksiyonu yaz."
            },
            { 
              id: "m5w1d4t3", 
              text: "Sesi frontend'e stream ederek çal.",
              description: "Üretilen ses dosyasını FastAPI üzerinden Next.js frontend'ine stream et ve HTML5 Audio elementi ile otomatik çalınmasını sağla."
            }
          ]
        },
        {
          dayNumber: 45,
          title: "Local Avatar Generation",
          description: "Açık kaynak dijital insan teknolojileri.",
          tasks: [
            { 
              id: "m5w1d5t1", 
              text: "Wav2Lip veya SadTalker reposunu klonla.",
              description: "NVIDIA ACE yerine tamamen açık kaynak olan ve bir ses dosyası ile statik bir resmi konuşturabilen Wav2Lip veya SadTalker'ı kur."
            },
            { 
              id: "m5w1d5t2", 
              text: "TTS'ten çıkan sesi Avatar modeline ver.",
              description: "Piper TTS'ten elde ettiğin ses dosyasını ve bir 'DevOps Mühendisi' resmini SadTalker'a vererek dudak senkronizasyonlu bir video üret."
            },
            { 
              id: "m5w1d5t3", 
              text: "Avatar videosunu IDP arayüzünde göster.",
              description: "Üretilen MP4 videosunu Next.js arayüzünde, chat penceresinin yanındaki bir 'AI Asistan' kutucuğunda oynat."
            }
          ]
        }
      ]
    },
    {
      weekNumber: 10,
      title: "Capstone: The Ultimate AI-Assisted IDP",
      focus: "Tüm öğrenilenleri tek bir devasa projede birleştirme.",
      days: [
        {
          dayNumber: 46,
          title: "Architecture & Infrastructure Setup",
          description: "Proje mimarisini kurma.",
          tasks: [
            { 
              id: "m5w2d1t1", 
              text: "K3s üzerinde Crossplane, ArgoCD ve PLG stack'ini kur.",
              description: "Bitirme projesi için Ubuntu sunucunu sıfırla. Altyapı yönetimi için Crossplane, deployment için ArgoCD ve metrikler için Prometheus/Loki kur."
            },
            { 
              id: "m5w2d1t2", 
              text: "Next.js, Go ve Python repolarını Gitea'da oluştur.",
              description: "Microservice mimarisine uygun olarak projeyi 3 ana repoya böl. Her servis için Dockerfile'ları ve Gitea Actions pipeline'larını hazırla."
            },
            { 
              id: "m5w2d1t3", 
              text: "Tüm servisleri ArgoCD ile deploy et.",
              description: "Yazdığın tüm backend ve frontend servislerini Helm chart'ları ile paketleyip ArgoCD üzerinden K3s'e deploy et."
            }
          ]
        },
        {
          dayNumber: 47,
          title: "Core IDP & MCP Integration",
          description: "Platform araçlarını bağlama.",
          tasks: [
            { 
              id: "m5w2d2t1", 
              text: "Go/Python backend'lerini IDP'ye bağla.",
              description: "Next.js tabanlı Internal Developer Platform (IDP) arayüzünü, Go ve Python ile yazdığın backend API'lerine bağlayarak verileri UI'da göster."
            },
            { 
              id: "m5w2d2t2", 
              text: "MCP sunucularını LangGraph agent'ına entegre et.",
              description: "Agent'ın tool listesini dinamik olarak K8s, ArgoCD ve Prometheus MCP sunucularından çekecek şekilde yapılandır."
            },
            { 
              id: "m5w2d2t3", 
              text: "Agent'ın yetki sınırlarını (RBAC) belirle.",
              description: "Agent'ın K3s üzerinde hangi namespace'lerde işlem yapabileceğini kısıtlayan Kubernetes Role ve RoleBinding'leri oluştur."
            }
          ]
        },
        {
          dayNumber: 48,
          title: "Deploying the Custom SRE Agent",
          description: "Kendi eğittiğin modeli prod'a alma.",
          tasks: [
            { 
              id: "m5w2d3t1", 
              text: "Fine-tune ettiğin modeli vLLM ile K3s'te serve et.",
              description: "Eğittiğin DevOps modelini bir Docker imajına koyarak vLLM ile Kubernetes üzerinde ayağa kaldır. GPU limitlerini ayarla."
            },
            { 
              id: "m5w2d3t2", 
              text: "Agent'ın reasoning motoru olarak bu modeli kullan.",
              description: "LangGraph agent'ının OpenAI API'leri yerine, vLLM üzerinden serve ettiğin kendi lokal modeline istek atmasını sağla."
            },
            { 
              id: "m5w2d3t3", 
              text: "RAG sistemini agent'a bir Tool olarak ekle.",
              description: "Agent'ın bilmediği bir sorunla karşılaştığında, yazdığın lokal Qdrant tabanlı RAG sistemine başvurup geçmiş Post-Mortem'leri okumasını sağla."
            }
          ]
        },
        {
          dayNumber: 49,
          title: "Voice & Avatar UI Integration",
          description: "Kullanıcı arayüzünü tamamlama.",
          tasks: [
            { 
              id: "m5w2d4t1", 
              text: "IDP'ye sesli asistan butonu ekle.",
              description: "Dashboard'un sağ alt köşesine yüzen bir sesli asistan butonu ekle. Basılı tutulduğunda dinleyen, bırakıldığında backend'e gönderen şık bir animasyon yap."
            },
            { 
              id: "m5w2d4t2", 
              text: "Agent'ın işlemlerini UI'da canlı göster.",
              description: "Kullanıcı sesli komut verdiğinde, agent arka planda tool'ları çalıştırırken Next.js arayüzünde adımları (örn: 'Loglar okunuyor...', 'Pod siliniyor...') canlı göster."
            },
            { 
              id: "m5w2d4t3", 
              text: "İşlem bitince Avatar ile sesli yanıt ver.",
              description: "Agent işlemi tamamladığında, Piper TTS ve SadTalker ile üretilen videoyu frontend'de oynatarak kullanıcıya sesli ve görüntülü rapor sun."
            }
          ]
        },
        {
          dayNumber: 50,
          title: "Final Polish, Chaos Test & Demo",
          description: "Test ve sunum.",
          tasks: [
            { 
              id: "m5w2d5t1", 
              text: "'Prod DB yavaşladı' diyerek agent'ı sesli tetikle.",
              description: "Sistemi uçtan uca test et. Chaos Mesh ile DB'ye yük bindir. Agent'ın Prometheus'tan metrik okuyup, logları inceleyip sorunu kendi kendine çözmesini test et."
            },
            { 
              id: "m5w2d5t2", 
              text: "Human-in-the-loop onay mekanizmasını test et.",
              description: "Agent veritabanını restart etmek istediğinde IDP arayüzüne onay kutusu düşmesini ve sen onaylamadan işlem yapmamasını doğrula."
            },
            { 
              id: "m5w2d5t3", 
              text: "Kapsamlı mimari diyagramı ve README hazırla.",
              description: "Projenin Gitea reposu için, kullanılan tüm lokal teknolojileri, kurulum adımlarını ve mimari şemayı (Mermaid.js ile) içeren profesyonel bir dokümantasyon yaz."
            }
          ]
        }
      ]
    }
  ]
};
