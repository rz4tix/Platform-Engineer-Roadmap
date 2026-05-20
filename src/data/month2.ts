import { Month } from './types';

export const month2: Month = {
  monthNumber: 2,
  title: "Platform Engineering & Internal Developer Portals",
  description: "Go/Python ile platform araçları geliştirme, K8s Operator yazma ve Backstage ile Developer Self-Service portalı kurma.",
  icon: "code",
  weeks: [
    {
      weekNumber: 3,
      title: "Platform Tooling with Go & Python",
      focus: "Mühendisler için otomasyon ve CLI araçları.",
      days: [
        {
          dayNumber: 11,
          title: "Go CLI Tools & Concurrency",
          description: "Go ile yüksek performanslı sistem araçları.",
          tasks: [
            { 
              id: "m2w1d1t1", 
              text: "Cobra ile K8s cluster info çeken CLI yaz.",
              description: "Go 'cobra' kütüphanesini kullanarak 'platform-cli get status' komutuyla K3s cluster'ının genel sağlık durumunu terminale renkli basan bir araç geliştir."
            },
            { 
              id: "m2w1d1t2", 
              text: "Goroutines ile paralel log analizi yap.",
              description: "Go'nun 'goroutine' ve 'channel' yapılarını kullanarak devasa bir log dosyasını parçalara bölüp paralel okuyan ve hataları sayan bir worker pool yaz."
            },
            { 
              id: "m2w1d1t3", 
              text: "CLI aracına Viper ile config desteği ekle.",
              description: "'viper' entegrasyonu ile CLI aracının ayarlarını (Kubeconfig path, API key vb.) bir 'config.yaml' dosyasından ve environment variable'lardan okumasını sağla."
            }
          ]
        },
        {
          dayNumber: 12,
          title: "Kubernetes Operators (Go)",
          description: "K8s kontrol döngüsünü (Control Loop) genişletme.",
          tasks: [
            { 
              id: "m2w1d2t1", 
              text: "Kubebuilder ile yeni bir Operator projesi başlat.",
              description: "Go tabanlı 'Kubebuilder' aracı ile yeni bir K8s Operator iskeleti oluştur. 'AppEnvironment' adında bir Custom Resource Definition (CRD) tanımla."
            },
            { 
              id: "m2w1d2t2", 
              text: "Reconcile loop yazarak CRD state'ini yönet.",
              description: "Kullanıcı 'AppEnvironment' oluşturduğunda otomatik olarak Namespace, ResourceQuota ve RoleBinding yaratan Reconcile (uzlaştırma) fonksiyonunu Go ile kodla."
            },
            { 
              id: "m2w1d2t3", 
              text: "Operator'ü K3s cluster'ına deploy et.",
              description: "Yazdığın operator'ün imajını build edip lokal Harbor registry'ye pushla ve K3s üzerinde çalıştırarak test et."
            }
          ]
        },
        {
          dayNumber: 13,
          title: "Python Automation & APIs",
          description: "Python ile sistem yönetimi.",
          tasks: [
            { 
              id: "m2w1d3t1", 
              text: "FastAPI ile platform metriklerini sunan API yaz.",
              description: "Python 'FastAPI' kullanarak asenkron çalışan, Prometheus API'sinden aldığı metrikleri JSON olarak dışarı sunan bir backend servisi ayağa kaldır."
            },
            { 
              id: "m2w1d3t2", 
              text: "K8s Python Client ile podları restart eden script yaz.",
              description: "'kubernetes' Python paketini kullanarak, belirli bir namespace'teki CrashLoopBackOff durumuna düşmüş podları bulup otomatik silen bir script yaz."
            },
            { 
              id: "m2w1d3t3", 
              text: "Pydantic ile API validasyonları ekle.",
              description: "FastAPI endpoint'lerine gelen istekleri doğrulamak (örn: CPU limiti 4'ten büyük olamaz) için Pydantic modelleri oluştur."
            }
          ]
        },
        {
          dayNumber: 14,
          title: "Bash Scripting on Steroids",
          description: "Linux terminalinde ustalaşma.",
          tasks: [
            { 
              id: "m2w1d4t1", 
              text: "Sed/Awk ile log analizi yapan one-liner yaz.",
              description: "Terminalde 'awk', 'sed' ve 'grep' komutlarını pipe (|) ile bağlayarak, bir access.log dosyasından en çok istek atan ilk 10 IP adresini çıkaran tek satırlık komut yaz."
            },
            { 
              id: "m2w1d4t2", 
              text: "set -euo pipefail ile güvenli backup scripti yaz.",
              description: "Bash scriptlerinde hata yönetimini sağlamlaştırmak için 'set -euo pipefail' kullan. PostgreSQL yedeği alıp lokal diske kaydeden script hazırla."
            },
            { 
              id: "m2w1d4t3", 
              text: "Cronjob ile backup scriptini otomatikleştir.",
              description: "Yazdığın backup scriptini Kubernetes CronJob objesi olarak tanımla ve her gece saat 03:00'te çalışmasını sağla."
            }
          ]
        },
        {
          dayNumber: 15,
          title: "Platform Security & Policy",
          description: "Güvenliği sola kaydırma (Shift-Left Security).",
          tasks: [
            { 
              id: "m2w1d5t1", 
              text: "Kyverno ile K8s policy yaz.",
              description: "Cluster'a Kyverno kur. Geliştiricilerin 'latest' tag'ine sahip container imajlarını deploy etmesini engelleyen bir Validating Policy yaz."
            },
            { 
              id: "m2w1d5t2", 
              text: "Trivy ile container image scan pipeline'ı kur.",
              description: "Aqua Security 'Trivy' aracını lokal CI/CD pipeline'ına entegre et. İmajda 'Critical' seviyesinde zafiyet (CVE) varsa pipeline'ın fail olmasını sağla."
            },
            { 
              id: "m2w1d5t3", 
              text: "Kube-bench ile CIS benchmark testi yap.",
              description: "Lokal K3s cluster'ının ne kadar güvenli olduğunu ölçmek için kube-bench çalıştır ve çıkan güvenlik uyarılarını düzelt."
            }
          ]
        }
      ]
    },
    {
      weekNumber: 4,
      title: "Internal Developer Platform (IDP)",
      focus: "Geliştirici deneyimini (DevEx) iyileştiren portallar.",
      days: [
        {
          dayNumber: 16,
          title: "Backstage.io Setup",
          description: "Spotify'ın açık kaynak IDP aracı.",
          tasks: [
            { 
              id: "m2w2d1t1", 
              text: "Backstage.io kur ve Software Catalog'a servis ekle.",
              description: "Lokalde bir Backstage instance'ı ayağa kaldır. 'catalog-info.yaml' dosyaları oluşturarak mevcut mikroservislerini Backstage arayüzüne kaydet."
            },
            { 
              id: "m2w2d1t2", 
              text: "TechDocs ile markdown dokümantasyonunu entegre et.",
              description: "Servislerin repository'lerindeki Markdown (.md) dosyalarını okuyup Backstage içinde güzel bir dokümantasyon sitesi olarak sunan TechDocs eklentisini yapılandır."
            },
            { 
              id: "m2w2d1t3", 
              text: "Kubernetes plugin'ini Backstage'e bağla.",
              description: "Backstage K8s eklentisini yapılandırarak, developer'ların kendi servislerinin pod durumlarını doğrudan Backstage arayüzünden görmesini sağla."
            }
          ]
        },
        {
          dayNumber: 17,
          title: "Custom IDP Frontend (Next.js)",
          description: "Kendi özel platform arayüzünü kodlama.",
          tasks: [
            { 
              id: "m2w2d2t1", 
              text: "Next.js + Tailwind ile kendi IDP arayüzünü tasarla.",
              description: "Eğer Backstage ağır geliyorsa, Next.js, Tailwind CSS ve Shadcn UI kullanarak sol menüsü ve dashboard'u olan modern, karanlık temalı bir IDP arayüzü kodla."
            },
            { 
              id: "m2w2d2t2", 
              text: "Go API'ne bağlanarak servis listesini UI'da göster.",
              description: "React Query kullanarak, yazdığın Go/FastAPI backend'inden K8s cluster verilerini çek ve Next.js arayüzünde interaktif bir tablo içinde listele."
            },
            { 
              id: "m2w2d2t3", 
              text: "Zustand ile global state yönetimi kur.",
              description: "Hafif bir state manager olan 'zustand' ile kullanıcının giriş yapıp yapmadığını ve rolünü (admin/developer) tutan global bir store oluştur."
            }
          ]
        },
        {
          dayNumber: 18,
          title: "Developer Self-Service",
          description: "Yazılımcılara otonomi kazandırma.",
          tasks: [
            { 
              id: "m2w2d3t1", 
              text: "Backstage Scaffolder ile yeni microservice şablonu oluştur.",
              description: "Yazılımcıların tek tıkla yeni bir Go/Python projesi başlatabilmesi için Backstage Software Templates (Scaffolder) yaz."
            },
            { 
              id: "m2w2d3t2", 
              text: "Scaffolder'ı lokal Gitea'ya bağla.",
              description: "Şablon çalıştırıldığında otomatik olarak lokal Gitea'da repo oluşturup ilk CI pipeline'ını kuracak entegrasyonu yap."
            },
            { 
              id: "m2w2d3t3", 
              text: "Golden Path dokümantasyonu yaz.",
              description: "Şirket içinde bir uygulamanın fikirden prod ortamına gitmesi için önerilen en güvenli ve desteklenen yolu anlatan 'Golden Path' dokümanı hazırla."
            }
          ]
        },
        {
          dayNumber: 19,
          title: "FinOps & Cost Optimization",
          description: "Kaynak ve maliyet optimizasyonu.",
          tasks: [
            { 
              id: "m2w2d4t1", 
              text: "Kubecost (OSS) kur ve namespace bazlı analizi yap.",
              description: "Cluster'a açık kaynak Kubecost kur. Hangi takımın (namespace) ne kadar CPU/RAM harcadığını hesaplayan dashboard'u incele."
            },
            { 
              id: "m2w2d4t2", 
              text: "Right-sizing tavsiyelerini uygula.",
              description: "Kubecost'un önerilerine bakarak gereksiz yere büyük CPU/RAM request'i verilmiş podların limitlerini düşür (Right-sizing)."
            },
            { 
              id: "m2w2d4t3", 
              text: "Infracost'u CI pipeline'ına ekle.",
              description: "Terraform kodlarına Infracost entegre et. Bir developer yeni bir sunucu ekleyen PR açtığında, tahmini maliyet artışını yorum olarak yazsın."
            }
          ]
        },
        {
          dayNumber: 20,
          title: "Platform Observability UI",
          description: "Metrikleri developerlara sunma.",
          tasks: [
            { 
              id: "m2w2d5t1", 
              text: "IDP üzerinden DORA metriklerini gösteren dashboard yap.",
              description: "Next.js IDP arayüzüne; Deployment Frequency, Lead Time for Changes, MTTR gibi DORA metriklerini gösteren grafikler (Recharts ile) ekle."
            },
            { 
              id: "m2w2d5t2", 
              text: "Developer portalına Grafana panellerini embed et.",
              description: "Grafana'daki spesifik bir servis dashboard'unu iframe veya API aracılığıyla doğrudan Next.js IDP veya Backstage arayüzünün içine göm."
            },
            { 
              id: "m2w2d5t3", 
              text: "ArgoCD durumunu IDP'ye yansıt.",
              description: "ArgoCD API'sini kullanarak uygulamaların Sync durumlarını (Healthy/Degraded) Next.js IDP arayüzünde yeşil/kırmızı statü ikonlarıyla göster."
            }
          ]
        }
      ]
    }
  ]
};
