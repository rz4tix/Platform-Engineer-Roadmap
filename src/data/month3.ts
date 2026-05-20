import { Month } from './types';

export const month3: Month = {
  monthNumber: 3,
  title: "Local AI Engineering & RAG",
  description: "Ollama, vLLM ve HuggingFace ile tamamen lokal (ücretsiz) LLM'ler çalıştırma ve kurumsal verilerle RAG sistemleri kurma.",
  icon: "brain",
  weeks: [
    {
      weekNumber: 5,
      title: "Local LLMs & Vector DBs",
      focus: "Açık kaynak yapay zeka modelleriyle lokalde etkileşim.",
      days: [
        {
          dayNumber: 21,
          title: "Ollama & Local LLM Setup",
          description: "Modelleri Ubuntu GPU sunucunda çalıştırma.",
          tasks: [
            { 
              id: "m3w1d1t1", 
              text: "Ubuntu sunucuna Ollama kur ve Llama-3 indir.",
              description: "Ollama'yı kur. 'ollama run llama3' (veya qwen2.5) komutuyla modeli indirip terminalden sohbet et. GPU kullanımını 'nvidia-smi' ile izle."
            },
            { 
              id: "m3w1d1t2", 
              text: "vLLM ile yüksek performanslı model serving yap.",
              description: "Daha yüksek throughput için vLLM'i Docker ile kur. OpenAI uyumlu API endpoint'i açarak modeli ağındaki diğer servislere sun."
            },
            { 
              id: "m3w1d1t3", 
              text: "Python ile lokal LLM API'sine istek at.",
              description: "Python 'openai' kütüphanesini kullanarak (base_url'i vLLM veya Ollama adresin yaparak) lokal modeline system prompt ve user prompt gönderen script yaz."
            }
          ]
        },
        {
          dayNumber: 22,
          title: "LangChain & Local Memory",
          description: "LLM zincirleri ve bağlam yönetimi.",
          tasks: [
            { 
              id: "m3w1d2t1", 
              text: "LangChain ile Ollama/vLLM entegrasyonu yap.",
              description: "'langchain-community' paketindeki Ollama veya VLLM sınıflarını kullanarak lokal modelini LangChain pipeline'ına dahil et."
            },
            { 
              id: "m3w1d2t2", 
              text: "PromptTemplate ile dinamik K8s komut üretici yap.",
              description: "LangChain 'PromptTemplate' kullanarak dinamik değişkenler (örn: {kaynak_tipi} için {islem} komutu) alan bir zincir oluştur ve kubectl komutları ürettir."
            },
            { 
              id: "m3w1d2t3", 
              text: "Memory ekleyerek bağlamı hatırlayan bot yap.",
              description: "LangChain'in 'ConversationBufferMemory' sınıfını kullanarak, önceki sorduğun soruları hatırlayan bir bot yaz."
            }
          ]
        },
        {
          dayNumber: 23,
          title: "Local Function Calling (Tool Use)",
          description: "Lokal LLM'lere dış dünyadaki fonksiyonları kullandırma.",
          tasks: [
            { 
              id: "m3w1d3t1", 
              text: "Llama-3 ile Function Calling formatını test et.",
              description: "Lokal modeline 'get_pod_logs(pod_name, namespace)' adında sanal bir fonksiyon tanımla. Modelin JSON formatında argüman üretmesini sağla."
            },
            { 
              id: "m3w1d3t2", 
              text: "LLM'in döndüğü JSON'ı parse edip K8s API'sine istek at.",
              description: "Modelden dönen JSON argümanlarını al, Python K8s Client'ı ile gerçek logları çek."
            },
            { 
              id: "m3w1d3t3", 
              text: "Sonucu modele geri verip analiz ettir.",
              description: "Çektiğin logları tekrar modele vererek hatayı analiz etmesini ve çözüm önermesini iste."
            }
          ]
        },
        {
          dayNumber: 24,
          title: "Local Embeddings & Vector DBs",
          description: "Metinleri vektörlere dönüştürme ve arama.",
          tasks: [
            { 
              id: "m3w1d4t1", 
              text: "HuggingFace BGE-M3 ile lokal embedding çıkar.",
              description: "OpenAI embeddings yerine tamamen ücretsiz ve çok dilli olan 'BAAI/bge-m3' modelini 'sentence-transformers' ile lokalde çalıştırarak metinleri vektöre çevir."
            },
            { 
              id: "m3w1d4t2", 
              text: "Qdrant'ı Docker ile kur.",
              description: "Açık kaynak bir vektör veritabanı olan Qdrant'ı lokalde çalıştır. Arayüzüne tarayıcıdan eriş."
            },
            { 
              id: "m3w1d4t3", 
              text: "Teknik dokümanları embedding'e çevirip DB'ye kaydet.",
              description: "Çıkardığın vektörleri orijinal metinleriyle (metadata) birlikte Qdrant'a kaydet (upsert). Ardından 'Similarity Search' yaparak en yakın sonucu getir."
            }
          ]
        },
        {
          dayNumber: 25,
          title: "Document Loaders & Splitters",
          description: "Büyük verileri LLM için hazırlama.",
          tasks: [
            { 
              id: "m3w1d5t1", 
              text: "Şirket runbook'larını LangChain ile oku.",
              description: "Sistem mimarisi veya olay müdahale (Incident Response) adımlarını içeren PDF/Markdown dosyalarını LangChain loader'ları ile Python ortamına aktar."
            },
            { 
              id: "m3w1d5t2", 
              text: "RecursiveCharacterTextSplitter ile chunk'lara böl.",
              description: "Okuduğun uzun metni, LLM'in context penceresine sığacak şekilde (örn: 1000 token'lık parçalar ve 200 token overlap ile) mantıksal chunk'lara böl."
            },
            { 
              id: "m3w1d5t3", 
              text: "Chunk'ları Qdrant'a batch halinde yükle.",
              description: "Böldüğün binlerce chunk'ı performanslı bir şekilde (batching) BGE-M3 ile embed edip Qdrant'a insert eden bir script yaz."
            }
          ]
        }
      ]
    },
    {
      weekNumber: 6,
      title: "Advanced Local RAG for Platform Ops",
      description: "Kurumsal verilerle lokal LLM'leri güçlendirmek.",
      days: [
        {
          dayNumber: 26,
          title: "Building the RAG Pipeline",
          description: "Uçtan uca RAG sistemi.",
          tasks: [
            { 
              id: "m3w2d1t1", 
              text: "Kullanıcı sorusunu embed edip DB'den context getir.",
              description: "Kullanıcıdan gelen 'Veritabanı CPU %90 oldu ne yapmalıyım?' sorusunu lokal modelle vektöre çevir, DB'den en alakalı 3 runbook parçasını getir."
            },
            { 
              id: "m3w2d1t2", 
              text: "Context'i lokal LLM'e verip cevap üret.",
              description: "Gelen chunk'ları bir prompt şablonuna ('Aşağıdaki runbook'a göre soruyu cevapla: {context}') yerleştirip Ollama/vLLM'e gönder ve çözüm adımlarını al."
            },
            { 
              id: "m3w2d1t3", 
              text: "RAG pipeline'ını bir Python sınıfı (Class) olarak paketle.",
              description: "Yazdığın tüm RAG mantığını (Retrieve, Prompt, Generate) temiz bir OOP yapısı içinde 'PlatformRAG' adında bir sınıfa dönüştür."
            }
          ]
        },
        {
          dayNumber: 27,
          title: "Advanced RAG Techniques",
          description: "Arama kalitesini artırma.",
          tasks: [
            { 
              id: "m3w2d2t1", 
              text: "Multi-Query Retriever ile arama kalitesini artır.",
              description: "Kullanıcının sorusunu lokal LLM ile 3 farklı varyasyona çevirip DB'de arama yaparak daha geniş ve isabetli sonuçlar elde et."
            },
            { 
              id: "m3w2d2t2", 
              text: "Lokal Cross-Encoder ile Reranking yap.",
              description: "Vektör DB'den dönen ilk 10 sonucu, lokalde çalışan bir Cross-Encoder (örn: BAAI/bge-reranker-base) modelinden geçirerek alaka düzeyine göre yeniden sırala."
            },
            { 
              id: "m3w2d2t3", 
              text: "Hybrid Search (Keyword + Vector) uygula.",
              description: "Qdrant'ın özelliklerini kullanarak hem vektör benzerliği hem de BM25 (kelime eşleşmesi) ile arama yapan Hybrid Search yapısını kur."
            }
          ]
        },
        {
          dayNumber: 28,
          title: "RAG as an API (FastAPI)",
          description: "RAG sistemini bir servise dönüştürme.",
          tasks: [
            { 
              id: "m3w2d3t1", 
              text: "FastAPI ile /ask endpoint'i yazıp RAG'ı entegre et.",
              description: "Yazdığın RAG sınıfını FastAPI projesine taşı. Kullanıcıdan JSON olarak 'query' alan ve RAG sürecini işletip cevabı dönen bir POST endpoint'i yaz."
            },
            { 
              id: "m3w2d3t2", 
              text: "Async/await ile performansı optimize et.",
              description: "API'nin bloklanmaması için LLM API çağrılarını ve Vector DB sorgularını asenkron kütüphaneler kullanarak non-blocking hale getir."
            },
            { 
              id: "m3w2d3t3", 
              text: "Streaming endpoint (/ask/stream) ekle.",
              description: "FastAPI'de Server-Sent Events (SSE) kullanarak lokal LLM'den gelen cevabı kelime kelime frontend'e stream eden ikinci bir endpoint yaz."
            }
          ]
        },
        {
          dayNumber: 29,
          title: "Integrating RAG into IDP",
          description: "Next.js arayüzünü RAG API'sine bağlama.",
          tasks: [
            { 
              id: "m3w2d4t1", 
              text: "Next.js IDP'ne AI Chat arayüzü ekle.",
              description: "Developer portalına (IDP) bir chat penceresi ekle. Vercel AI SDK kullanarak yazdığın FastAPI RAG servisine istek atmasını sağla."
            },
            { 
              id: "m3w2d4t2", 
              text: "Cevabın kaynaklarını (source documents) UI'da göster.",
              description: "FastAPI'den dönen yanıta eklenen doküman isimlerini, Next.js arayüzünde cevabın altında 'Kaynak: Incident-404.md' şeklinde tıklanabilir göster."
            },
            { 
              id: "m3w2d4t3", 
              text: "Markdown ve Code block render desteği ekle.",
              description: "Chat arayüzünde LLM'in ürettiği bash komutlarını veya YAML dosyalarını syntax highlighting (örn: react-syntax-highlighter) ile düzgünce göster."
            }
          ]
        },
        {
          dayNumber: 30,
          title: "AI-Powered Runbooks",
          description: "Geçmiş krizlerden öğrenen sistem.",
          tasks: [
            { 
              id: "m3w2d5t1", 
              text: "Geçmiş Post-Mortem'leri Vector DB'ye yükle.",
              description: "Şirketin (veya açık kaynak projelerin) son 1 yıldaki tüm RCA ve Post-Mortem dokümanlarını parse edip Qdrant'a embedding olarak kaydet."
            },
            { 
              id: "m3w2d5t2", 
              text: "Kriz anı asistanını test et.",
              description: "Sisteme 'Redis OOM (Out of Memory) hatası veriyor' yaz. Sistemin geçmişteki benzer bir Redis çökme raporunu bulup oradaki çözüm adımlarını sana sunmasını sağla."
            },
            { 
              id: "m3w2d5t3", 
              text: "RAG sistemini Dockerize et.",
              description: "Yazdığın FastAPI RAG servisini, lokal modellerle konuşacak şekilde Dockerfile ile paketle ve K3s cluster'ına deploy et."
            }
          ]
        }
      ]
    }
  ]
};
