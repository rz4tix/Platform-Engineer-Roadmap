import { Month } from './types';

export const month1: Month = {
  monthNumber: 1,
  title: "On-Prem SRE & Cloud-Native Altyapı",
  description: "Ubuntu GPU sunucunu Kubernetes (K3s) ile bir bulut ortamına çevirme, GitOps, Gözlemlenebilirlik (PLG Stack) ve Chaos Engineering.",
  icon: "server",
  weeks: [
    {
      weekNumber: 1,
      title: "Bare Metal to Cloud Native",
      focus: "Fiziksel sunucuyu modern bir platforma dönüştürme.",
      days: [
        {
          dayNumber: 1,
          title: "Ubuntu Hardening & K3s Setup",
          description: "Sunucu güvenliği ve hafif Kubernetes kurulumu.",
          tasks: [
            { 
              id: "m1w1d1t1", 
              text: "Ubuntu sunucunda temel güvenlik (Hardening) ayarlarını yap.",
              description: "UFW ile firewall kur, SSH portunu değiştir, root girişini kapat ve fail2ban kurarak brute-force saldırılarını engelle."
            },
            { 
              id: "m1w1d1t2", 
              text: "K3s (Lightweight Kubernetes) kurulumunu gerçekleştir.",
              description: "Rancher'ın K3s dağıtımını kullanarak tek node'lu (veya agent'larla çoklu) bir Kubernetes cluster'ı ayağa kaldır. ~/.kube/config dosyanı ayarla."
            },
            { 
              id: "m1w1d1t3", 
              text: "NVIDIA Device Plugin ve GPU Operator kur.",
              description: "K3s üzerinde GPU kullanabilmek için NVIDIA Container Toolkit'i kur ve Kubernetes NVIDIA Device Plugin'i (veya GPU Operator) deploy ederek pod'ların GPU'yu görmesini sağla."
            }
          ]
        },
        {
          dayNumber: 2,
          title: "Local IaC with Terraform",
          description: "Lokal kaynakları kod ile yönetme.",
          tasks: [
            { 
              id: "m1w1d2t1", 
              text: "Terraform Docker/KVM provider ile lokal altyapı kur.",
              description: "AWS yerine Terraform'un Docker veya Libvirt (KVM) provider'ını kullanarak Ubuntu sunucunda sanal makineler veya container'lar provizyonla."
            },
            { 
              id: "m1w1d2t2", 
              text: "Terragrunt ile state yönetimini yapılandır.",
              description: "Lokalde tuttuğun Terraform state'lerini modüler hale getirmek ve DRY prensibini uygulamak için Terragrunt kullan."
            },
            { 
              id: "m1w1d2t3", 
              text: "Kendi Terraform modülünü yaz ve lokal Git'te versiyonla.",
              description: "Standart bir Nginx + PostgreSQL stack'i kuran bir Terraform modülü yaz. Bunu lokalde kuracağın bir Git reposunda (veya Gitea'da) versiyonla."
            }
          ]
        },
        {
          dayNumber: 3,
          title: "GitOps with ArgoCD",
          description: "Pull-based deployment stratejileri.",
          tasks: [
            { 
              id: "m1w1d3t1", 
              text: "K3s cluster'ına ArgoCD kur ve arayüze eriş.",
              description: "ArgoCD'yi K3s üzerine deploy et. Port-forward veya Ingress (Traefik) üzerinden arayüzüne erişim sağla ve admin şifresini al."
            },
            { 
              id: "m1w1d3t2", 
              text: "App of Apps pattern'ini uygula.",
              description: "Tüm altyapı bileşenlerini (Prometheus, Ingress, veritabanları) tek bir root ArgoCD application'ı üzerinden yönetecek App of Apps mimarisini kurgula."
            },
            { 
              id: "m1w1d3t3", 
              text: "Sync Waves ve Hooks ile deployment sıralaması yap.",
              description: "ArgoCD'de önce veritabanının, sonra backend'in, en son frontend'in ayağa kalkmasını garanti altına alan Sync Wave anotasyonlarını kullan."
            }
          ]
        },
        {
          dayNumber: 4,
          title: "Local CI/CD & Registry",
          description: "Kendi kod deponu ve imaj kütüphaneni kurma.",
          tasks: [
            { 
              id: "m1w1d4t1", 
              text: "Gitea (Lokal GitHub alternatifi) kur.",
              description: "ArgoCD üzerinden K3s cluster'ına Gitea kur. Kendi lokal Git sunucunu ayağa kaldırıp projelerini buraya pushla."
            },
            { 
              id: "m1w1d4t2", 
              text: "Harbor veya Docker Registry kur.",
              description: "Kendi container imajlarını saklamak için Harbor (veya basit Docker Registry) kur. K3s'in bu registry'den imaj çekebilmesi için secret'ları ayarla."
            },
            { 
              id: "m1w1d4t3", 
              text: "Kaniko ile rootless Docker build pipeline'ı kur.",
              description: "Gitea Actions veya lokal GitLab CI kullanarak, Kaniko ile Kubernetes pod'ları içinde güvenli (rootless) imaj build edip Harbor'a pushlayan bir pipeline yaz."
            }
          ]
        },
        {
          dayNumber: 5,
          title: "Crossplane & Local Control Planes",
          description: "Kubernetes'i evrensel bir kontrol düzlemine çevirme.",
          tasks: [
            { 
              id: "m1w1d5t1", 
              text: "Crossplane kur ve Helm/Kubernetes provider ekle.",
              description: "Cluster'ına Crossplane kur. Bulut provider'ları yerine lokal Kubernetes ve Helm provider'larını yapılandır."
            },
            { 
              id: "m1w1d5t2", 
              text: "Composition yazarak Developer API'si oluştur.",
              description: "Crossplane Composition'ları kullanarak karmaşık kaynakları soyutla. Developer'ın sadece 'XDB' yazarak lokalde tam donanımlı bir PostgreSQL almasını sağla."
            },
            { 
              id: "m1w1d5t3", 
              text: "Crossplane ile ArgoCD'yi entegre et.",
              description: "Oluşturduğun Crossplane claim'lerini (XRC) ArgoCD üzerinden GitOps mantığıyla deploy et."
            }
          ]
        }
      ]
    },
    {
      weekNumber: 2,
      title: "Observability & Chaos Engineering",
      focus: "Sistem güvenilirliğini ölçme ve sağlama (PLG Stack).",
      days: [
        {
          dayNumber: 6,
          title: "PLG Stack (Prometheus, Loki, Grafana)",
          description: "Açık kaynak gözlemlenebilirlik temelleri.",
          tasks: [
            { 
              id: "m1w2d1t1", 
              text: "Kube-Prometheus-Stack (Prometheus & Grafana) kur.",
              description: "Helm kullanarak K3s üzerine Prometheus ve Grafana kur. Node Exporter ile Ubuntu sunucunun CPU/RAM/Disk metriklerini toplamaya başla."
            },
            { 
              id: "m1w2d1t2", 
              text: "Loki ve Promtail ile merkezi log yönetimi kur.",
              description: "Grafana Loki'yi log veritabanı olarak, Promtail'i ise log toplayıcı (agent) olarak kur. Tüm K8s pod loglarını Grafana üzerinden sorgulanabilir hale getir."
            },
            { 
              id: "m1w2d1t3", 
              text: "DCGM Exporter ile GPU metriklerini topla.",
              description: "NVIDIA DCGM Exporter kurarak GPU sıcaklığı, VRAM kullanımı ve güç tüketimi gibi metrikleri Prometheus'a aktar ve Grafana'da dashboard yap."
            }
          ]
        },
        {
          dayNumber: 7,
          title: "OpenTelemetry & Distributed Tracing",
          description: "Mikroservisler arası istek takibi.",
          tasks: [
            { 
              id: "m1w2d2t1", 
              text: "Grafana Tempo (Tracing backend) kur.",
              description: "Distributed tracing verilerini saklamak için Grafana Tempo'yu cluster'a deploy et ve Grafana data source olarak ekle."
            },
            { 
              id: "m1w2d2t2", 
              text: "OpenTelemetry Collector yapılandır.",
              description: "OTel Collector'ü kur. Uygulamalardan gelen trace verilerini alıp Tempo'ya, metrikleri Prometheus'a yönlendirecek pipeline'ı yaz."
            },
            { 
              id: "m1w2d2t3", 
              text: "Go/Python app'ine OTel SDK entegre et.",
              description: "Yazdığın bir API'ye OpenTelemetry SDK'sını kur. Gelen HTTP istekleri ve veritabanı sorguları için otomatik span'ler oluşturup Tempo'da izle."
            }
          ]
        },
        {
          dayNumber: 8,
          title: "SLIs, SLOs & Alerting",
          description: "Güvenilirliğin matematiği ve alarmlar.",
          tasks: [
            { 
              id: "m1w2d3t1", 
              text: "Bir servis için SLI/SLO dokümanı hazırla.",
              description: "Örnek bir API için Service Level Indicator (HTTP 5xx oranı) ve Service Level Objective (%99.9 başarı) tanımlarını içeren bir doküman yaz."
            },
            { 
              id: "m1w2d3t2", 
              text: "Sloth kullanarak Prometheus SLO alertleri generate et.",
              description: "'sloth' aracını kullanarak yazdığın SLO'ları Prometheus kurallarına dönüştür. Error budget hızla tükendiğinde alarm çalmasını sağla."
            },
            { 
              id: "m1w2d3t3", 
              text: "PromQL ile 99th percentile latency query'si yaz.",
              description: "Prometheus'ta 'histogram_quantile' fonksiyonunu kullanarak servisinin p99 (kullanıcıların %99'unun deneyimlediği maksimum gecikme) yanıt süresini hesapla."
            }
          ]
        },
        {
          dayNumber: 9,
          title: "Incident Management (Grafana OnCall)",
          description: "Kriz anı yönetimi ve açık kaynak On-Call.",
          tasks: [
            { 
              id: "m1w2d4t1", 
              text: "Grafana OnCall (OSS) kurulumu yap.",
              description: "PagerDuty yerine tamamen ücretsiz ve açık kaynak olan Grafana OnCall'u lokal cluster'ına kur ve yapılandır."
            },
            { 
              id: "m1w2d4t2", 
              text: "Alertmanager ile OnCall entegrasyonu kur.",
              description: "Prometheus Alertmanager'dan gelen kritik alarmları Grafana OnCall'a yönlendir. Escalation policy (kim, ne zaman aranacak) tanımla."
            },
            { 
              id: "m1w2d4t3", 
              text: "Telegram/Discord botu ile alarm bildirimi al.",
              description: "Grafana OnCall üzerinden Telegram veya Discord entegrasyonu yaparak, telefonuna anlık bildirim ve onay (Acknowledge) butonları gelmesini sağla."
            }
          ]
        },
        {
          dayNumber: 10,
          title: "Chaos Engineering",
          description: "Sistemleri bilerek bozarak dayanıklılığı test etme.",
          tasks: [
            { 
              id: "m1w2d5t1", 
              text: "Chaos Mesh kur ve Network Delay inject et.",
              description: "K3s cluster'ına Chaos Mesh kur. Veritabanı pod'larına 500ms network gecikmesi (NetworkChaos) enjekte et ve frontend'in nasıl tepki verdiğini gözlemle."
            },
            { 
              id: "m1w2d5t2", 
              text: "PodKill deneyi ile MTTR ölçümü yap.",
              description: "Rastgele podları öldüren bir kaos deneyi başlat. Bu sırada Grafana'daki SLO dashboard'unu izleyerek sistemin kendi kendini ne kadar sürede toparladığını (MTTR) ölç."
            },
            { 
              id: "m1w2d5t3", 
              text: "Chaos deneyleri için Post-Mortem raporu yaz.",
              description: "Yaptığın kaos deneyinin sonuçlarını, sistemin zayıf noktalarını ve alınması gereken aksiyonları içeren Blameless Post-Mortem dokümanı hazırla."
            }
          ]
        }
      ]
    }
  ]
};
