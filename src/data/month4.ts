import { Month } from './types';

export const month4: Month = {
  monthNumber: 4,
  title: "MCP (Model Context Protocol) & Autonomous Agents",
  description: "MCP ile lokal AI'ı Kubernetes ve Prometheus'a bağlama. LangGraph ile otonom SRE ajanları (Auto-remediation) yazma.",
  icon: "network",
  weeks: [
    {
      weekNumber: 7,
      title: "MCP Fundamentals & Local Servers",
      focus: "Modelleri dış dünyadaki araçlara bağlamak.",
      days: [
        {
          dayNumber: 31,
          title: "MCP Architecture & Specs",
          description: "Model Context Protocol mimarisi.",
          tasks: [
            { 
              id: "m4w1d1t1", 
              text: "Anthropic MCP dokümanlarını oku.",
              description: "MCP spesifikasyonunu (Resources, Prompts, Tools) incele. İstemci (Client) ve Sunucu (Server) arasındaki JSON-RPC tabanlı iletişimi kavra."
            },
            { 
              id: "m4w1d1t2", 
              text: "Açık kaynak MCP Inspector aracı kur.",
              description: "MCP sunucularını test etmek için '@modelcontextprotocol/inspector' aracını npx ile lokalde çalıştır."
            },
            { 
              id: "m4w1d1t3", 
              text: "SQLite MCP sunucusunu test et.",
              description: "Resmi SQLite MCP sunucusunu ayağa kaldır ve Inspector üzerinden veritabanı tablolarını okuyan tool'ları manuel test et."
            }
          ]
        },
        {
          dayNumber: 32,
          title: "Building a Python MCP Server",
          description: "Python ile kendi MCP sunucunu yazma.",
          tasks: [
            { 
              id: "m4w1d2t1", 
              text: "mcp SDK ile 'Hello World' sunucusu yaz.",
              description: "Resmi 'mcp' Python paketini kur. '@mcp.tool()' dekoratörünü kullanarak basit bir işlem yapan tool'u dışa aktaran stdio tabanlı sunucu başlat."
            },
            { 
              id: "m4w1d2t2", 
              text: "Host metriklerini dönen tool ekle.",
              description: "'psutil' kütüphanesini kullanarak Ubuntu host makinenin CPU/RAM metriklerini okuyan bir fonksiyon yaz ve bunu MCP tool olarak sun."
            },
            { 
              id: "m4w1d2t3", 
              text: "Docker container'larını listeleyen tool ekle.",
              description: "Python 'docker' kütüphanesini kullanarak sunucudaki çalışan container'ları listeleyen ikinci bir MCP tool'u yaz."
            }
          ]
        },
        {
          dayNumber: 33,
          title: "Building a Go MCP Server",
          description: "Go ile yüksek performanslı MCP sunucusu.",
          tasks: [
            { 
              id: "m4w1d3t1", 
              text: "mcp-go ile K8s cluster okuyan sunucu yaz.",
              description: "Go için 'mcp-go' SDK'sını kullanarak stdio üzerinden haberleşen bir sunucu kur. K3s API'sine bağlanıp podları listeleyen bir tool yaz."
            },
            { 
              id: "m4w1d3t2", 
              text: "ArgoCD API'sine bağlanan tool ekle.",
              description: "Aynı Go sunucusuna, lokal ArgoCD API'sine istek atıp uygulamaların Sync durumunu kontrol eden bir MCP tool'u ekle."
            },
            { 
              id: "m4w1d3t3", 
              text: "Go MCP sunucusunu derle ve test et.",
              description: "Yazdığın Go kodunu 'go build' ile derle ve MCP Inspector üzerinden K8s podlarını başarıyla listelediğini doğrula."
            }
          ]
        },
        {
          dayNumber: 34,
          title: "MCP for Observability",
          description: "Metrikleri LLM'e açma.",
          tasks: [
            { 
              id: "m4w1d4t1", 
              text: "Prometheus'tan PromQL çalıştıran MCP tool'u yaz.",
              description: "LLM'in dinamik olarak PromQL sorguları üretebilmesi ve lokal Prometheus'tan metrik çekebilmesi için bir Python MCP tool'u geliştir."
            },
            { 
              id: "m4w1d4t2", 
              text: "Grafana dashboard linki dönen Resource tanımla.",
              description: "MCP'nin 'Resources' özelliğini kullanarak, LLM'in kullanıcıya anında tıklanabilir Grafana Dashboard URL'leri sunabilmesini sağla."
            },
            { 
              id: "m4w1d4t3", 
              text: "Loki'den log çeken tool ekle.",
              description: "Grafana Loki'nin LogQL API'sine istek atarak belirli bir podun son 100 satır logunu getiren bir MCP tool'u yaz."
            }
          ]
        },
        {
          dayNumber: 35,
          title: "MCP Client Integration with Local LLM",
          description: "Kendi yazdığın sunucuları lokal modele bağlama.",
          tasks: [
            { 
              id: "m4w1d5t1", 
              text: "Python ile kendi MCP Client'ını yaz.",
              description: "Python 'mcp.client' modülünü kullanarak Go ile yazdığın sunucunun binary'sini subprocess olarak başlat ve iletişim kur."
            },
            { 
              id: "m4w1d5t2", 
              text: "Go MCP sunucuna bağlanıp tool'ları keşfet.",
              description: "Client üzerinden sunucuya 'tools/list' isteği at. Dönen tool listesini al."
            },
            { 
              id: "m4w1d5t3", 
              text: "Lokal Llama-3 modelini MCP tool'ları ile konuştur.",
              description: "Keşfedilen tool listesini vLLM/Ollama üzerinden çalışan Llama-3 modeline ver. Modelin K8s podlarını listelemek için tool çağırma isteğini alıp MCP sunucusuna ileten köprüyü kodla."
            }
          ]
        }
      ]
    },
    {
      weekNumber: 8,
      title: "AI Agents & Auto-Remediation",
      description: "Kendi kendine karar veren otonom SRE sistemleri.",
      days: [
        {
          dayNumber: 36,
          title: "ReAct Prompting & Agent Loop",
          description: "Agent mantığının temelleri.",
          tasks: [
            { 
              id: "m4w2d1t1", 
              text: "Python ile manuel ReAct döngüsü yaz.",
              description: "Hiçbir framework kullanmadan, bir 'while' döngüsü içinde lokal modele 'Düşün (Thought) -> Hareket Et (Action) -> Gözlemle (Observation)' döngüsünü yaptır."
            },
            { 
              id: "m4w2d1t2", 
              text: "Hata durumunda self-correction ekle.",
              description: "Tool çalıştırırken hata dönerse, bu hata mesajını 'Observation' olarak modele geri ver ve modelin hatasını anlayıp yeni parametreyle denemesini sağla."
            },
            { 
              id: "m4w2d1t3", 
              text: "Maksimum iterasyon limiti koy.",
              description: "Agent'ın sonsuz döngüye girmesini engellemek için maksimum 5 adımda (iteration) durmasını sağlayan bir güvenlik mekanizması ekle."
            }
          ]
        },
        {
          dayNumber: 37,
          title: "LangGraph for Stateful Agents",
          description: "Modern agent framework'leri.",
          tasks: [
            { 
              id: "m4w2d2t1", 
              text: "LangGraph ile stateful agent workflow'u kur.",
              description: "LangGraph kullanarak agent'ın karar mekanizmasını bir State Graph (durum makinesi) olarak modelle. Node'ları ve Edge'leri tanımla."
            },
            { 
              id: "m4w2d2t2", 
              text: "Lokal LLM'i LangGraph'a bağla.",
              description: "LangGraph'ın LLM node'u olarak Ollama veya vLLM üzerinden çalışan lokal modelini tanımla."
            },
            { 
              id: "m4w2d2t3", 
              text: "Coder ve Reviewer agent'larını konuştur.",
              description: "Biri Terraform kodu yazan, diğeri yazılan kodu güvenlik/maliyet açısından inceleyen iki ayrı agent tanımla ve aralarında onay döngüsü kur."
            }
          ]
        },
        {
          dayNumber: 38,
          title: "SRE Auto-Remediation Agent",
          description: "Alarmlara otomatik müdahale eden sistem.",
          tasks: [
            { 
              id: "m4w2d3t1", 
              text: "Alertmanager webhook'unu dinleyen FastAPI servisi yaz.",
              description: "Prometheus Alertmanager'dan gelen JSON webhook payload'larını (örn: HighCPUAlert) karşılayan bir endpoint oluştur."
            },
            { 
              id: "m4w2d3t2", 
              text: "Alert geldiğinde LangGraph agent'ını tetikleyip sorunu çözdürt.",
              description: "Webhook geldiğinde LangGraph agent'ını başlat. Agent'ın MCP üzerinden logları okuyup, gerekirse pod'u restart etmesini (Auto-remediation) sağla."
            },
            { 
              id: "m4w2d3t3", 
              text: "Çözüm raporunu Grafana OnCall'a not olarak düş.",
              description: "Agent sorunu çözdükten sonra, ne yaptığını anlatan kısa bir raporu Grafana OnCall API'sini kullanarak ilgili alarma yorum (comment) olarak eklesin."
            }
          ]
        },
        {
          dayNumber: 39,
          title: "DevOps Agent with MCP",
          description: "Agent'ı MCP ile güçlendirme.",
          tasks: [
            { 
              id: "m4w2d4t1", 
              text: "Agent'ı K8s ve Prometheus MCP sunucularına bağla.",
              description: "LangGraph agent'ının tool listesine, yazdığın K8s ve Prometheus MCP sunucularının tool'larını dinamik olarak ekle."
            },
            { 
              id: "m4w2d4t2", 
              text: "Agent'ın çöken podu bulup logunu okumasını sağla.",
              description: "Agent'a 'Cluster'da sorun var mı?' komutunu ver. Podları listelemesi, CrashLoopBackOff olanları bulması ve hatanın nedenini raporlamasını test et."
            },
            { 
              id: "m4w2d4t3", 
              text: "Agent'a ArgoCD'den rollback yetkisi ver.",
              description: "Eğer loglarda yeni versiyondan kaynaklı bir hata bulursa, ArgoCD MCP tool'unu kullanarak uygulamayı bir önceki versiyona rollback yapmasını sağla."
            }
          ]
        },
        {
          dayNumber: 40,
          title: "Human-in-the-loop (HITL) UI",
          description: "Yapay zekayı kontrol altında tutma.",
          tasks: [
            { 
              id: "m4w2d5t1", 
              text: "Agent pod silmek istediğinde süreci duraklat.",
              description: "Agent kritik bir işlem (örn: DeletePod, ScaleDown) yapmak istediğinde LangGraph sürecini interrupt (duraklat) moduna al."
            },
            { 
              id: "m4w2d5t2", 
              text: "Next.js IDP'de 'Onayla/Reddet' butonu çıkarıp süreci devam ettir.",
              description: "Frontend'de kullanıcıya 'Agent X podunu silmek istiyor. Onaylıyor musun?' şeklinde bir modal çıkar. Onay gelirse backend'deki süreci devam ettir."
            },
            { 
              id: "m4w2d5t3", 
              text: "Reddedilme durumunda agent'a feedback ver.",
              description: "Kullanıcı işlemi reddederse, 'Bu işlem riskli, başka bir yol bul' şeklinde bir feedback'i agent'a geri göndererek yeni bir plan yapmasını sağla."
            }
          ]
        }
      ]
    }
  ]
};
